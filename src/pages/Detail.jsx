import { useParams, useNavigate } from "react-router"
import { useState, useEffect} from "react"
import { useAuthStore } from "../store/authStore.js"
import { useFavoritesStore } from "../store/favoritesStore.js"
import { Link } from "../components/Link.jsx"
import { JobInfoSection } from "../components/JobInfoSection.jsx"

import styles from "./Details.module.css"

function DetailApplyButton() {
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

function DetailFavoriteButton({ jobId }) {
    const { toggleFavorite, isFavorite } = useFavoritesStore()
    const { isLoggedIn } = useAuthStore()
    const favorite = isFavorite(jobId)

    return(
        <button 
            disabled={!isLoggedIn}
            className={`button-primary button-favorite${favorite ? ' is-favorite' : ''}`}
            onClick={() => toggleFavorite(jobId)} > 
            {favorite ? '♥' : '♡'}
        </button>
    )
}

export default function JobDetail(){
    const { id } = useParams()
    const navigate = useNavigate() 

    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetch(`https://devjobs-murex-rho.vercel.app/jobs/${id}`)
            .then(response =>{
                if(!response.ok) throw new Error('Job Not Found')
                return response.json()
            })
            .then(json =>{
                setJob(json)
            })
            .catch(err =>{
                setError(err.message)
            })
            .finally(() =>{
                setLoading(false)
            })
    }, [id])

    if(loading){
        return(
            <div style={{ maxWidth: '1280px', margin:'0 auto', padding: '0 1rem'}}>
                <div className={styles.loading}>
                    <p className={styles.loadingText}>Cargando...</p>
                </div>
            </div>
        )
    }

    if(error || !job){
        return(
            <div style={{ maxWidth: '1280px', margin:'0 auto', padding: '0 1rem'}}>
                <div className={styles.error}>
                    <h2 className={styles.errorTitle}>
                        Oferta no encontrada
                    </h2>
                    <button
                        onClick={() => navigate('/')}
                        className={styles.errorButton}
                    >
                        Volver al inicio
                    </button>
                </div>
            </div>
        )
    }

    // console.log('La id es:', id)
    return(
        <main className={styles.mainJobInfo}>
            <div className={styles.container}>
                <nav className={styles.breadcrumb}>
                    <Link 
                        href="/search"
                        className={styles.breadcrumbButton}
                    >
                        Empleos
                    </Link>
                    <span className={styles.breadcrumbSeparator}>/</span>
                    <span className={styles.breadcrumbCurrent}>{job.titulo}</span>
                </nav>
            </div>

            <section className={styles.sectionJobInfo}>
                <div className={styles.divJobInfo}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>{job.titulo}</h1>
                        <p className={styles.meta}>{job.empresa} / {job.ubicacion}</p>
                    </header>
                    <div className="div-button-jobcard">
                        <DetailApplyButton />
                        <DetailFavoriteButton jobId={job.id} />
                    </div>
                </div>
            
                <JobInfoSection 
                    title="Descripción del puesto" 
                    content={job.content.description} 
                    style={styles.section}
                />
                <JobInfoSection 
                    title="Responsabilidades" 
                    content={job.content.responsibilities} 
                    style={styles.section}
                />
                <JobInfoSection 
                    title="Requisitos" 
                    content={job.content.requirements} 
                    style={styles.section}
                />
                <JobInfoSection 
                    title="Acerca la empresa" 
                    content={job.content.about} 
                    style={styles.section}
                />
            </section>

            <footer className="footer-apply-job">
                <DetailApplyButton />
            </footer>
        </main>
    )
}