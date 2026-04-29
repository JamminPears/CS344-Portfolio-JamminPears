import ClassesList from "./ClassesList";
import Interests from "./Interests";
import Certifications from "./Certifications";
import Projects from "./Projects";
import "./styles.css";
export default function BodyOfSite() {
  return (
    <div className="body-of-site">
      <ClassesList />
      <Interests />
      <Certifications />
      <Projects />
    </div>
  );
}