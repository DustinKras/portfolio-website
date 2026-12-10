function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Portfolio Website</h3>

        <p>
          Personal portfolio website built using React, TypeScript, and Vite.
          Designed to showcase technical skills, projects, and professional
          experience.
        </p>

        <p>
          <strong>Technologies:</strong> React, TypeScript, Vite, CSS
        </p>

        <a
          href="https://github.com/DustinKras/portfolio-website"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>

      <div className="project-card">
        <h3>Secure Password Generator</h3>

        <p>
          Python application that generates secure passwords with customizable
          password length, character selection, and password strength analysis.
          Features input validation and configurable complexity options.
        </p>

        <p>
          <strong>Technologies:</strong> Python
        </p>

        <a
          href="https://github.com/DustinKras/python-password-generator"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>

      <div className="project-card">
        <h3>Network Port Scanner</h3>

        <p>
          Developed a Python-based network port scanner that scans user-defined
          port ranges, identifies common services, generates reports, and
          demonstrates socket programming and networking concepts.
        </p>

        <p>
          <strong>Technologies:</strong> Python, Socket Programming,
          Networking, Cybersecurity
        </p>

        <a
          href="https://github.com/DustinKras/port-scanner"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>

      <div className="project-card">
        <h3>Security+ Quiz App</h3>

        <p>
          Interactive Security+ study application featuring score tracking,
          answer feedback, progress indicators, high-score storage,
          cybersecurity-focused questions, and responsive design.
        </p>

        <p>
          <strong>Technologies:</strong> React, TypeScript, CSS, Local Storage
        </p>

        <a
          href="https://github.com/DustinKras/security-plus-quiz-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>

      <div className="project-card">
        <h3>Java Inventory Management System</h3>

        <p>
          Object-oriented inventory management application built in Java.
          Supports adding, searching, viewing, and removing inventory items
          while utilizing custom Product classes, collections, file persistence,
          and data storage.
        </p>

        <p>
          <strong>Technologies:</strong> Java, OOP, Collections,
          File Handling, Data Persistence
        </p>

        <a
          href="https://github.com/DustinKras/java-inventory-manager"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>
    </section>
  );
}

export default Projects;
