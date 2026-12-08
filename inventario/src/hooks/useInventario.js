import { useState, useEffect } from 'react'

const API = import.meta.env.VITE_API_URL

export function useInventario() {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  async function cargar() {
    try {
      const res = await fetch( `${API}/api/productos/` )
      if (!res.ok) throw new Error( 'No se pudieron cargar los productos' )
      const datos = await res.json()
      setItems(datos)
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false) 
    }
  }

  useEffect(() => { cargar() }, [])

  function agregar(nombre, cantidad) {
    const nuevo = {
      id: Date.now(), nombre, cantidad, fecha_registro: new Date().toISOString(),
    }
    setItems((prev) => [...prev, nuevo]);
  }

  function cambiar(id, delta) {
    setItems((prev) => prev.map((i) =>
      i.id === id ? { ...i, cantidad: Math.max(0, i.cantidad + delta) } : i
    ))
  }

  const vaciar = () => setItems([])
  const total = items.reduce((suma, i) => suma + i.cantidad, 0)

  return { items, agregar, cambiar, vaciar, total, cargando, error }
}