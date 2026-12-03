import Button from './Button'
import styles from './ErrorMessage.module.css'

export default function ErrorMessage({
  title = 'Ha ocurrido un error',
  message,
  onRetry,
  retryLabel = 'Reintentar',
  className = '',
}) {
  return (
    <div
      role="alert"
      className={[styles.container, className].filter(Boolean).join(' ')}
    >
      <div className={styles.header}>
        <svg
          className={styles.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <div className={styles.content}>
          <p className={styles.title}>{title}</p>
          {message && <p className={styles.message}>{message}</p>}
        </div>
      </div>
      {onRetry && (
        <div className={styles.actions}>
          <Button variant="outline" size="sm" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
