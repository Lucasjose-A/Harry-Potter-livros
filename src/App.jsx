import { useState } from "react";
import BookList from "./components/BookList/BookList.jsx";
import BookDetails from "./components/BookDetails/BookDetails.jsx";
import "./App.css";

const API_URL = "https://potterapi-fedeperin.vercel.app/en/books";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError("");
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(
          `Não foi possível consultar os livros (erro ${response.status}).`
        );
      }

      const data = await response.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      const isNetworkError = err instanceof TypeError;
      setError(
        isNetworkError
          ? "Falha de conexão. Verifique sua internet e tente novamente."
          : err.message || "Ocorreu um erro inesperado."
      );
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Catálogo de Livros — Harry Potter</h1>
        <button
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? "Buscando..." : "Buscar Livros"}
        </button>
      </header>

      <div className="feedback" aria-live="polite">
        {loading && <p className="loading">Carregando livros...</p>}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {searched && !loading && !error && books.length === 0 && (
          <p className="empty">Nenhum livro encontrado.</p>
        )}
      </div>

      <div className="content">
        <section className="panel list-panel" aria-label="Lista de livros">
          <h2>Livros</h2>
          {books.length > 0 ? (
            <BookList
              books={books}
              selectedBook={selectedBook}
              onSelectBook={setSelectedBook}
            />
          ) : (
            <p className="hint">
              {searched
                ? "A lista aparecerá aqui."
                : 'Clique em "Buscar Livros" para carregar a lista.'}
            </p>
          )}
        </section>

        <section className="panel details-panel" aria-label="Detalhes do livro">
          <h2>Detalhes</h2>
          <BookDetails book={selectedBook} />
        </section>
      </div>
    </main>
  );
}

export default App;
