import { useState } from "react"
import { useSearchParams } from "react-router"

import { useJobsFetch } from "./useJobsFetch"
import { getInitialStateFromUrl, useFilterUrl } from "./useFilterUrl"

export function useFilter(){
    const [searchParams, setSearchParams] = useSearchParams()
    const initial = getInitialStateFromUrl(searchParams)

    const [filters, setFilters] = useState(initial.filters)
    const [textToFilter, setTextToFilter] = useState(initial.textToFilter)
    const [currentPage, setCurrentPage] = useState(initial.currentPage)

    const { jobs, total, totalPages, loading } = useJobsFetch({ filters, textToFilter, currentPage })
    
    useFilterUrl({ filters, textToFilter, currentPage, setSearchParams })
    
    const handlePageChange = (page) =>{
        // console.log('Cambiando a la pag:', page)
        setCurrentPage(page)
    }

    const handleSearch = (filters) =>{
        setFilters(filters)
        setCurrentPage(1)
    }
    
    const handleTextFilter = (newText) =>{
        setTextToFilter(newText)
        setCurrentPage(1)
    }

    const handleClearFilters = () => {
        setFilters({
            technology: '',
            location: '',
            expLevel: ''
        })
        setTextToFilter('')
        setCurrentPage(1)
    }
    
    const hasActiveFilters = Boolean(
        filters.technology || filters.location || filters.expLevel || textToFilter
    )

    return{
        loading,
        filters,
        jobs,
        total,
        totalPages,
        currentPage,
        textToFilter,
        hasActiveFilters,
        handlePageChange,
        handleSearch,
        handleTextFilter,
        handleClearFilters
    }
}