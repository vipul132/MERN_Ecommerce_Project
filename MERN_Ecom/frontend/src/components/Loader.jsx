import React from 'react';
import '../componentStyles/Loader.css';

function Loader() {
  return (
    <div className="loader-container" style={{ minHeight: '50vh' }}>
      <div className="loader"></div>
    </div>
  );
}

export default Loader;