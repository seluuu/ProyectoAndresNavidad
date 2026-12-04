import { useMemo, useState } from 'react'
import CenterCard from '@/components/centers/CenterCard'
import { Button, EmptyState, ErrorMessage, Input, Spinner } from '@/components/ui'
import useCenters from '@/hooks/useCenters'
import styles from './Centers.module.css'

export default function Centers() {
  const { centers, loading, error, reload } = useCenters()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCenters = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return centers
    return centers.filter(
      (center) =>
        center.name.toLowerCase().includes(query) ||
        center.address.toLowerCase().includes(query),
    )
  }, [centers, searchTerm])

  return (
    <section className={styles.page} aria-labelledby="centers-title">
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.titleRow}>
            <h1 id="centers-title">Centros médicos</h1>
            {!loading && !error && (
              <span className={styles.countBadge}>
                {filteredCenters.length}{' '}
                {filteredCenters.length === 1 ? 'centro' : 'centros'}
              </span>
            )}
          </div>
          <p className={styles.subtitle}>
            Selecciona un centro de salud para solicitar una nueva cita médica.
          </p>
        </div>

        <div className={styles.toolbar}>
          <Input
            label="Buscar centro"
            type="search"
            placeholder="Filtrar por nombre o dirección..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>

      {loading && <Spinner centered showLabel label="Cargando centros médicos..." />}

      {!loading && error && (
        <ErrorMessage
          title="No se pudieron cargar los centros"
          message={error}
          onRetry={reload}
        />
      )}

      {!loading && !error && centers.length === 0 && (
        <EmptyState
          title="No hay centros disponibles"
          description="Todavía no existen centros médicos registrados en el sistema."
          action={
            <Button variant="outline" onClick={reload}>
              Actualizar listado
            </Button>
          }
        />
      )}

      {!loading && !error && centers.length > 0 && filteredCenters.length === 0 && (
        <EmptyState
          title="Sin resultados para tu búsqueda"
          description={`No hemos encontrado ningún centro que coincida con "${searchTerm.trim()}".`}
          action={
            <Button variant="outline" onClick={() => setSearchTerm('')}>
              Limpiar búsqueda
            </Button>
          }
        />
      )}

      {!loading && !error && filteredCenters.length > 0 && (
        <div className={styles.grid}>
          {filteredCenters.map((center) => (
            <CenterCard key={center.name} center={center} />
          ))}
        </div>
      )}
    </section>
  )
}
