import "./Projects.css";
import p1 from "../../assets/images/project1.png";
import p2 from "../../assets/images/project2.png";
import p3 from "../../assets/images/project3.png";


const Projects = () => {
  return (
    <section className="projects">
      <h2 className="projects__title">My Projects</h2>
      <p className="projects__subtitle">
        Lorem ipsum dolor sit amet consectetur. Mollis erat duis aliquam mauris
        est risus lectus. Phasellus consequat urna tellus
      </p>

      <div className="projects__filters">
        <button className="active">All</button>
        <button>UI/UX</button>
        <button className="highlight">Web Design</button>
        <button>App Design</button>
        <button>Graphic Design</button>
      </div>

      <div className="projects__grid">
        <div className="project__card">
          <img src={p1} alt="Project 1" />
        </div>

        <div className="project__card">
          <img src={p2} alt="Project 2" />
        </div>

        <div className="project__card">
          <img src={p3} alt="Project 3" />
        </div>

      </div>
    </section>
  );
};

export default Projects;
