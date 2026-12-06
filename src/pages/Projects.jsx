import React from 'react';

const featured = {
  title: 'HomeGuard — Home Security & Fire Safety System',
  tag: 'Final Project · Completed',
  intro:
    'My final-year capstone project for the NZ Diploma in Engineering (Electronic Engineering). I took it from idea to a working product: system design, a custom printed circuit board, firmware, enclosure and a live web dashboard, finishing with a live demo at my final presentation in November 2026.',
  highlights: [
    'Designed a custom printed circuit board (PCB) in Altium, had it manufactured by JLCPCB, then soldered, assembled and tested the board myself.',
    'ESP32 microcontroller reads a PIR (passive infrared) motion sensor, an MQ-2 gas/smoke sensor, an infrared flame sensor and a DHT22 temperature and humidity sensor.',
    'Front panel with a 16×2 LCD status display and ARM / MUTE / SOS buttons; transistor-driven buzzer alarm and a relay-controlled fan.',
    'Designed my own 3D-printed enclosure, with cut-outs for the display, buttons and every sensor.',
    'ESP32-CAM camera module takes snapshots when an alarm triggers; alerts go to my phone through Telegram, and a Python Flask dashboard shows live readings and the photo history.',
  ],
  skills: ['ESP32', 'Altium PCB Design', 'C/C++', 'Python & Flask', 'Sensors', 'Soldering', '3D Printing', 'Testing & Debugging'],
  video: { src: '/homeguard-demo.mp4', poster: '/homeguard-demo-poster.jpg' },
  photos: [
    { src: '/homeguard-front.jpg', alt: 'Finished HomeGuard unit in its orange enclosure, LCD showing Standby and 25.2°C, with the dashboard on a laptop behind' },
    { src: '/homeguard-inside.jpg', alt: 'Inside the HomeGuard enclosure: the custom PCB with the ESP32, relay module and sensor wiring' },
  ],
};

const projects = [
  {
    title: 'Simple Amplifier Design',
    tag: 'Course Lab',
    description:
      'Designed and tested a basic amplifier circuit using a breadboard and multimeter; interpreted frequency response and gain characteristics.',
    skills: ['Circuit Design', 'Breadboarding', 'Multimeter'],
  },
];

export default function Projects() {
  return (
    <div className="page page-projects">
      <h1 className="accent-green">💻 My Projects</h1>
      <p className="page-intro">
        Hands-on builds from my electronics diploma, from course labs to my final-year capstone.
      </p>

      <article className="card featured-project accent-border-green">
        <div className="project-card-head">
          <h2 className="card-title accent-green">{featured.title}</h2>
          <span className="pill">{featured.tag}</span>
        </div>
        <p>{featured.intro}</p>

        <div className="featured-media">
          <figure className="media-item media-video">
            <video
              src={featured.video.src}
              poster={featured.video.poster}
              controls
              playsInline
              preload="none"
              className="project-video"
            />
            <figcaption>Live demo: arming, intruder alert, SOS and mute</figcaption>
          </figure>
          {featured.photos.map((photo) => (
            <figure className="media-item" key={photo.src}>
              <a href={photo.src} target="_blank" rel="noreferrer">
                <img src={photo.src} alt={photo.alt} className="project-photo" loading="lazy" />
              </a>
            </figure>
          ))}
        </div>

        <ul className="highlight-list">
          {featured.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="tag-row">
          {featured.skills.map((skill) => (
            <span className="tag" key={skill}>{skill}</span>
          ))}
        </div>
      </article>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="card project-card accent-border-green" key={project.title}>
            <div className="project-card-head">
              <h2 className="card-title accent-green">{project.title}</h2>
              <span className="pill">{project.tag}</span>
            </div>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.skills.map((skill) => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
