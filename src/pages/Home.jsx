import { HomeBenefitsSection } from "./home/HomeBenefitsSection.jsx"
import { HomeHeroSection } from "./home/HomeHeroSection.jsx"
import { HomeHowItWorksSection } from "./home/HomeHowItWorksSection.jsx"
import styles from "./Home.module.css"

export default function HomePage(){
    return (
        <main className={styles.home}>
            <HomeHeroSection />
            <HomeBenefitsSection />
            <HomeHowItWorksSection />
        </main>
    )
}
