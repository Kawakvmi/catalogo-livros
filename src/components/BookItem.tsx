import React from 'react'
import type { BookItemProps } from '../types/Book.ts'



const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggle }) => {
  const handleDelete = () => {
    if (!book._id) return
    onDelete(book._id)
  }

  const handleToggle = () => {
    if (!book._id || !onToggle) return
    const next = book.status === 'Lido' ? 'Não lido' : 'Lido'
    onToggle(book._id, next)
  }

  return (
    <div className="card">
      <div>
        <h3 className="title">{book.title}</h3>
        <div className="meta">Autor: {book.author}</div>
        <div className="badges">
          <span className="badge">Status: {book.status}</span>
          {book._id && <span className="badge">_id: {book._id}</span>}
        </div>
      </div>

      <div className="actions">
        {onToggle && (
          <button className="btn-toggle" onClick={handleToggle} title="Alternar status">Alternar</button>
        )}
        <button className="btn-del" onClick={handleDelete} title="Remover">Remover</button>
      </div>
    </div>
  )
}

export default BookItem
