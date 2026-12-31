import { useState, useRef, useEffect } from "react"

export function useSearchForm ({ filters, initialText, onSearch, onTextFilter, onClearFilters }) {
    const [searchText, setSearchText] = useState(initialText)
    const timeoutId = useRef(null)

    useEffect(() => {
        setSearchText(initialText)
    }, [initialText])

    useEffect(() => {
        return () => clearTimeout(timeoutId.current)
    }, [])

    const handleSubmit = (event) =>{
        event.preventDefault()
    }

    const handleTextChange = (event) =>{
        const text = event.target.value
        setSearchText(text)

        if(timeoutId.current) clearTimeout(timeoutId.current)

        timeoutId.current = setTimeout(() => {
            onTextFilter(text)
        }, 500)

    }

    const handleFiltersChange = (event) => {
        const { name, value } = event.target
        onSearch({ ...filters, [name]: value })
    }

    const handleClearFilters = () => {
        clearTimeout(timeoutId.current)
        setSearchText('')
        onClearFilters()
    }

    return{
        searchText,
        handleSubmit,
        handleTextChange,
        handleFiltersChange,
        handleClearFilters
    }
}