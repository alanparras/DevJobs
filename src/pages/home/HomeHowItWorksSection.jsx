import { useEffect, useRef, useState } from "react"
import { Link } from "../../components/Link.jsx"
import styles from "../Home.module.css"

const steps = [
    {
        number: "01",
        title: "Explora oportunidades",
        description: "Busca por puesto, tecnología o empresa y descubre ofertas que se ajusten a tu perfil.",
    },
    {
        number: "02",
        title: "Conoce cada propuesta",
        description: "Revisa responsabilidades, requisitos y detalles de la empresa antes de decidir.",
    },
    {
        number: "03",
        title: "Guarda tus favoritas",
        description: "Inicia sesión para guardar las ofertas que te interesan y volver a ellas fácilmente.",
    },
]

export function HomeHowItWorksSection(){
    const sectionRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const section = sectionRef.current
        if (!section) return

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true)
                observer.disconnect()
            }
        }, { threshold: 0.2 })

        observer.observe(section)
        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            className={`${styles.howItWorks} ${isVisible ? styles.isVisible : ""}`}
        >
            <div className={styles.howInner}>
                <div className={styles.howIntro}>
                    <span className={styles.sectionEyebrow}>TRES PASOS PARA EMPEZAR</span>
                    <h3>Tu búsqueda, paso a paso.</h3>
                    <p>Encuentra, compara y guarda oportunidades en un solo lugar.</p>
                    <Link href="/search" className={`button-primary ${styles.stepsButton}`}>
                        Explorar ofertas <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <ol className={styles.steps}>
                    {steps.map(step => (
                        <li className={styles.step} key={step.number}>
                            <span className={styles.stepIndex}>{step.number}</span>
                            <h4>{step.title}</h4>
                            <p>{step.description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
