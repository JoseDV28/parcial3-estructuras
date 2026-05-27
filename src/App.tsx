import './styles/main.scss'
import styles from './App.module.scss'
import Buscador from './components/Buscador'
import Ranking from './components/Ranking'
import Recomendaciones from './components/Recomendaciones'

export default function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Spotify - Panel de Musica</h1>
        <p>Tu musica, tus recomendaciones!</p>
      </header>
      <main className={styles.grid}>
        <Buscador />
        <Ranking />
        <Recomendaciones />
      </main>
    </div>
  )
}
