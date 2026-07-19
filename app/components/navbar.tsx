import { ArrowUpRight } from "./icons";

export function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <a className="brand" href="#" aria-label="Stella College home">
        <span className="brand-mark">
          <span>S</span>
        </span>
        <span className="brand-copy">
          <strong>
            Stella<span>College</span>
          </strong>
          <small>STUDENT PORTAL</small>
        </span>
      </a>

      {/* <div className="nav-links">
        <a href="#experience">Experience</a>
        <a href="#resources">Resources</a>
        <a href="#support">Student Support</a>
      </div> */}

      <a className="login-button" href="#portal">
        <span>Open Portal</span>
        <ArrowUpRight size={17} />
      </a>
    </nav>
  );
}
