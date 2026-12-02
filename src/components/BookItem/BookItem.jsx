
import './BookItem.css';

function getYear(releaseDate) {
  const year = new Date(releaseDate).getFullYear();
  return Number.isNaN(year) ? 'Ano indisponível' : year;
}

export default function BookItem({ book, selected, onSelectBook }) {
  return (
    <li>
      <button
        className={selected ? 'book-item selecionado' : 'book-item'}
        onClick={() => onSelectBook(book)}
      >
        <strong>{book.title}</strong>
        <span>{getYear(book.releaseDate)}</span>
      </button>
    </li>
  );
}
