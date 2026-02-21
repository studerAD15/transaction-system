import React from 'react';
import './BookCard.css';

function BookCard({ book, onRemove }) {
  return (
    <div className="book-card">
      <div className="book-cover">
        <img src={book.image} alt={book.title} />
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-year">Published: {book.year}</p>
        <p className="book-price">${book.price}</p>
      </div>
      <button 
        className="remove-btn" 
        onClick={() => onRemove(book.id)}
        title="Remove this book"
      >
        ✕ Remove
      </button>
    </div>
  );
}

export default BookCard;
