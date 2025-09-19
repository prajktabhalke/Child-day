import React from "react";
import "./Gallery.css";

function Gallery() {
  // Direct image URLs
  const images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcKmzydJ27uBPX4-bvLmOqs9acMlvJ9dEnxw&s",
    "https://cdn.shopify.com/s/files/1/0625/3818/6989/files/2_5acf9bab-5dd3-4e04-b42c-d4985ccda17b.jpg?v=1676615530",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvycOpjnspmvrnluTbpQoSz-WmjqclT5Tlfw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4Kacks5BRMJNnSdx3ZrTGr4kUGX7kqktSKg&s",
    "https://www.wendyrobertsfineart.com/wp-content/uploads/SunsetHibiscus-WinePaint-WendyRoberts.jpg",
    "https://media-cdn.tripadvisor.com/media/photo-s/13/e4/97/a0/wego-art-gallery-art.jpg"
  ];

  return (
    <section id="gallery" className="gallery">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        {images.map((img, i) => (
          <div className="gallery-box" key={i}>
            <img src={img} alt={`Art ${i + 1}`} className="gallery-image" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
