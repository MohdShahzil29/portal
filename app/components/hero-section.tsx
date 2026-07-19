import { HeroCopy } from "./hero-copy";
import { PortalPreview } from "./portal-preview";

export function HeroSection() {
  return (
    <section className="hero-wrap">
      <div className="hero-content">
        <HeroCopy />
        <PortalPreview />
      </div>
      <div className="hero-foot" id="experience">
        <span>01</span><div className="foot-line" /><p>Scroll to discover your<br />Stella experience</p>
        <div className="campus-status"><i /> Campus systems operational</div>
      </div>
    </section>
  );
}
