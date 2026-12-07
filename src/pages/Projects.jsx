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
  firstDesign: {
    title: 'First design: with battery backup',
    note: 'My original board kept the system running during a power cut: LM2596 buck converters, a TP4056 charger for a Li-ion cell and an MT3608 boost converter, with Schottky diodes switching between mains and battery. For the final build I simplified the power stage to a single 5 V adapter.',
    images: [
      { src: '/homeguard-v1-schematic.png', alt: 'Schematic of the first HomeGuard board with battery backup power stage and ESP32' },
      { src: '/homeguard-v1-pcb.png', alt: 'PCB layout of the first HomeGuard board' },
    ],
  },
  photos: [
    { src: '/homeguard-front.jpg', alt: 'Finished HomeGuard unit in its orange enclosure, LCD showing Standby and 25.2°C, with the dashboard on a laptop behind' },
    { src: '/homeguard-inside.jpg', alt: 'Inside the HomeGuard enclosure: the custom PCB with the ESP32, relay module and sensor wiring' },
  ],
};

const projects = [
  {
    title: 'Altium Designer Practice',
    tag: 'Course Labs · DE5414',
    description: 'PCB practice boards from my Electronic Manufacturing course, drawn and laid out in Altium Designer.',
    boards: [
      {
        name: 'CP2102 USB-to-UART Adapter',
        note: 'USB-to-serial adapter with protection diodes and a 5-pin header.',
        images: [
          { src: '/cp2102-schematic.png', alt: 'Schematic of the CP2102 USB-to-UART adapter' },
          { src: '/cp2102-pcb.png', alt: 'PCB layout of the CP2102 USB-to-UART adapter' },
        ],
      },
      {
        name: 'USB-to-RS-232 Console Adapter (RJ45)',
        note: 'CP2102 USB-to-UART chip plus an RS-232 transceiver, with an RJ45 console port.',
        images: [
          { src: '/rs232-schematic.png', alt: 'Schematic of the USB-to-RS-232 console adapter with CP2102, RS-232 transceiver and RJ45 jack' },
          { src: '/rs232-pcb.png', alt: 'PCB layout of the USB-to-RS-232 console adapter' },
        ],
      },
    ],
    skills: ['Altium Designer', 'Schematic Capture', 'PCB Layout'],
  },
  {
    title: 'SMD Soldering Practice',
    tag: 'Hands-on · Soldering',
    description:
      'Hand-soldered surface-mount practice board: ten fine-pitch QFP chips, an NE555 timer and a CD4017 counter in SOIC packages, plus small SMD resistors, capacitors and LEDs.',
    images: [
      { src: '/smd-soldering.jpg', alt: 'Hand-soldered SMD practice board with ten QFP chips, NE555 and CD4017 ICs and a row of LEDs' },
    ],
    skills: ['SMD Soldering', 'Fine-pitch QFP', 'SOIC Packages'],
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
        <div className="board-block">
          <h3 className="board-title">{featured.firstDesign.title}</h3>
          <p className="board-note">{featured.firstDesign.note}</p>
          <div className="design-images">
            {featured.firstDesign.images.map((img) => (
              <a href={img.src} target="_blank" rel="noreferrer" key={img.src}>
                <img src={img.src} alt={img.alt} className="design-image" loading="lazy" />
              </a>
            ))}
          </div>
        </div>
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
            {project.boards &&
              project.boards.map((board) => (
                <div className="board-block" key={board.name}>
                  <h3 className="board-title">{board.name}</h3>
                  <p className="board-note">{board.note}</p>
                  <div className="design-images">
                    {board.images.map((img) => (
                      <a href={img.src} target="_blank" rel="noreferrer" key={img.src}>
                        <img src={img.src} alt={img.alt} className="design-image" loading="lazy" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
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
