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
          length, character selection, and password strength evaluation.
          Includes input validation and multiple password complexity options.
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
          Developed a Python-based network port scanner capable of scanning
          custom port ranges, identifying common services, and generating scan
          reports for discovered open ports using socket programming.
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
          answer feedback, progress indicators, high-score storage, quiz
          progression, and cybersecurity-focused practice questions.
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
          Supports adding, searching, viewing, and removing products while
          utilizing custom Product classes, ArrayLists, constructors,
          encapsulation, and object-oriented programming principles.
        </p>

        <p>
          <strong>Technologies:</strong> Java, OOP, ArrayLists, Collections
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
