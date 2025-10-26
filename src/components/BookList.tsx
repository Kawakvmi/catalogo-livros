import React from 'react'
import BookItem from './BookItem'
import { BookListProps } from '../types/Book'

const BookList: React.FC<BookListProps> = ({ books, onDelete, onToggle }) => {
  if (!books.length) return <div className="empty">Nenhum livro cadastrado…</div>

  return (
    <div className="list">
      {books.map(b => (
        <BookItem key={b._id ?? `${b.title}-${b.author}`} book={b} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  )
}

export default BookList
