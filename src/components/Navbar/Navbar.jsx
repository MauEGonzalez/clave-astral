import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';
// Asegúrate de poner tu logo en la carpeta 'assets' y renombrarlo
import logo from '../../assets/logo-clave-astral.png'; 

const Navbar = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        
        {/* Logo que linkea a Home */}
        <NavLink to="/" className={styles.logoContainer}>
          {/* Usamos el logo que elegimos */}
          <img src={logo} alt="Logo Clave Astral" className={styles.logo} />
        </NavLink>
        
        {/* Lista de links */}
        <ul className={styles.navList}>
          <li>
            {/* NavLink nos da la clase 'active' automáticamente */}
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/quien-soy" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Quién Soy
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contacto" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;