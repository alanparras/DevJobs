
import { SectionForm } from '../components/SectionForm.jsx'
import { SectionJobResult } from '../components/SectionJobResult.jsx'
import { Pagination } from '../components/Pagination.jsx'

import { useFilter } from '../hooks/useFilter.jsx'

export default function SearchPage() {
    const {
        jobs,
        filters,
        total,
        totalPages,
        currentPage,
        textToFilter,
        hasActiveFilters,
        handlePageChange,
        handleSearch,
        handleTextFilter,
        handleClearFilters} = useFilter()
    
    const title = `Resultados: ${total}, Pagina ${currentPage} - DevJobs`

    return (
        <main>
            <title>{title}</title>

            <SectionForm 
                filters={filters}
                initialText={textToFilter}
                onSearch={handleSearch} 
                onTextFilter={handleTextFilter} 
                hasActiveFilters={hasActiveFilters} 
                onClearFilters={handleClearFilters}
            />

            <SectionJobResult jobs={jobs}/>

            <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={handlePageChange} 
            />
        </main>
    )
}
