import React from 'react';
import BookCard from './BookCard';
import './BookList.css';

function BookList({ books, onRemove }) {
  if (books.length === 0) {
    return (
      <div className="book-list empty">
        <p className="empty-message">No books found. Try adjusting your search or add a new book!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      {books.map(book => (
        <BookCard 
          key={book.id} 
          book={book} 
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

export default BookList;
