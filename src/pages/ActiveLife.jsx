import React from 'react';

const photos = [
  { src: '/gym1.jpg', alt: 'Lucy training at the gym' },
  { src: '/gym2.jpg', alt: 'Lucy training at the gym' },
  { src: '/rugby1.jpg', alt: 'Lucy with her touch rugby team' },
];

export default function ActiveLife() {
  return (
    <div className="page page-active-life">
      <h1 className="accent-purple">🏋️‍♀️ My Active Life</h1>
      <p className="page-intro">Work hard, train harder! Here are some moments from the gym and the touch rugby field.</p>

      <article className="card champion-card accent-border-purple">
        <img
          src="/touch-champions.jpg"
          alt="Lucy and her touch rugby team, the Vipers, behind the Turbo Touch Champions banner"
          className="champion-photo"
          loading="lazy"
        />
        <div className="champion-text">
          <h2 className="card-title accent-purple">🏆 Turbo Touch Champions</h2>
          <p>
            In my first season of touch rugby, my team, the Vipers, won the Turbo Touch competition in Auckland.
          </p>
          <p>
            Touch is all about communication, trust and covering for each other on every play. Winning together
            with a team from many different backgrounds is one of the things I'm proudest of this year, and it's
            the same energy I bring to every team I work with.
          </p>
        </div>
      </article>

      <div className="photo-grid">
        {photos.map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} className="life-photo" loading="lazy" />
        ))}
      </div>
    </div>
  );
}
