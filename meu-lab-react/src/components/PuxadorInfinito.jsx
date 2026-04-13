import { useEffect, useState } from "react"

export default function PuxadorInfinito() {
  const [dados, setDados] = useState([])

  useEffect(() => {
    fetch("https://api.banco.com/dados")
      .then(res => res.json())
      .then(setDados)
  }, [])

  return <div>{dados.length}</div>
}