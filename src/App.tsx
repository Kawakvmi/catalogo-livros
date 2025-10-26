import { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import type { Book, BookStatus } from "./types/Book";
import { endpoints, apiGet, apiPost, apiDelete, apiPut } from "./services/api";
import "./styles/global.css";




function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadBooks() {
    try {
      setLoading(true)  
      setError(null)
      const data = await apiGet<Book[]>(endpoints.list())
      setBooks(data)
    } catch (e: any) {
      setError(e.message ?? "Erro ao carregar livros")
    } finally {
      setLoading(false)
    }
  }

  async function addBook(book: Omit<Book, "_id">) {
    try {
      setError(null)
      const created = await apiPost<Book>(endpoints.create(), book)
      setBooks(prev => [created, ...prev])
    } catch (e: any) {
      setError(e.message ?? "Erro ao adicionar livro")
    }
  }

  async function removeBook(id: string) {
    try {
      setError(null)
      await apiDelete(endpoints.delete(id))
      setBooks(prev => prev.filter(b => b._id !== id))
    } catch (e: any) {
      setError(e.message ?? "Erro ao remover livro")
    }
  }

  // (opcional) alternar status com PUT — sem enviar _id no corpo
  async function toggleStatus(id: string, nextStatus: BookStatus) {
    const current = books.find(b => b._id === id)
    if (!current) return
    const body = { title: current.title, author: current.author, status: nextStatus } // sem _id!
    try {
      setError(null)
      await apiPut(endpoints.update(id), body)
      setBooks(prev => prev.map(b => b._id === id ? { ...b, status: nextStatus } : b))
    } catch (e: any) {
      setError(e.message ?? "Erro ao atualizar status")
    }
  }

  useEffect(() => { loadBooks() }, [])

  return (
    <div className="container">
      <h1>Catálogo de Livros</h1>
      <BookForm onAdd={addBook} />
      {loading && <div className="badge">Carregando…</div>}
      {error && <div className="error">{error}</div>}
      <BookList books={books} onDelete={removeBook} onToggle={toggleStatus} />
    </div>
  )
}

export default App
