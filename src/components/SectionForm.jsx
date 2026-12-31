import { useRef } from "react"
import { useSearchForm } from "../hooks/useSearchForm"
import { useFilterOptions } from "../hooks/useFilterOptions"

const LEVEL_LABELS = {
    junior: 'Junior',
    'mid-level': 'Semi Senior',
    senior: 'Senior'
}

export function SectionForm({ filters, initialText, onSearch, onTextFilter, hasActiveFilters, onClearFilters }) {

    const { 
        technologies, 
        locations, 
        levels 
    } = useFilterOptions()

    const formRef = useRef(null)

    const {
        searchText, 
        handleSubmit, 
        handleTextChange,
        handleFiltersChange,
        handleClearFilters
    } = useSearchForm({ filters, initialText, onSearch, onTextFilter, onClearFilters })

    const buttonClearFiltersClasses = hasActiveFilters 
        ? 'button-clear-filters is-active' 
        : 'button-clear-filters'


    return(
        <section className="section-search">
            <div className="div-search-text">
                <h2>Encuentra tu próximo trabajo</h2>
                <p className="p-subtitulo">Explora miles de oportunidades en el sector tecnológico.</p>
            </div>
            <form ref={formRef} onSubmit={handleSubmit} role="search" id="search-form">
                <div className="search-bar">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-search"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></svg>
                    <input 
                        type="text" 
                        name="searchText" 
                        id="search-input" 
                        placeholder="Buscar trabajos, empresas o habilidades" 
                        onChange={handleTextChange}
                        value={searchText}
                    />
                </div>
                
                <div className="search-filters">
                    <select
                        className="filter-select" 
                        id="filter-technology"
                        name="technology" 
                        value={filters.technology}
                        onChange={handleFiltersChange}
                    >
                        <option value="">Tecnología</option
                    >
                        {technologies.map(tech => (
                            <option key={tech} value={tech}>{tech}</option>
                        ))}
                        {/* <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                        <option value="java">Java</option>
                        <option value="react">React</option>
                        <option value="nodejs">Node.js</option> */}
                    </select>
                    <select 
                        className="filter-select" 
                        name="location" 
                        id="filter-location" 
                        value={filters.location}
                        onChange={handleFiltersChange}
                    >
                        <option value="">Ubicación</option>
                        {locations.map(({ value, label }) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                        {/* <option value="remoto">Remoto</option>
                        <option value="cdmx">Ciudad de México</option>
                        <option value="guadalajara">Guadalajara</option>
                        <option value="monterrey">Monterrey</option>
                        <option value="barcelona">Barcelona</option> */}
                    </select>
                    <select 
                        className="filter-select" 
                        name="expLevel" 
                        id="filter-experience-level"
                        value={filters.expLevel}
                        onChange={handleFiltersChange}
                    >
                        <option value="">Nivel de experiencia</option>
                        {levels.map(level => (
                            <option key={level} value={level}>{LEVEL_LABELS[level] ?? level}</option>
                        ))}
                        {/* <option value="junior">Junior</option>
                        <option value="mid-level">Semi Senior</option>
                        <option value="senior">Senior</option> */}
                    </select>
                    <button 
                        type="button" 
                        className={buttonClearFiltersClasses} 
                        onClick={handleClearFilters}
                    >
                        Limpiar filtros
                    </button>
                </div>
            </form>
            <span id="selected-value"></span>
        </section>
    )
}