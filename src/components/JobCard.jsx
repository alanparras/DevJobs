import { useState } from "react"
import { Link } from "./Link.jsx"
import { useFavoritesStore } from "../store/favoritesStore.js"
import { useAuthStore } from "../store/authStore.js"

export function JobCard({ job }){
    return(
        <article 
            data-modalidad={job.data.modalidad}
            data-nivel={job.data.nivel}
            data-technology={job.data.technology}
            className="job-listing-card"
        >
            <div>
                <h3>
                    <Link href={`/jobs/${job.id}`}>
                        {job.titulo}
                    </Link>
                </h3>
                <small>{job.empresa} | {job.ubicacion}</small>
                <p>{job.descripcion}</p>
            </div>
            <div className="div-button-jobcard">
                <JobCardFavoriteButton jobId={job.id}/>
                {/* <JobCardApplyButton jobId={job.id}/> */}
            </div>
        </article>
    )
}

function JobCardFavoriteButton({ jobId }){
    const { toggleFavorite, isFavorite } = useFavoritesStore()
    const { isLoggedIn } = useAuthStore() 
    const favorite = isFavorite(jobId)

    return(
        <button
            disabled={!isLoggedIn}
            className={`button-primary button-favorite${favorite ? ' is-favorite' : ''}`}
            onClick={() => toggleFavorite(jobId)}
        >
            {favorite ? '♥' : '♡'}
        </button>
    )
}
function JobCardApplyButton({ jobId }){
    const [isApplied, setIsApplied] = useState(false)
    const { isLoggedIn } = useAuthStore() 

    const handleApplyClick = () =>{
        setIsApplied(true)
    }

    const buttonClasses = isApplied ? 'button-apply-job button-primary is-applied' : 'button-apply-job button-primary'
    const buttonText = isApplied ? 'Aplicado' : 'Aplicar'

    return(
        <button disabled={!isLoggedIn} className={buttonClasses} id="boton-importante" onClick={handleApplyClick}>{buttonText}</button>
    )
}