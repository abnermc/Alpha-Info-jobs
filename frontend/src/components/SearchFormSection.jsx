import { useEffect, useRef, useState } from 'react'

export function SearchFormSection({
  hasActiveFilters,
  initialFilters,
  onTextFilter,
  onSearch,
  onClearFilters,
  initialText,
}) {
  const [searchText, setSearchText] = useState(initialText)
  const timeoutRef = useRef(null)

  useEffect(() => {
    setSearchText(initialText)
  }, [initialText])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleTextChange = (event) => {
    const text = event.target.value
    setSearchText(text)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      onTextFilter(text)
    }, 400)
  }

  const handleClearInput = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setSearchText('')
    onTextFilter('')
  }

  const handleSelectChange = (event) => {
    const { name, value } = event.target
    onSearch({
      ...initialFilters,
      [name]: value,
    })
  }

  const handleClearAll = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setSearchText('')
    onClearFilters()
  }

  return (
    <section className="jobs-search">
      <h1>Encuentra tu próximo trabajo</h1>
      <p>Explora oportunidades en el sector tecnológico filtrando por stack, ubicación o nivel.</p>

      <form onSubmit={(e) => e.preventDefault()} id="empleos-search-form" role="search">
        <div className="search-bar">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
            <path d="M21 21l-6 -6" />
          </svg>

          <input
            name="text"
            id="empleos-search-input"
            type="text"
            placeholder="Buscar trabajos, empresas o habilidades"
            value={searchText}
            onChange={handleTextChange}
          />
          {searchText && (
            <button type="button" onClick={handleClearInput} aria-label="Limpiar búsqueda">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <div className="search-filters">
          <select
            name="technology"
            value={initialFilters.technology}
            id="filter-technology"
            onChange={handleSelectChange}
          >
            <option value="">Tecnología</option>
            <optgroup label="Tecnologías populares">
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="react">React</option>
              <option value="nodejs">Node.js</option>
            </optgroup>
            <option value="java">Java</option>
            <option value="csharp">C#</option>
            <option value="c">C</option>
            <option value="c++">C++</option>
            <option value="ruby">Ruby</option>
            <option value="php">PHP</option>
          </select>

          <select
            name="location"
            value={initialFilters.location}
            id="filter-location"
            onChange={handleSelectChange}
          >
            <option value="">Ubicación</option>
            <option value="remoto">Remoto</option>
            <option value="cdmx">Ciudad de México</option>
            <option value="guadalajara">Guadalajara</option>
            <option value="monterrey">Monterrey</option>
            <option value="barcelona">Barcelona</option>
          </select>

          <select
            name="experienceLevel"
            value={initialFilters.experienceLevel}
            id="filter-experience-level"
            onChange={handleSelectChange}
          >
            <option value="">Nivel de experiencia</option>
            <option value="junior">Junior</option>
            <option value="mid">Mid-level</option>
            <option value="senior">Senior</option>
            <option value="lead">Lead</option>
          </select>

          {hasActiveFilters && (
            <button type="button" className="button-clear-filters" onClick={handleClearAll}>
              <span>Limpiar filtros</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M4 7l16 0" />
                <path d="M10 11l0 6" />
                <path d="M14 11l0 6" />
                <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
              </svg>
            </button>
          )}
        </div>
      </form>
    </section>
  )
}
