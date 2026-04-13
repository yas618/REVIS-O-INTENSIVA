import { useState } from "react"

export default function Mural() {
  const [tweets, setTweets] = useState([])
  const [texto, setTexto] = useState("")

  const enviarTweet = () => {
    if (texto.trim() === "") return
    setTweets(prev => [...prev, texto])
    setTexto("")
  }

  return (
    <div>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escreva algo..."
      />
      <button onClick={enviarTweet}>Postar</button>

      <ul>
        {tweets.map((tweet, i) => (
          <li key={i}>{tweet}</li>
        ))}
      </ul>
    </div>
  )
}