import { Link } from "../components/Link.jsx"
import { useRouter } from "../hooks/useRouter"
import styles from "./Home.module.css"

export default function HomePage(){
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
        <main className={styles.home}>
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

            <section className={styles.features}>
                <div className={styles.sectionHeading}>
                    <span className={styles.sectionEyebrow}>MEJOR PARA TU CARRERA</span>
                    <h3>Tu talento merece el lugar correcto.</h3>
                    <p>Menos vueltas en la búsqueda. Más oportunidades para crecer.</p>
                </div>

                <div className={styles.featureGrid}>
                    <article className={styles.featureCard}>
                        <span className={styles.iconWrap}>
                            <svg aria-hidden="true" fill="none" height="26" viewBox="0 0 24 24" width="26" xmlns="http://www.w3.org/2000/svg">
                                <rect height="16" rx="2" width="18" x="3" y="5" />
                                <path d="M8 5V3m8 2V3M3 10h18m-12 5h6" />
                            </svg>
                        </span>
                        <h4>Oportunidades para crecer</h4>
                        <p>Encuentra roles que encajan con tus habilidades y el siguiente paso que quieres dar.</p>
                    </article>

                    <article className={styles.featureCard}>
                        <span className={styles.iconWrap}>
                            <svg aria-hidden="true" fill="none" height="26" viewBox="0 0 24 24" width="26" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87m-1-11.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </span>
                        <h4>Equipos que te valoran</h4>
                        <p>Descubre empresas que buscan tu experiencia y apuestan por el talento tecnológico.</p>
                    </article>

                    <article className={styles.featureCard}>
                        <span className={styles.iconWrap}>
                            <svg aria-hidden="true" fill="none" height="26" viewBox="0 0 24 24" width="26" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 3v18m6-14H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                            </svg>
                        </span>
                        <h4>Un camino a tu medida</h4>
                        <p>Explora nuevas posibilidades profesionales y encuentra el próximo desafío ideal.</p>
                    </article>
                </div>
            </section>
        </main>
    )
}
