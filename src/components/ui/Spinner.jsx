import styles from './Spinner.module.css'

const SIZE_CLASSES = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
}

export default function Spinner({
  size = 'md',
  label = 'Cargando...',
  showLabel = false,
  centered = false,
  className = '',
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[styles.wrapper, centered ? styles.centered : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={[styles.circle, SIZE_CLASSES[size] || styles.sizeMd].join(' ')}
        aria-hidden="true"
      />
      <span className={showLabel ? styles.labelText : 'sr-only'}>{label}</span>
    </div>
  )
}
