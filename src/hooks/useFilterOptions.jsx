import { useEffect, useState } from "react";

export function useFilterOptions() {
    const [options, setOptions] = useState({
        technologies: [],
        locations: [],
        levels: []
    })

    useEffect(() => {
        async function fetchOptions(){
            try {
                const response = await fetch(`https://devjobs-murex-rho.vercel.app/jobs`)
                // const response = await fetch(`http://localhost:1234/jobs`)
                const json = await response.json()
                
                const technologies = new Set()
                const locations = new Map()
                const levels = new Set()
                
                json.data.forEach(({ data, ubicacion }) => {
                    data.technology.forEach(t => technologies.add(t))
                    locations.set(data.modalidad, ubicacion)
                    levels.add(data.nivel)
                })

                setOptions({
                    technologies: [...technologies].sort(),
                    locations: [...locations].map(([value, label]) => ({value, label})),
                    levels: [...levels].sort()
                })

            } catch (error) {
                console.log('Error fetching options: ', error)
            }
        }

        fetchOptions()
    }, [])

    return options
}