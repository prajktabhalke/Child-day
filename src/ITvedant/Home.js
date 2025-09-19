import React from "react";
import "./Home.css";

function Home() {
  const handleExplore = () => {
    // Steve Hayes official gallery website
    window.open("https://www.steves-gallery.com/", "_blank");
  };

  return (
    <section id="home" className="home">
      <div className="overlay">
        <h1>Welcome to Abstract Art Gallery</h1>
        <p>Discover colors, creativity, and imagination</p>
        <button className="explore-btn" onClick={handleExplore}>
          Explore Gallery
        </button>
      </div>
    </section>
  );
}

export default Home;
