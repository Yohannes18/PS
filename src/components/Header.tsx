import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="terminal-prompt">
        root@johnxsec:~$ <span className="text-text-primary">whoami</span>
      </Link>

      <nav className="nav-links">
        <a href="/#engineering">Projects</a>
        <a href="/#research">Write-Ups</a>
        <a href="/#experience">Experience</a>
        <a href="/#contact" className="alert-nav">
          Contact
        </a>
        <a href="/resume.pdf" download className="resume-btn">
          Resume
        </a>
      </nav>
    </header>
  );
}
