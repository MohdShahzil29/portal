export function Footer() {
  return (
    <footer className="site-footer compact-footer">
      <div className="compact-footer-main">
        <div className="compact-footer-brand">
          <a className="brand footer-logo" href="#" aria-label="Stella College home">
            <span className="brand-mark"><span>S</span></span>
            <span className="brand-copy"><strong>Stella<span>College</span></strong><small>STUDENT PORTAL</small></span>
          </a>
        </div>

        <nav className="compact-footer-links" aria-label="Footer navigation">
          <a href="#resources">Academics</a>
          <a href="#support">Campus life</a>
          <a href="#">Help centre</a>
          <a href="#">Privacy</a>
        </nav>
      </div>

      <div className="compact-footer-bottom">
        <span>© 2026 StellaCollege</span>
        <div className="footer-status"><i /> Systems operational</div>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  );
}
