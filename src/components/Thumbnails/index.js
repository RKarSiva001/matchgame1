import React from 'react'
import './index.css'

const Thumbnails = ({ thumbnailsList, onClickThumbnail }) => {
  return (
    <ul className="thumbnails-container">
      {thumbnailsList.map(image => (
        <li key={image.id} className="thumbnail-item">
          <button
            type="button"
            className="thumbnail-button"
            onClick={() => onClickThumbnail(image.id)}
          >
            <img
              src={image.thumbnailUrl}
              alt="thumbnail"
              className="thumbnail-image"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Thumbnails
