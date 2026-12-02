import './BookDetails.css';

export default function BookDetails({ book }) {
  if (!book) {
    return (
      <p className="orientacao">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  const year = new Date(book.releaseDate).getFullYear();

  return (
    <article className="book-card">
      {book.cover ? (
        <img src={book.cover} alt={`Capa do livro ${book.title}`} />
      ) : (
        <div className="sem-capa">Capa indisponível</div>
      )}
      <div className="book-info">
        <h2>{book.title}</h2>
        <p>
          <strong>Ano de publicação:</strong>{' '}
          {Number.isNaN(year) ? 'Não informado' : year}
        </p>
        <p>{book.description || 'Descrição não disponível.'}</p>
        <p>
          <strong>Número de páginas:</strong> {book.pages ?? 'Não informado'}
        </p>
      </div>
    </article>
  );
}