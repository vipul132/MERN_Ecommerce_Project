import React, { useEffect, useState } from 'react';
import '../componentStyles/ImageSlider.css';

const images = [
  '/images/ImageSlider1.jpg',
  '/images/ImageSlider2.jpg',
  '/images/ImageSlider3.jpg',
  '/images/ImageSlider4.jpg',
  '/images/ImageSlider5.jpg',
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) =>
        (previousIndex + 1) % images.length
      );
    }, 5000);
    return () => clearInterval(interval); 
  }, []);

  return (
    <div className='image-slider-container'>
      <div
        className='slider-images'
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {images.map((image, index) => (
          <div className='slider-item' key={index}>
            <img src={image} alt={`Slider ${index + 1}`} />
          </div>
        ))}
      </div>
      <div className='slider-dots'>
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${currentIndex === index ? 'active' : ''}`}
            onClick={()=>setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
