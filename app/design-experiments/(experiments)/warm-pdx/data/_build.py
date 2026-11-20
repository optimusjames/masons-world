#!/usr/bin/env python3
"""Build the Warm PDX snapshot.

This script IS the provenance. It lives next to its output, it is deterministic,
and re-running it reproduces the committed files (modulo upstream changes).

Writes:
  warm.json     warm places and counts
  routes.json   PBOT snow and ice routes, service levels A to C, as compact lines.
                The page draws these only when snow is in the forecast.

Tonight's forecast is NOT built here. It is fetched live by the page (see
data/forecast.ts), because a forecast from build day is worthless.

Sources: see SOURCES.md next to this file. All public, no API key.

Re-run:  python3 _build.py
"""
import json
import math
import os
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "warm.json")
OUT_ROUTES = os.path.join(HERE, "routes.json")

USER_AGENT = "masons-world/warm-pdx (design experiment; github.com/optimusjames)"

# Multnomah County's warm spaces layer, the one behind link.multco.us/warm-spaces.
# Read through the county's own web map (item c6730bbe089543908ba4e8ec93706ccc),
# which filters it to Status = 'Open'.
WARM_SPACES = (
    "https://services5.arcgis.com/x7DNZL1YqNQVNykA/arcgis/rest/services/"
    "GIS_Query_DRC/FeatureServer/0"
)

# The only fields this map reads. The layer also carries staff names, personal
# cell numbers, emails, and facility notes, which are operational data for the
# county and never belong on a public map. Asking the server for an explicit
# field list (not "*") means they never even reach this machine.
WARM_FIELDS = "LocationName,Address,City,ZIP,HoursOpen,Shelter_Type,PopulationServed,Status,LastUpdated"

# City of Portland "Overnight Shelter Availability", the Google My Maps the
# county links as the interactive map for the City's overnight shelters.
CITY_SHELTERS_KML = (
    "https://www.google.com/maps/d/kml?mid=1Mu243jN550od6Awkvn8Y06b72kWUU1k&forcekml=1"
)

SNOW = "https://www.portlandmaps.com/arcgis/rest/services/Public/Snow_and_Ice/MapServer"
SNOW_ROUTES = SNOW + "/1"
# Route generalization, in degrees, applied server-side. About 9m here, finer
# than a pixel at the zoom the map opens on.
OFFSET = 0.0001


def fetch(url, params=None, timeout=90):
    if params:
        url = url + ("&" if "?" in url else "?") + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def fetch_json(url, params=None):
    """Raises on failure. A silent empty layer is worse than a loud build error,
    because it ships looking like real data."""
    data = json.loads(fetch(url, params))
    if isinstance(data, dict) and "error" in data:
        raise RuntimeError(f"{url}: {data['error']}")
    return data


# ---- warm places (county) ---------------------------------------------------


def warm_places():
    data = fetch_json(
        WARM_SPACES + "/query",
        {
            "where": "Status = 'Open'",
            "outFields": WARM_FIELDS,
            "outSR": "4326",
            "f": "json",
        },
    )
    rows = data["features"]
    out = []
    seen = set()
    last_updated = set()
    for r in rows:
        a = r["attributes"]
        g = r.get("geometry") or {}
        name = (a.get("LocationName") or "").strip()
        kind_raw = (a.get("Shelter_Type") or "").strip()
        if "library" in name.lower() or kind_raw == "Libraries":
            kind = "library"
        elif kind_raw == "Daytime Drop-in":
            kind = "daytime"
        else:
            # Overnight sites come from the City's own map below, which is
            # maintained nightly. The county row for them is a February
            # snapshot from last winter's activation.
            continue
        # Northwest Library appears twice in the layer, once typed and once not.
        key = name.lower()
        if key in seen or "x" not in g:
            continue
        seen.add(key)
        last_updated.add(a.get("LastUpdated"))
        hours = (a.get("HoursOpen") or "").strip()
        if hours.lower().startswith("see website"):
            hours = ""
        served = (a.get("PopulationServed") or "").replace("Serves:", "").strip()
        out.append(
            {
                "id": f"warm-{len(out)}",
                "layer": "warm",
                "kind": kind,
                "label": name,
                "lat": round(g["y"], 6),
                "lng": round(g["x"], 6),
                "address": clean_addr(a.get("Address"), a.get("City")),
                "hours": hours or None,
                "served": served or None,
                "real": True,
            }
        )
    out.sort(key=lambda f: (f["kind"] != "daytime", f["label"]))
    return out, sorted(d for d in last_updated if d)


def clean_addr(addr, city):
    addr = re.sub(r"\s+", " ", (addr or "")).strip()
    city = (city or "").strip()
    if not addr:
        return None
    return f"{addr}, {city}" if city and city.lower() != "portland" else addr


# ---- overnight shelters (city) ----------------------------------------------


def city_shelters():
    raw = fetch(CITY_SHELTERS_KML)
    ns = {"k": "http://www.opengis.net/kml/2.2"}
    root = ET.fromstring(raw)
    out = []
    dropped = []
    for pm in root.iter("{http://www.opengis.net/kml/2.2}Placemark"):
        name = (pm.findtext("k:name", default="", namespaces=ns) or "").strip()
        data = {
            d.get("name"): (d.findtext("k:value", default="", namespaces=ns) or "").strip()
            for d in pm.iter("{http://www.opengis.net/kml/2.2}Data")
        }
        coords = (pm.findtext(".//k:coordinates", default="", namespaces=ns) or "").strip()
        if not coords:
            continue
        lng, lat = [float(v) for v in coords.split(",")[:2]]
        # The City marks a closed site in its name and with no beds. Neither
        # belongs on a map of where to go tonight.
        if "closed" in name.lower() or data.get("Beds Available", "").lower() != "yes":
            dropped.append(name)
            continue
        beds = data.get("Total Beds") or ""
        cutoff = data.get("Entry/Intake Cutoff Time") or ""
        out.append(
            {
                "id": f"overnight-{len(out)}",
                "layer": "warm",
                "kind": "overnight",
                "label": name,
                "lat": round(lat, 6),
                "lng": round(lng, 6),
                "address": data.get("Address") or None,
                "hours": data.get("Hours of Operation") or None,
                "cutoff": cutoff if cutoff and cutoff.lower() != "none" else None,
                "beds": int(beds) if beds.isdigit() else None,
                "operator": data.get("Shelter Operator") or None,
                "phone": data.get("Contact Phone") or None,
                "about": data.get("description") or None,
                # Read from the City's own description text, never assumed.
                "pets": bool(re.search(r"\bpets allowed\b", data.get("description") or "", re.I)),
                "url": data.get("Website") or None,
                "real": True,
            }
        )
    out.sort(key=lambda f: f["label"])
    return out, dropped


# ---- plow routes (PBOT) -----------------------------------------------------


def snow_routes():
    """Service levels A to C as compact [lat, lng] lines.

    Level D, and the rows with no level at all, are neighborhood streets PBOT
    generally does not plow. Drawing them would show the opposite of what the
    layer means, so they are counted and left off.
    """
    levels = {}
    miles = {}
    for level in ("A", "B", "C"):
        lines = []
        offset = 0
        while True:
            page = fetch_json(
                SNOW_ROUTES + "/query",
                {
                    "where": f"Priority = '{level}'",
                    "outFields": "OBJECTID",
                    "outSR": "4326",
                    "maxAllowableOffset": OFFSET,
                    "geometryPrecision": 5,
                    "resultOffset": offset,
                    "resultRecordCount": 1000,
                    "orderByFields": "OBJECTID",
                    "f": "json",
                },
            )
            batch = page.get("features", [])
            for f in batch:
                for path in (f.get("geometry") or {}).get("paths", []):
                    if len(path) >= 2:
                        lines.append([[round(y, 5), round(x, 5)] for x, y in path])
            if len(batch) < 1000:
                break
            offset += len(batch)
        levels[level] = lines
        miles[level] = round(sum(line_miles(l) for l in lines))
    skipped = fetch_json(
        SNOW_ROUTES + "/query",
        {"where": "Priority IS NULL OR Priority = 'D'", "returnCountOnly": "true", "f": "json"},
    )["count"]
    return levels, miles, skipped


def line_miles(line):
    total = 0.0
    for (la1, lo1), (la2, lo2) in zip(line, line[1:]):
        p1, p2 = math.radians(la1), math.radians(la2)
        dp, dl = p2 - p1, math.radians(lo2 - lo1)
        h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
        total += 3958.8 * 2 * math.asin(math.sqrt(h))
    return total


def main():
    warm, warm_dates = warm_places()
    overnight, dropped = city_shelters()
    levels, miles, skipped = snow_routes()

    generated = datetime.now(timezone.utc).replace(microsecond=0).isoformat()

    data = {
        "generatedAt": generated,
        "features": warm + overnight,
        "counts": {
            "libraries": sum(1 for f in warm if f["kind"] == "library"),
            "daytime": sum(1 for f in warm if f["kind"] == "daytime"),
            "overnight": len(overnight),
            "overnightPets": sum(1 for f in overnight if f["pets"]),
            "routeSegments": {k: len(v) for k, v in levels.items()},
            "routeMiles": miles,
            "routesSkipped": skipped,
        },
        "provenance": {
            "warmSpacesUpdated": warm_dates,
            "cityShelterDropped": dropped,
        },
    }
    with open(OUT, "w") as fh:
        json.dump(data, fh, indent=1, ensure_ascii=False)
        fh.write("\n")

    with open(OUT_ROUTES, "w") as fh:
        json.dump({"levels": levels}, fh, separators=(",", ":"))
        fh.write("\n")

    c = data["counts"]
    print(
        f"warm: {c['libraries']} libraries, {c['daytime']} daytime · "
        f"overnight: {c['overnight']} ({c['overnightPets']} allow pets), dropped {dropped} · "
        f"routes: {c['routeSegments']} {c['routeMiles']} mi, {skipped} unplowed rows skipped"
    )
    print(f"routes.json {os.path.getsize(OUT_ROUTES) // 1024} KB")


if __name__ == "__main__":
    main()
