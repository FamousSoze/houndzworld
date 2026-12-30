import Link from "next/link";
import MainMenu from "./MainMenu";
import SimpleViewToggle from "./SimpleViewToggle";
import BasketButton from "./BasketButton";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <div className="brand-lockup">
          <Link href="/" aria-label="HOUNDZWORLD home">
            <img className="wordmark" src="/brand/houndzworld-white.svg" alt="HOUNDZWORLD" width={2400} height={661} />
          </Link>
          <div className="presents">
            <span>PRESENTED BY</span>
            <img src="/brand/onlyrough-white.svg" alt="ONLYROUGH" width={13294} height={5289} />
          </div>
        </div>
        <div className="utility">
          <SimpleViewToggle />
          <BasketButton />
        </div>
      </div>
      <MainMenu />
    </header>
  );
}
