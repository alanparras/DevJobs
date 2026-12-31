import { useEffect } from "react";

export function getInitialStateFromUrl(searchParams) {
    const page = Number(searchParams.get('page'))

    return{
        filters: {
            technology: searchParams.get('technology') || '',
            location: searchParams.get('type') || '',
            expLevel: searchParams.get('level') || ''
        },
        textToFilter: searchParams.get('text') || '',
        currentPage: Number.isNaN(page) || page < 1 ? 1 : page
    }
}

export function useFilterUrl({ filters, textToFilter, currentPage, setSearchParams }){
    useEffect(() => {
        const params = new URLSearchParams()

        if(textToFilter) params.set('text', textToFilter)
        if(filters.technology) params.set('technology', filters.technology)
        if(filters.location) params.set('type', filters.location)
        if(filters.expLevel) params.set('level', filters.expLevel)

        if(currentPage > 1) params.set('page', currentPage)

        setSearchParams(params)
    }, [filters, textToFilter, currentPage, setSearchParams])
}