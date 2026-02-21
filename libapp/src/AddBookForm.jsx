import React, { useState } from 'react';
import './AddBookForm.css';

function AddBookForm({ onAddBook }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    price: '',
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=200'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: name === 'year' || name === 'price' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.author.trim() || !formData.price) {
      alert('Please fill in all fields');
      return;
    }

    onAddBook(formData);
    
    setFormData({
      title: '',
      author: '',
      year: new Date().getFullYear(),
      price: '',
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=200'
    });
  };

  return (
    <form className="add-book-form" onSubmit={handleSubmit}>
      <h2>Add New Book</h2>
      
      <div className="form-group">
        <label htmlFor="title">Book Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter book title"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="author">Author *</label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Enter author name"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="year">Year Published</label>
          <input
            type="number"
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            min="1900"
            max={new Date().getFullYear()}
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="image">Image URL</label>
        <input
          type="url"
          id="image"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://example.com/book-image.jpg"
        />
      </div>

      <button type="submit" className="submit-btn">+ Add Book</button>
    </form>
  );
}

export default AddBookForm;
