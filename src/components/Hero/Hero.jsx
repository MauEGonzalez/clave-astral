import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>Clave Astral</h1>
        <p className={styles.subtitle}>Tu guía mística de Tarot y Astrología</p>
      </div>
    </section>
  );
};

export default Hero;