import React from 'react';

const featured = {
  title: 'HomeGuard — Home Security & Fire Safety System',
  tag: 'Final Project · Completed',
  intro: [
    'HomeGuard is an all-in-one home safety device. It watches for intruders, gas leaks, smoke and fire, sounds a loud alarm on the spot and sends an alert straight to your phone, so you know something is wrong even when you are away from home. A built-in camera captures what triggered the alarm, and an SOS button sends an emergency alert to your phone with one press.',
    'I built it as my final-year capstone for the NZ Diploma in Engineering (Electronic Engineering), taking it from idea to a working product (system design, custom circuit board, firmware, enclosure and web dashboard) and demonstrated it live at my final presentation in November 2026.',
  ],
  highlights: [
    'Designed a custom printed circuit board (PCB) in Altium, had it manufactured by JLCPCB, then soldered, assembled and tested the board myself.',
    'ESP32 microcontroller reads a PIR (passive infrared) motion sensor, an MQ-2 gas/smoke sensor, an infrared flame sensor and a DHT22 temperature and humidity sensor.',
    'Front panel with a 16×2 LCD status display and ARM / MUTE / SOS buttons; transistor-driven buzzer alarm and a relay-controlled fan.',
    'Designed my own 3D-printed enclosure, with cut-outs for the display, buttons and every sensor.',
    'ESP32-CAM camera module takes snapshots when an alarm triggers; alerts go to my phone through Telegram, and a Python Flask dashboard shows live readings and the photo history.',
  ],
  skills: ['ESP32', 'Altium PCB Design', 'C/C++', 'Python & Flask', 'Sensors', 'Soldering', '3D Printing', 'Testing & Debugging'],
  video: { src: '/homeguard-demo.mp4', poster: '/homeguard-demo-poster.jpg' },
  presentation: { src: '/homeguard-presentation.mp4', poster: '/homeguard-presentation-poster.jpg' },
  photos: [
    { src: '/homeguard-front.jpg', alt: 'Finished HomeGuard unit in its orange enclosure, LCD showing Standby and 25.2°C, with the dashboard on a laptop behind' },
    { src: '/homeguard-inside.jpg', alt: 'Inside the HomeGuard enclosure: the custom PCB with the ESP32, relay module and sensor wiring' },
  ],
};

const projects = [
  {
    title: 'CP2102 USB-to-UART Adapter Board',
    tag: 'PCB Design · DE5414',
    description:
      'A compact USB-to-serial adapter built around the Silicon Labs CP2102 chip, which lets a computer talk to microcontrollers such as an ESP32 or Arduino. I drew the schematic and laid out the board in Altium Designer for my Electronic Manufacturing course.',
    highlights: [
      'Protection diodes on the USB data lines, power rails and TX/RX pins to guard against electrostatic discharge.',
      'Decoupling capacitors placed close to the chip, and a ground pour across the board for a clean, low-noise return path.',
      'Clearly labelled 5-pin header (3V3, GND, TXD, RXD, 5V) so it connects easily to any microcontroller board.',
    ],
    images: [
      { src: '/cp2102-schematic.png', alt: 'Altium schematic of the CP2102 USB-to-UART adapter with USB connector, protection diodes and output header' },
      { src: '/cp2102-pcb.png', alt: 'Altium PCB layout of the CP2102 adapter board with USB connector on the left and 5-pin header on the right' },
    ],
    skills: ['Altium Designer', 'Schematic Capture', 'PCB Layout', 'USB / UART', 'ESD Protection'],
  },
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
        {featured.intro.map((para) => (
          <p key={para}>{para}</p>
        ))}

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

        <figure className="media-item presentation-media">
          <video
            src={featured.presentation.src}
            poster={featured.presentation.poster}
            controls
            playsInline
            preload="none"
            className="project-video"
          />
          <figcaption>Presenting HomeGuard to the assessment panel, 25 November 2026 (first 2 minutes)</figcaption>
        </figure>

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
            {project.highlights && (
              <ul className="highlight-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {project.images && (
              <div className="design-images">
                {project.images.map((img) => (
                  <a href={img.src} target="_blank" rel="noreferrer" key={img.src}>
                    <img src={img.src} alt={img.alt} className="design-image" loading="lazy" />
                  </a>
                ))}
              </div>
            )}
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
