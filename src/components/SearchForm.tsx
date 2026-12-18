import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchForm() {
  const [text, setText] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const q = text.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Brano o artista"
        aria-label="Cerca un brano o un artista"
      />
      <button type="submit">Cerca</button>
    </form>
  )
}
