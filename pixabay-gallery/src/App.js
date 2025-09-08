/**
 * Main Application Component
 * 
 * This component renders the image gallery, navigation, sorting, and modals.
 * It connects to the Redux store to fetch and display images from the backend API.
 * 
 * Features:
 * - Fetches images by category, page, and sort order.
 * - Allows navigation between pages.
 * - Enables category selection via modal.
 * - Supports sorting by ID or date.
 * - Displays image details in a modal.
 * 
 * State:
 * - selectedImage: The image selected for details modal.
 * - isCategoryModalOpen: Controls category selection modal visibility.
 * 
 * Redux State:
 * - data, category, page, loading, error, total, perPage, sort (from images slice)
 */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import {
  fetchImages,
  nextPage,
  prevPage,
  setCategory,
  setSort,
} from './slices/imagesSlice';
import Modal from 'react-modal';

Modal.setAppElement('#root');

function App() {
  const dispatch = useDispatch();
  const { data, category, page, loading, error, total, perPage, sort } = useSelector((state) => state.images);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchImages({ category, page, sort }));
  }, [dispatch, category, page, sort]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const categories = ['sport', 'animals', 'work', 'nature', 'cars'];

  const isFirstPage = page === 1;
  const isLastPage = page * perPage >= total; 

  return (
 <div className="app-container">
<div className="nav-buttons">
          <button
          onClick={() => dispatch(prevPage())}
          disabled={isFirstPage}
          className={`nav-btn ${isFirstPage ? 'disabled' : ''}`}
          onMouseOver={(e) => { if (!isFirstPage) e.currentTarget.style.backgroundColor = '#45a049'; }}
          onMouseOut={(e) => { if (!isFirstPage) e.currentTarget.style.backgroundColor = '#4CAF50'; }}
        >
          Prev
        </button>

        <button
          onClick={() => setIsCategoryModalOpen(true)}
           className="category-btn"
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#2196F3'}
        >
          Choose category
        </button>

        <button
          onClick={() => dispatch(nextPage())}
          disabled={isLastPage}
          className={`nav-btn ${isLastPage ? 'disabled' : ''}`}
          onMouseOver={(e) => { if (!isLastPage) e.currentTarget.style.backgroundColor = '#45a049'; }}
          onMouseOut={(e) => { if (!isLastPage) e.currentTarget.style.backgroundColor = '#4CAF50'; }}
        >
          Next
        </button>
      </div>

<div className="sort-container">
         <label className="sort-label">Sort By:</label>
        <select
          value={sort}
          onChange={(e) => dispatch(setSort(e.target.value))}
className="sort-select"        >
          <option style={{backgroundColor: '#4CAF50',color: 'white'}} value="id"> ID</option>
          <option style={{backgroundColor: '#4CAF50',color: 'white'}} value="date"> Date (latest)</option>
        </select>
      </div>

       <div className="image-grid">
        {data.map((img) => (
          <div
  key={img.id}
  className="image-container"
>
  <img
    src={img.webformatURL}
    alt={img.tags}
    className="hoverable-image"
    onClick={() => setSelectedImage(img)}
  />
</div>
        ))}
      </div>

      <Modal
        isOpen={isCategoryModalOpen}
        onRequestClose={() => setIsCategoryModalOpen(false)}
        contentLabel="Choose category"
        className="modal-content"
      >
        <h2 className="modal-title">Choose category</h2>
        {categories.map((cat) => (
          <button
            key={cat}
             className="modal-btn"
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#9ccc9dff'}
            onClick={() => {
              dispatch(setCategory(cat));
              setIsCategoryModalOpen(false);
            }}
          >
            {cat}
          </button>
        ))}
        <button
          onClick={() => setIsCategoryModalOpen(false)}
          className="modal-close-btn"
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#da190b'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c95b53ff'}
        >
          close
        </button>
      </Modal>

      <Modal
        isOpen={!!selectedImage}
        onRequestClose={() => setSelectedImage(null)}
        contentLabel="Image details"
        className="modal-content"
      >
        {selectedImage && (
<div className="modal-details">
              <h2 style={{ marginBottom: '20px' }}>Image details</h2>
            <img
              src={selectedImage.largeImageURL}
              alt={selectedImage.tags}
              className="modal-image"
            />
            <p><strong>Tags:</strong> {selectedImage.tags}</p>
            <p><strong>Views:</strong> {selectedImage.views}</p>
            <p><strong>Downloads:</strong> {selectedImage.downloads}</p>
            <p><strong>Collections:</strong> {selectedImage.collections}</p>
            <button
              onClick={() => setSelectedImage(null)}
               className="modal-close-btn"
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#da190b'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#c95b53ff'}
            >
              close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default App;