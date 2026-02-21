import React, { useState, useMemo } from 'react';
import AddBookForm from './AddBookForm';
import SearchBar from './SearchBar';
import BookList from './BookList';
import './LibraryManager.css';

function LibraryManager() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      year: 1960,
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=200'
    },
    {
      id: 2,
      title: '1984',
      author: 'George Orwell',
      year: 1949,
      price: 13.99,
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=200'
    },
    {
      id: 3,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      year: 1925,
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=200'
    },
    {
      id: 4,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      year: 1813,
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=200'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Filter books based on search term
  const filteredBooks = useMemo(() => {
    return books.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [books, searchTerm]);

  // Add new book
  const handleAddBook = (newBook) => {
    const bookWithId = {
      ...newBook,
      id: Math.max(...books.map(b => b.id), 0) + 1
    };
    setBooks([...books, bookWithId]);
  };

  // Remove book
  const handleRemoveBook = (bookId) => {
    setBooks(books.filter(book => book.id !== bookId));
  };

  return (
    <div className="library-manager">
      <header className="library-header">
        <h1>📚 Library Management System</h1>
        <p className="library-subtitle">Total Books: {books.length}</p>
      </header>

      <div className="library-container">
        <aside className="library-sidebar">
          <AddBookForm onAddBook={handleAddBook} />
        </aside>

        <main className="library-main">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          
          {searchTerm && (
            <div className="search-results">
              Found {filteredBooks.length} book(s) matching "{searchTerm}"
            </div>
          )}
          
          <BookList 
            books={filteredBooks}
            onRemove={handleRemoveBook}
          />
        </main>
      </div>
    </div>
  );
}

export default LibraryManager;
