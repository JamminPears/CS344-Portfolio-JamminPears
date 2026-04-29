import "./styles.css";
import GitHubStats from "./GitHubStats";

export default function Descriptor() {
  return (
    <>
      <div id="about-desc" className="descriptor-section about-section">
        <h2>About Me</h2>
        <p>I wish to work in the field of Information Technology, more specificaly in Network Engineering.
        I love to learn, and hope to make a career out of what I love.
        </p>
        <GitHubStats />
      </div>

      <div id="contact" className="descriptor-section contact-section">
        <h2>Contact</h2>
        <div className="contacts">
          <a href="https://www.linkedin.com/in/benjamin-pearsall-078b832b1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:benpearsall413@gmail.com">Email</a>
        </div>
      </div>
    </>
  );
}