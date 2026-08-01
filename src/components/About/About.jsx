import "./About.css";

function About() {
  return (
    <section className="section" id="about">

      <div className="container">

        <h2>About Me</h2>

        <div className="about-grid">

          <div className="about-text">

            <p>
             I am <span>Ayushmaan Singh</span>, a final-year B.Tech student in
             Computer Science Engineering (AI & ML) at Galgotias College of
             Engineering & Technology.
            </p>

            <p>
            I specialize in Full Stack Web Development using the MERN stack
            and enjoy building scalable, responsive, and user-friendly web
            applications while continuously improving my problem-solving skills.
            </p>

            <p>
            Through internships, hackathons, and personal projects, I have
            gained practical experience in modern web technologies and am
            actively seeking Software Development Engineer opportunities.
            </p>

          </div>

          <div className="about-info">

            <div className="info-card">
              <h3>Education</h3>
              <p>B.Tech CSE (AI & ML)</p>
            </div>

            <div className="info-card">
              <h3>College</h3>
              <p>GCET Greater Noida</p>
            </div>

            <div className="info-card">
              <h3>Experience</h3>
              <p>3 Internships</p>
            </div>

            <div className="info-card">
              <h3>LeetCode</h3>
              <p>200+ Problems</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;