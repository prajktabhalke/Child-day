import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <h2>About the Gallery</h2>
      <p>Welcome to our Art Gallery! We are passionate about showcasing 
          creativity and imagination through paintings, digital art, and 
          modern designs. Our mission is to provide a platform for artists 
          to connect with art lovers and collectors worldwide.
      </p>
      <img
        src="https://whitehotmagazine.com//UserFiles/image/a/1/42c0cfbeb4002ee8a1bf1688358d0b3c.jpg"
        alt="Steve Hayes"
        className="artist-img"
      />
    </section>
  );
}

export default About;
