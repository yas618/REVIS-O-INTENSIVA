import { useState } from "react"

export default function BuscaSegura() {
  const [termo, setTermo] = useState("")

  return (
    <input
      value={termo}
      onChange={(e) => setTermo(e.target.value)}
    />
  )
}