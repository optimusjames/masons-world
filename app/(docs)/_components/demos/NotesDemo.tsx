import path from 'path'
import { Permanent_Marker } from 'next/font/google'
import { StickyNoteStack, getAllNotes } from '@/app/design-experiments/(experiments)/sticky-notes'
import styles from './demos.module.css'

const marker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-marker',
})

export default function NotesDemo() {
  const notes = getAllNotes(path.join(process.cwd(), 'app/(blog)/notes'))
  return (
    <div className={`${styles.notes} ${marker.variable}`}>
      <StickyNoteStack notes={notes} />
    </div>
  )
}
