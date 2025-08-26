import React, { useRef, useState } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const [image, setImage] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);
  const inputRef = useRef();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleImageClick = () => {
    setFullscreen(true);
  };

  const handleCloseFullscreen = () => {
    setFullscreen(false);
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        style={{ display: "none" }}
        onChange={handleImageUpload}
      />
      <button onClick={() => inputRef.current.click()}>Upload Image</button>
      {image && (
        <img
          src={image}
          alt="Uploaded"
          style={{ width: 200, cursor: "pointer", marginTop: 20 }}
          onClick={handleImageClick}
        />
      )}
      {fullscreen && (
        <div
          onClick={handleCloseFullscreen}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <img
            src={image}
            alt="Full Screen"
            style={{ maxWidth: "90vw", maxHeight: "90vh" }}
          />
        </div>
      )}
    </div>
  );
}

export default App
