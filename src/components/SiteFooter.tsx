import { SOCIALS } from "@/content/social";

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
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} ${s.handle} (opens in a new tab)`}>
                {s.name}
              </a>
            ))}
          </nav>
        </div>
        <p className="footer-fine">ONLYROUGH presents HOUNDZWORLD. Staging build, placeholder content.</p>
      </div>
    </footer>
  );
}
