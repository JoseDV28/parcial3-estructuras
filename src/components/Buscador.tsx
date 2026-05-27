import { useState, useRef } from 'react'
import { Trie } from '../structures/Trie'
import styles from './Buscador.module.scss'

export default function Buscador() {
  const trieRef = useRef(new Trie())
  const [canciones, setCanciones] = useState<string[]>([])
  const [inputAgregar, setInputAgregar] = useState('')
  const [inputBuscar, setInputBuscar] = useState('')
  const [inputPrefijo, setInputPrefijo] = useState('')
  const [resultadoBusqueda, setResultadoBusqueda] = useState('')
  const [sugerencias, setSugerencias] = useState<string[]>([])

  const agregarCancion = () => {
    if (!inputAgregar.trim()) return
    trieRef.current.insert(inputAgregar.trim())
    setCanciones([...canciones, inputAgregar.trim()])
    setInputAgregar('')
  }

  const buscarCancion = () => {
    const existe = trieRef.current.search(inputBuscar.trim())
    setResultadoBusqueda(existe ? 'La cancion existe' : 'La cancion no existe')
  }

  const handlePrefijo = (valor: string) => {
    setInputPrefijo(valor)
    setSugerencias(valor ? trieRef.current.getWordsWithPrefix(valor) : [])
  }

  return (
    <div className={styles.container}>
      <h2>Buscador de Canciones</h2>
      <div className={styles.row}>
        <input className={styles.input} value={inputAgregar} onChange={e => setInputAgregar(e.target.value)} placeholder="Nombre de la cancion" />
        <button className={styles.btn} onClick={agregarCancion}>Agregar</button>
      </div>
      <ul className={styles.lista}>
        {canciones.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
      <div className={styles.row}>
        <input className={styles.input} value={inputBuscar} onChange={e => setInputBuscar(e.target.value)} placeholder="Buscar cancion exacta" />
        <button className={styles.btn} onClick={buscarCancion}>Buscar</button>
      </div>
      {resultadoBusqueda && <p className={styles.resultado}>{resultadoBusqueda}</p>}
      <input className={styles.input} value={inputPrefijo} onChange={e => handlePrefijo(e.target.value)} placeholder="Buscar por prefijo" />
      <ul className={styles.sugerencias}>
        {sugerencias.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </div>
  )
}
