import "./Hero.css";
import profile from "../../assets/images/profile.jpg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <p className="intro">
          👋 Hello, I'm
        </p>

        <h1>
          Ayushmaan
          <span> Singh</span>
        </h1>

        <h2>
          Full Stack Developer • MERN Stack Developer • AI Enthusiast
        </h2>

        <p className="hero-description">

        Final-year Computer Science Engineering (AI & ML) student
        passionate about Full Stack Web Development, AI, and
        building scalable web applications. Experienced through
        internships, hackathons, and real-world projects using
        React, Node.js, Express.js and MongoDB.
        </p>

        <div className="hero-buttons">

          <a
            href="/resume.pdf"
            download
            className="primary-btn"
          >

            <FaDownload />

            Resume

          </a>

          <a
            href="#projects"
            className="secondary-btn"
          >

            View Projects

          </a>

        </div>

        <div className="social-icons">

          <a
            href="https://github.com/Immortal0411"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/ayushmaan-singh-sisodhiya-bb6ab228b"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sgh.aayush@gmail.com"
             target="_blank"
             rel="noopener noreferrer"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="profile-circle">

          <img
            src={profile}
            alt="Ayushmaan"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;
