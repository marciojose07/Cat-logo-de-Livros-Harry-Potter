
import BookItem from '../BookItem/BookItem';
import './BookList.css';

export default function BookList({ books, selectedBook, onSelectBook }) {
  if (books.length === 0) return null;

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.number}
          book={book}
          selected={selectedBook?.number === book.number}
          onSelectBook={onSelectBook}
        />
      ))}
    </ul>
  );
}