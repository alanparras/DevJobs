import { Link } from "../../components/Link.jsx"
import { useRouter } from "../../hooks/useRouter"
import styles from "../Home.module.css"

export function HomeHeroSection(){
    const { navigateTo } = useRouter()

    const handleSearch = (event) =>{
        event.preventDefault()
        const formData = new FormData(event.target)
        const searchTerm = formData.get('search')

        const url = searchTerm
            ? `/search?text=${encodeURIComponent(searchTerm)}`
            : '/search'

        navigateTo(url)
    }

    return (
        <section className={styles.hero}>
            <img className={styles.heroImage} src="/background.webp" alt="" />
            <div className={styles.heroContent}>
                <span className={styles.eyebrow}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    Tu próximo paso empieza aquí
                </span>
                <h2 className={styles.heroTitle}>
                    El trabajo que buscas.
                    <span>El futuro que imaginas.</span>
                </h2>
                <p className={styles.heroDescription}>
                    Conecta con equipos que valoran tu talento y encuentra una oportunidad a tu medida.
                </p>

                <form className={styles.searchForm} role="search" onSubmit={handleSearch}>
                    <div className={styles.searchControl}>
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-4-4" />
                        </svg>
                        <input
                            type="text"
                            role="searchbox"
                            name="search"
                            id="search"
                            aria-label="Buscar empleos"
                            placeholder="Puesto, tecnología o empresa"
                        />
                        <button type="submit" className={`button-primary ${styles.searchButton}`}>
                            Buscar empleos
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </form>

                <p className={styles.searchHint}>
                    Explora oportunidades en <strong>Frontend</strong>, <strong>React</strong> y <strong>UX/UI</strong>
                </p>
                <Link href="/search" className={styles.browseLink}>
                    Ver todas las ofertas <span aria-hidden="true">↗</span>
                </Link>
            </div>
            <div className={styles.heroAccent} aria-hidden="true" />
        </section>
    )
}
