import React from 'react';
import { Link } from '../router.jsx';

export default function Resume() {
  return (
    <div className="page page-resume">
      <div className="resume-header">
        <h1>📄 Lucy Huang</h1>
        <p className="contact-line">
          📍 Auckland, New Zealand &nbsp;|&nbsp; 📧{' '}
          <a href="mailto:lulucy99@foxmail.com">lulucy99@foxmail.com</a> &nbsp;|&nbsp; 📞{' '}
          <a href="tel:+640274668139">027 466 8139</a>
        </p>
        <a className="btn btn-primary" href="/resume-lucy-huang.pdf" download>
          ⬇ Download PDF
        </a>
      </div>

      <section className="card resume-section accent-border-blue">
        <h2 className="card-title accent-blue">Career Objective</h2>
        <p>
          Electronics engineering graduate (NZ Diploma in Engineering, Level 6) seeking an entry-level role in
          electronics, embedded systems or hardware testing. Hands-on experience taking a project from schematic
          and custom PCB to a working product demonstrated live. A strong communicator and team player, shaped by
          years in fast-paced, customer-facing and team-based roles.
        </p>
      </section>

      <section className="card resume-section accent-border-green">
        <h2 className="card-title accent-green">Education</h2>
        <p className="entry-title">New Zealand Diploma in Engineering (Electronic Engineering), Level 6</p>
        <p className="entry-meta">New Zealand Skills and Education Group (NZSE), Auckland | Feb 2025 – Nov 2026</p>
        <ul>
          <li>
            Final project: HomeGuard home security and fire safety system, demonstrated live to the assessment
            panel (see <Link to="/projects">Projects</Link>).
          </li>
          <li>
            Courses include Microcontrollers, Electronic Manufacturing, Engineering Management, Electronic
            Fundamentals, Electronic Principles, Mathematics, Engineering Drawing and Python Programming.
          </li>
          <li>Maintained marks above 80% across both years; ranked among the top students in the class.</li>
        </ul>
      </section>

      <section className="card resume-section accent-border-purple">
        <h2 className="card-title accent-purple">Projects</h2>

        <p className="entry-title">HomeGuard: Home Security &amp; Fire Safety System | Final Project, 2026</p>
        <ul>
          <li>Designed a custom PCB in Altium Designer, had it manufactured by JLCPCB, then soldered, assembled and tested it.</li>
          <li>Integrated motion, gas, flame and temperature sensors with camera snapshots, Telegram phone alerts and a Flask web dashboard.</li>
          <li>Designed the 3D-printed enclosure and demonstrated the working system live to the assessment panel.</li>
        </ul>

        <p className="entry-title">PCB Design and Soldering Practice | Course Labs</p>
        <ul>
          <li>Altium PCB layouts for USB-to-UART and USB-to-RS-232 adapters; hand-soldered fine-pitch QFP and SOIC SMD parts.</li>
        </ul>
      </section>

      <section className="card resume-section accent-border-yellow">
        <h2 className="card-title accent-yellow">Professional Experience</h2>

        <p className="entry-title">Waitress | SZIMPLA, New Zealand | 2023 – Present</p>
        <ul>
          <li>Thrive in a busy, fast-paced restaurant setting, prioritizing tasks and maintaining accuracy under pressure.</li>
          <li>Successfully immersed in New Zealand culture while interacting with a diverse clientele, honing the ability to connect with people from all walks of life.</li>
          <li>Proactively facilitate communication and foster team cohesion during demanding shifts to ensure seamless service.</li>
        </ul>

        <p className="entry-title">Merchandiser | Genco Import &amp; Export Ltd, Shenzhen | 2019 – 2023</p>
        <ul>
          <li>Managed end-to-end procurement processes, including product sourcing, contract negotiation, and order follow-up.</li>
          <li>Built and maintained strong professional relationships with diverse suppliers, ensuring timely order fulfillment and quality.</li>
          <li>Fostered a positive team environment by organizing group hiking and workout sessions.</li>
        </ul>

        <p className="entry-title">Personal Trainer (Part-Time) | Fitness Studio, Shenzhen | 2022 – 2023</p>
        <ul>
          <li>Conducted personalized fitness training in a supportive environment, fostering a motivating atmosphere.</li>
        </ul>
      </section>

      <section className="card resume-section accent-border-rose">
        <h2 className="card-title accent-rose">Skills</h2>
        <dl className="skills-list">
          <dt>Hardware</dt>
          <dd>PCB design (Altium Designer), schematic capture, through-hole and SMD soldering, circuit analysis, analog and digital electronics</dd>
          <dt>Embedded &amp; Programming</dt>
          <dd>ESP32 and Arduino (C/C++), PlatformIO, Python (Flask), sensor interfacing</dd>
          <dt>Lab Tools</dt>
          <dd>Multimeter, oscilloscope, bench power supply, LTspice simulation, 3D printing</dd>
          <dt>Software</dt>
          <dd>Altium Designer, LTspice, VS Code, Excel, engineering drawing tools</dd>
          <dt>Languages</dt>
          <dd>English, Mandarin Chinese</dd>
          <dt>Soft Skills</dt>
          <dd>Team leadership, culture building, interpersonal communication, adaptability</dd>
        </dl>
      </section>
    </div>
  );
}
