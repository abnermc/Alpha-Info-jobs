import { useState } from 'react'
import { Link } from './Link'
import styles from './JobCard.module.css'
import { useFavoritesStore } from '../store/favoritesStore'
import { useAuthStore } from '../store/authStore'

function JobCardFavoriteButton({ jobId }) {
  const { toggleFavorite, isFavorite } = useFavoritesStore()
  const { isLoggedIn } = useAuthStore()
  const saved = isFavorite(jobId)

  return (
    <button
      type="button"
      disabled={!isLoggedIn}
      onClick={() => toggleFavorite(jobId)}
      aria-label={saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      title={isLoggedIn ? (saved ? 'Quitar de favoritos' : 'Guardar en favoritos') : 'Inicia sesión para guardar'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.45rem 0.65rem',
        borderRadius: '0.5rem',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        background: saved ? 'rgba(239, 68, 68, 0.18)' : 'transparent',
        color: saved ? '#f87171' : 'inherit',
        cursor: isLoggedIn ? 'pointer' : 'not-allowed',
        opacity: isLoggedIn ? 1 : 0.5,
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}

function JobCardApplyButton() {
  const [isApplied, setIsApplied] = useState(false)
  const { isLoggedIn } = useAuthStore()

  const buttonClasses = isApplied ? 'button-apply-job is-applied' : 'button-apply-job'
  const buttonText = isApplied ? 'Aplicado' : 'Aplicar'

  return (
    <button
      type="button"
      disabled={!isLoggedIn || isApplied}
      className={buttonClasses}
      onClick={() => setIsApplied(true)}
    >
      {buttonText}
    </button>
  )
}

export function JobCard({ job }) {
  return (
    <article
      className="job-listing-card"
      data-modalidad={job.data.modalidad}
      data-nivel={job.data.nivel}
      data-technology={job.data.technology}
    >
      <div>
        <h3>
          <Link className={styles.title} href={`/jobs/${job.id}`}>
            {job.titulo}
          </Link>
        </h3>
        <small>
          {job.empresa} | {job.ubicacion}
        </small>
        <p>{job.descripcion}</p>
      </div>
      <div className={styles.actions}>
        <JobCardApplyButton />
        <Link className={styles.details} href={`/jobs/${job.id}`}>
          Ver detalles
        </Link>
        <JobCardFavoriteButton jobId={job.id} />
      </div>
    </article>
  )
}
