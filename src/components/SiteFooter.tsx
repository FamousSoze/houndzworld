export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <img src="/brand/houndzworld-white.svg" alt="HOUNDZWORLD" width={2400} height={661} />
          <nav aria-label="Footer" className="footer-links">
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Shipping and returns</a>
            <a href="#">Privacy</a>
            <a href="#">Cookies</a>
            <a href="#">Terms</a>
          </nav>
          <nav aria-label="Social" className="footer-links">
            <a href="#">TikTok</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </nav>
        </div>
        <p className="footer-fine">ONLYROUGH presents HOUNDZWORLD. Staging build, placeholder content.</p>
      </div>
    </footer>
  );
}
