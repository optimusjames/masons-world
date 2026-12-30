import styles from './demos.module.css'

interface StepperProps {
  steps: string[]
  current: number
  onSelect: (index: number) => void
}

export default function Stepper({ steps, current, onSelect }: StepperProps) {
  return (
    <div className={styles.stepper}>
      {steps.map((label, i) => (
        <button
          key={label}
          type="button"
          className={`${styles.step} ${i <= current ? styles.stepReached : ''}`}
          aria-current={i === current ? 'step' : undefined}
          onClick={() => onSelect(i)}
        >
          <span className={styles.stepNumber}>{i + 1}</span>
          {label}
        </button>
      ))}
    </div>
  )
}
