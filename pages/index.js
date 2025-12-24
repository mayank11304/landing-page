import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>My Landing Page</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <h2>Build Fast & Modern Web Apps</h2>
        <p>Using React and Next.js</p>
        <button>Get Started</button>
      </section>

      <section className={styles.features}>
        <div className={styles.card}>🚀 Fast Performance</div>
        <div className={styles.card}>📱 Responsive Design</div>
        <div className={styles.card}>⚡ Easy Deployment</div>
      </section>

      <footer className={styles.footer}>
        <p>© 2025 My Landing Page</p>
      </footer>
    </div>
  );
}
