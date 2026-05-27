import { useState, useRef } from 'react'
import { Heap } from '../structures/Heap'
import type { Cancion } from '../structures/Heap'
import styles from './Ranking.module.scss'

export default function Ranking() {
  const heapRef = useRef(new Heap())
  const [ranking, setRanking] = useState<Cancion[]>([])
  const [inputTitulo, setInputTitulo] = useState('')
  const [inputRepro, setInputRepro] = useState('')

  const agregarCancion = () => {
    if (!inputTitulo.trim() || !inputRepro) return
    heapRef.current.insert({ titulo: inputTitulo.trim(), reproducciones: Number(inputRepro) })
    setRanking(heapRef.current.getSorted())
    setInputTitulo('')
    setInputRepro('')
  }

  const extraerTop = () => {
    heapRef.current.extractMax()
    setRanking(heapRef.current.getSorted())
  }

  return (
    <div className={styles.container}>
      <h2>Ranking de Canciones</h2>
      <div className={styles.row}>
        <input className={styles.input} value={inputTitulo} onChange={e => setInputTitulo(e.target.value)} placeholder="Titulo" />
        <input className={styles.input} value={inputRepro} onChange={e => setInputRepro(e.target.value)} placeholder="Reproducciones" type="number" />
        <button className={styles.btn} onClick={agregarCancion}>Agregar</button>
      </div>
      <button className={styles.btnSecundario} onClick={extraerTop}>Extraer top</button>
      <ol className={styles.lista}>
        {ranking.map((c, i) => (
          <li key={i}>
            <span>{c.titulo}</span>
            <span>{c.reproducciones.toLocaleString()} reproducciones</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
