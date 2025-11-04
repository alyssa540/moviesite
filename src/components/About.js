import React from 'react';

const About = () => {
    return (
        <div>
             <main className="about-page">
      <section className="about-header">
        <div className="logo-wrap">
          <img src="https://i.pinimg.com/736x/43/77/3f/43773fc4bd2cf511b2fd3844e6b0cfa2.jpg" alt="Barbie Logo" className="about-logo" />
          <h1>Barbie Movies</h1>
        </div>
        <p className="tagline">A dreamy collection of films, glitz, and good vibes ✨</p>
      </section>

      <section className="about-content">
        <h2>Our Story</h2>
        <p>
          Barbie Movies is a small project created to showcase favorite films with a
          fun and girly UI. Built with React and a lot of pink energy, the app aims
          to be playful, easy to use, and visually charming.
        </p>

        <h3>What we do</h3>
        <ul>
          <li>Display movie cards with posters, descriptions and ratings</li>
          <li>Let users add their favorite films</li>
          <li>Provide a cute UI that’s friendly on desktop & mobile</li>
        </ul>

        <h3>Credits</h3>
        <p>
          This app was created by you (the developer) — feel free to customize,
          remix, and add features. Icons and images should follow their respective
          license terms.
        </p>
      </section>
    </main>
        </div>
    );
}

export default About;
