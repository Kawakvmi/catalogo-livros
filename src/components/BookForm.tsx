import React, { useState } from 'react'
import { Book, BookFormProps, BookStatus } from '../types/Book'

const initial: Omit<Book, '_id'> = { title: '', author: '', status: 'Não lido' }

const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
  const [form, setForm] = useState<Omit<Book, '_id'>>(initial)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.author.trim()) return
    onAdd({ title: form.title.trim(), author: form.author.trim(), status: form.status as BookStatus })
    setForm(initial)
  }

  return (
    <form onSubmit={handleSubmit} className="list" aria-label="Adicionar livro">
      <div className="row">
        <input
          className="input"
          name="title"
          placeholder="Título"
          value={form.title}
          onChange={handleChange}
        />
        <input
          className="input"
          name="author"
          placeholder="Autor"
          value={form.author}
          onChange={handleChange}
        />
        <select
          className="select"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Não lido">Não lido</option>
          <option value="Lido">Lido</option>
        </select>
        <button className="button" type="submit" disabled={!form.title.trim() || !form.author.trim()}>Adicionar</button>
      </div>
    </form>
  )
}

export default BookForm
