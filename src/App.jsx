import { useState } from 'react';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';
import './App.css';

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(
        'https://potterapi-fedeperin.vercel.app/pt/books'
      );
      if (!response.ok) {
        throw new Error('Não foi possível consultar os livros. Tente novamente.');
      }
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Falha de rede. Verifique sua conexão e tente novamente.'
          : err.message || 'Ocorreu um erro inesperado.'
      );
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h1>Catálogo de Livros — Harry Potter</h1>

      <button
        className="btn-buscar"
        onClick={buscarLivros}
        disabled={loading}
      >
        {loading ? 'Buscando...' : 'Buscar Livros'}
      </button>

      <div className="mensagens">
        {loading && <p className="carregando">Carregando livros...</p>}
        {error && <p className="erro">{error}</p>}
        {searched && !loading && !error && books.length === 0 && (
          <p>Nenhum livro encontrado.</p>
        )}
      </div>

      <main className="conteudo">
        <section className="area-lista">
          <BookList
            books={books}
            selectedBook={selectedBook}
            onSelectBook={setSelectedBook}
          />
        </section>
        <section className="area-detalhes">
          <BookDetails book={selectedBook} />
        </section>
      </main>
    </div>
  );
}