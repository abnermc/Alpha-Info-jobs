import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { Link } from '../components/Link'
import snarkdown from 'snarkdown'
import styles from './Detail.module.css'
import { useAuthStore } from '../store/authStore'
import { useFavoritesStore } from '../store/favoritesStore'
import { API_BASE_URL } from '../config'

function JobSection({ title, content }) {
  if (!content) return null
  const html = snarkdown(content)
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div
        className={`${styles.sectionContent} prose`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  )
}

function DetailApplyButton() {
  const { isLoggedIn } = useAuthStore()
  const [applied, setApplied] = useState(false)

  return (
    <button
      type="button"
      disabled={!isLoggedIn || applied}
      onClick={() => setApplied(true)}
      className={styles.applyButton}
    >
      {!isLoggedIn
        ? 'Inicia sesión para aplicar'
        : applied
          ? 'Postulación enviada'
          : 'Aplicar ahora'}
    </button>
  )
}

function DetailFavoriteButton({ jobId }) {
  const { toggleFavorite, isFavorite } = useFavoritesStore()
  const { isLoggedIn } = useAuthStore()
  const saved = isFavorite(jobId)

  return (
    <button
      type="button"
      disabled={!isLoggedIn}
      onClick={() => toggleFavorite(jobId)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.875rem 1.25rem',
        borderRadius: '0.75rem',
        border: '1px solid rgba(255, 255, 255, 0.18)',
        background: saved ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255, 255, 255, 0.04)',
        color: saved ? '#f87171' : 'inherit',
        fontWeight: 600,
        fontSize: '0.95rem',
        cursor: isLoggedIn ? 'pointer' : 'not-allowed',
        opacity: isLoggedIn ? 1 : 0.6,
        marginBottom: '2rem',
      }}
    >
      <svg
        width="18"
        height="18"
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
      <span>{saved ? 'Guardado en favoritos' : 'Guardar en favoritos'}</span>
    </button>
  )
}

export default function JobDetail() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadJob() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Oferta no encontrada')
        const json = await response.json()
        setJob(json)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadJob()
    return () => controller.abort()
  }, [jobId])

  if (loading) {
    return (
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        <div className={styles.loading}>
          <p className={styles.loadingText}>Cargando oferta...</p>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        <div className={styles.error}>
          <h2 className={styles.errorTitle}>Oferta no encontrada</h2>
          <button
            type="button"
            onClick={() => navigate('/search')}
            className={styles.errorButton}
          >
            Volver al listado de empleos
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
      <title>{`${job.titulo} — ${job.empresa} | DevJobs`}</title>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/search" className={styles.breadcrumbButton}>
            Empleos
          </Link>
          <span className={styles.breadcrumbSeparator}>/</span>
          <span className={styles.breadcrumbCurrent}>{job.titulo}</span>
        </nav>

        <header className={styles.header}>
          <h1 className={styles.title}>{job.titulo}</h1>
          <p className={styles.meta}>
            {job.empresa} — {job.ubicacion}
          </p>
        </header>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <DetailApplyButton />
          <DetailFavoriteButton jobId={job.id} />
        </div>

        <JobSection title="Descripción del puesto" content={job.content?.description || job.descripcion} />
        <JobSection title="Responsabilidades" content={job.content?.responsibilities} />
        <JobSection title="Requisitos" content={job.content?.requirements} />
        <JobSection title="Acerca de la empresa" content={job.content?.about} />
      </div>
    </div>
  )
}
