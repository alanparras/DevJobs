import { useEffect, useState } from "react"

const RESULTS_PER_PAGE = 4

export function useJobsFetch({ filters, textToFilter, currentPage }){

    const [jobs, setJobs] = useState([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let ignore = false

        async function fetchJobs(){
            try {
                setLoading(true)
                
                const params = new URLSearchParams()
                if(textToFilter) params.append('text', textToFilter)
                if(filters.technology) params.append('technology', filters.technology)
                if(filters.location) params.append('type', filters.location)
                const level = filters.expLevel === 'mid-level' ? 'mid' : filters.expLevel
                if(level) params.append('level', level)
                
                const offset = (currentPage - 1) * RESULTS_PER_PAGE
                params.append('limit', RESULTS_PER_PAGE)
                params.append('offset', offset)

                const queryParams = params.toString()

                // const response = await fetch(`http://localhost:1234/jobs?${queryParams}`)
                const response = await fetch(`https://devjobs-murex-rho.vercel.app/jobs?${queryParams}`)
                if (!response.ok) throw new Error(`HTTP ${response.status}`)
                const json = await response.json()

                if (ignore) return
                setJobs(json.data ?? [])
                setTotal(json.total ?? 0)
            } catch (error) {
                if (!ignore) console.log('Error fetching jobs:', error)
            } finally {
                if (!ignore) setLoading(false)
            }
        }

        fetchJobs()
    }, [filters, textToFilter, currentPage])

    const totalPages = Math.ceil(total / RESULTS_PER_PAGE)


    return{
        jobs,
        total,
        totalPages,
        loading
    }
}