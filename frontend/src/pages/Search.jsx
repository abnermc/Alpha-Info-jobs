import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { SearchFormSection } from '../components/SearchFormSection.jsx'
import { JobsListings } from '../components/JobsListings.jsx'
import { Pagination } from '../components/Pagination.jsx'
import { Spinner } from '../components/Spinner.jsx'
import { API_BASE_URL } from '../config.js'

const RESULTS_PER_PAGE = 5

const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const [filters, setFilters] = useState(() => ({
    technology: searchParams.get('technology') || '',
    location: searchParams.get('type') || '',
    experienceLevel: searchParams.get('level') || '',
  }))

  const [textFilter, setTextFilter] = useState(() => searchParams.get('text') || '')
  const [currentPage, setCurrentPage] = useState(() => {
    const page = Number(searchParams.get('page'))
    return !Number.isNaN(page) && page >= 1 ? page : 1
  })

  const [jobs, setJobs] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchJobs() {
      try {
        setLoading(true)
        setError(null)

        const params = new URLSearchParams()
        if (textFilter) params.append('text', textFilter)
        if (filters.technology) params.append('technology', filters.technology)
        if (filters.location) params.append('type', filters.location)
        if (filters.experienceLevel) params.append('level', filters.experienceLevel)

        const offset = (currentPage - 1) * RESULTS_PER_PAGE
        params.append('limit', String(RESULTS_PER_PAGE))
        params.append('offset', String(offset))

        const response = await fetch(`${API_BASE_URL}/jobs?${params.toString()}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Error ${response.status} al cargar empleos`)
        }

        const json = await response.json()
        setJobs(Array.isArray(json.data) ? json.data : [])
        setTotal(typeof json.total === 'number' ? json.total : 0)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError('No se pudieron cargar los empleos. Intenta nuevamente.')
        setJobs([])
        setTotal(0)
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchJobs()
    return () => controller.abort()
  }, [filters, textFilter, currentPage])

  useEffect(() => {
    const newParams = new URLSearchParams()
    if (textFilter) newParams.set('text', textFilter)
    if (filters.technology) newParams.set('technology', filters.technology)
    if (filters.location) newParams.set('type', filters.location)
    if (filters.experienceLevel) newParams.set('level', filters.experienceLevel)
    if (currentPage > 1) newParams.set('page', String(currentPage))

    setSearchParams(newParams, { replace: true })
  }, [filters, textFilter, currentPage, setSearchParams])

  const totalPages = Math.ceil(total / RESULTS_PER_PAGE)

  const hasActiveFilters =
    textFilter !== '' ||
    filters.technology !== '' ||
    filters.location !== '' ||
    filters.experienceLevel !== ''

  const handlePagesChange = (page) => {
    setCurrentPage(page)
  }

  const handleSearch = (nextFilters) => {
    setFilters(nextFilters)
    setCurrentPage(1)
  }

  const handleTextFilter = (nextText) => {
    setTextFilter(nextText)
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setTextFilter('')
    setFilters({
      technology: '',
      location: '',
      experienceLevel: '',
    })
    setCurrentPage(1)
  }

  return {
    total,
    loading,
    error,
    jobs,
    totalPages,
    currentPage,
    filters,
    textFilter,
    hasActiveFilters,
    handlePagesChange,
    handleSearch,
    handleTextFilter,
    handleClearFilters,
  }
}

export default function SearchPage() {
  const {
    total,
    loading,
    error,
    jobs,
    totalPages,
    currentPage,
    filters,
    textFilter,
    hasActiveFilters,
    handlePagesChange,
    handleSearch,
    handleTextFilter,
    handleClearFilters,
  } = useFilters()

  const title = loading ? 'Cargando... | DevJobs' : `${total} empleos encontrados | DevJobs`

  return (
    <main>
      <title>{title}</title>
      <meta
        name="description"
        content="Listado de empleos tech con búsqueda, filtros y paginación sincronizada con la URL."
      />
      <SearchFormSection
        initialText={textFilter}
        onSearch={handleSearch}
        onTextFilter={handleTextFilter}
        initialFilters={filters}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />
      <section>
        <h2 style={{ textAlign: 'center' }}>
          Resultados de búsqueda {!loading && !error ? `(${total})` : ''}
        </h2>
        {loading ? (
          <Spinner />
        ) : error ? (
          <p style={{ textAlign: 'center', color: '#f87171', padding: '2rem 1rem' }}>{error}</p>
        ) : (
          <JobsListings jobs={jobs} />
        )}
        {!loading && !error && totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePagesChange}
          />
        )}
      </section>
    </main>
  )
}
