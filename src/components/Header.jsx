import { NavLink } from "react-router"
import { useAuthStore } from '../store/authStore'
import { useFavoritesStore } from "../store/favoritesStore"

export function Header(){
    
    return(
        <header className="header-general">
            <div className="div-logo-nav">
                <h1>
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                    DevJobs
                </h1>
        
                <nav>
                    <NavLink 
                        to="/"
                        className={({ isActive }) => isActive ? 'nav-link-active' : ''}
                    >Inicio</NavLink>
                    <NavLink 
                        to="/search"
                        className={({ isActive }) => isActive ? 'nav-link-active' : ''}
                    >Empleos</NavLink>

                    <HeaderUserButton />
                </nav>
            </div>
            <div className="div-buttons-header">
                {/* <a className="button-secondary" href="#">Subir CV</a> */}
                <HeaderLoginButton />
            </div>
        </header>
    )
}

const HeaderLoginButton = () =>{
    const { isLoggedIn, login, logout } = useAuthStore()
    const { clearFavorites } = useFavoritesStore()
    
    const handleLogout = () => {
        logout()
        clearFavorites()
    }

    return isLoggedIn
        ? <button onClick={handleLogout} className="button-secondary button-header-action">Cerrar Sesion</button>
        : <button onClick={login} className="button-secondary button-header-action">Iniciar Sesión</button>
}

const HeaderUserButton = () =>{
    const { isLoggedIn } = useAuthStore()
    const { countFavorites } = useFavoritesStore()

    const numberOfFavorites = countFavorites()

    if (isLoggedIn) {
        return (
            <NavLink 
                to="/profile"
                className={({ isActive }) => isActive ? 'nav-link-active' : ''}
            >
                Perfil ❤️{numberOfFavorites}
            </NavLink>
        )
    }
}
