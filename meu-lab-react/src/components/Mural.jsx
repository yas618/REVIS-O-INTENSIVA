import { useState } from "react"

export default function Mural() {
  const [tweets, setTweets] = useState(["Estudando React"])

  const enviarTweet = () => {
    setTweets(prev => [...prev, "Novo tweet"])
  }

  return (
    <div>
      <button onClick={enviarTweet}>
        Postar
      </button>

      <ul>
        {tweets.map((tweet, index) => (
          <li key={index}>{tweet}</li>
        ))}
      </ul>
    </div>
  )
}