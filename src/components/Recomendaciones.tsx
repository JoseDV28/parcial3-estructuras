import { useState, useRef } from 'react'
import { Graph } from '../structures/Graph'
import styles from './Recomendaciones.module.scss'

export default function Recomendaciones() {
  const graphRef = useRef(new Graph())
  const [vertices, setVertices] = useState<string[]>([])
  const [inputVertice, setInputVertice] = useState('')
  const [inputDesde, setInputDesde] = useState('')
  const [inputHasta, setInputHasta] = useState('')
  const [inputConsulta, setInputConsulta] = useState('')
  const [recomendaciones, setRecomendaciones] = useState<string[]>([])

  const agregarCancion = () => {
    if (!inputVertice.trim()) return
    graphRef.current.addVertex(inputVertice.trim())
    setVertices(graphRef.current.getAllVertices())
    setInputVertice('')
  }

  const agregarConexion = () => {
    if (!inputDesde.trim() || !inputHasta.trim()) return
    graphRef.current.addEdge(inputDesde.trim(), inputHasta.trim())
    setVertices(graphRef.current.getAllVertices())
    setInputDesde('')
    setInputHasta('')
  }

  const obtenerRecomendaciones = () => {
    setRecomendaciones(graphRef.current.getNeighbors(inputConsulta.trim()))
  }

  return (
    <div className={styles.container}>
      <h2>Recomendaciones</h2>
      <div className={styles.row}>
        <input className={styles.input} value={inputVertice} onChange={e => setInputVertice(e.target.value)} placeholder="Nombre cancion" />
        <button className={styles.btn} onClick={agregarCancion}>Agregar</button>
      </div>
      <ul className={styles.lista}>
        {vertices.map((v, i) => <li key={i}>{v}</li>)}
      </ul>
      <div className={styles.row}>
        <input className={styles.input} value={inputDesde} onChange={e => setInputDesde(e.target.value)} placeholder="Desde" />
        <input className={styles.input} value={inputHasta} onChange={e => setInputHasta(e.target.value)} placeholder="Hasta" />
        <button className={styles.btn} onClick={agregarConexion}>Conectar</button>
      </div>
      <div className={styles.row}>
        <input className={styles.input} value={inputConsulta} onChange={e => setInputConsulta(e.target.value)} placeholder="Ver recomendaciones de..." />
        <button className={styles.btn} onClick={obtenerRecomendaciones}>Ver</button>
      </div>
      <ul className={styles.lista}>
        {recomendaciones.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
    </div>
  )
}
