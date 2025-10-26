export type BookStatus = 'Lido' | 'Não lido'

export interface Book {
  _id?: string
  title: string
  author: string
  status: BookStatus
}

// Props
export interface BookItemProps {
  book: Book
  onDelete: (id: string) => void
  onToggle?: (id: string, nextStatus: BookStatus) => void // opcional
}

export interface BookListProps {
  books: Book[]
  onDelete: (id: string) => void
  onToggle?: (id: string, nextStatus: BookStatus) => void
}

export interface BookFormProps {
  onAdd: (book: Omit<Book, '_id'>) => void
}
