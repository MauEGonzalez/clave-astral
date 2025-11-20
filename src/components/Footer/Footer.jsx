import styles from './Footer.module.css';
// Importamos los íconos de 'react-icons'
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.socialIcons}>
        {/* Reemplaza '#' con los links reales de Sharon */}
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><FaTiktok /></a>
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
      </div>
      <p className={styles.copyright}>
        © {new Date().getFullYear()} Clave Astral. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;