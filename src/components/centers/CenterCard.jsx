import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import styles from './CenterCard.module.css'

export default function CenterCard({ center }) {
  const navigate = useNavigate()

  const handleRequestAppointment = () => {
    const query = new URLSearchParams({ center: center.name }).toString()
    navigate(`${ROUTES.NEW_APPOINTMENT}?${query}`, {
      state: { center: center.name },
    })
  }

  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.iconBox} aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 21h18" />
              <path d="M5 21V7l8-4v18" />
              <path d="M19 21V11l-6-4" />
              <path d="M9 9v.01" />
              <path d="M9 12v.01" />
              <path d="M9 15v.01" />
              <path d="M9 18v.01" />
            </svg>
          </span>
          <h2 className={styles.title}>{center.name}</h2>
        </div>

        <dl className={styles.details}>
          <div className={styles.detailRow}>
            <dt className="sr-only">Dirección</dt>
            <svg
              className={styles.detailIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <dd>{center.address || 'Dirección no especificada'}</dd>
          </div>

          <div className={styles.detailRow}>
            <dt className="sr-only">Teléfono</dt>
            <svg
              className={styles.detailIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <dd className={!center.phone ? styles.muted : undefined}>
              {center.phone || 'Teléfono no disponible'}
            </dd>
          </div>
        </dl>
      </div>

      <div className={styles.actions}>
        <Button size="sm" onClick={handleRequestAppointment}>
          Pedir cita
        </Button>
      </div>
    </article>
  )
}
