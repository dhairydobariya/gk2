import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';

const principles = [
  {
    number: '01',
    title: 'Think in systems.',
    description: 'Look beyond the individual moment. See the connections, the context and the bigger picture.',
    tag: 'PERSPECTIVE',
  },
  {
    number: '02',
    title: 'Make complexity clear.',
    description: 'Good engineering should feel considered. The details matter, and so does the way they come together.',
    tag: 'PRECISION',
  },
  {
    number: '03',
    title: 'Never stand still.',
    description: 'Question the expected. Stay curious. Keep finding better ways to move forward.',
    tag: 'MOMENTUM',
  },
];

function Arrow({ diagonal = false }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="bz-arrow-icon">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  );
}

export default function Home() {
  useSEO({
    title: 'BRENZIL — A Different Current',
    description: 'A new point of view on electrical engineering, industrial thinking and the systems that move the world.',
    canonical: '/',
  });

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-bz-reveal]'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bz-home">
      <section className="bz-hero" aria-labelledby="bz-hero-title">
        <div className="bz-hero-grid" aria-hidden="true" />
        <div className="bz-hero-noise" aria-hidden="true" />
        <div className="bz-hero-inner">
          <div className="bz-hero-meta">
            <span><i /> AN INDEPENDENT POINT OF VIEW</span>
            <span className="bz-hero-meta-right">EST. IN POSSIBILITY / 001</span>
          </div>

          <div className="bz-hero-layout">
            <div className="bz-hero-copy">
              <p className="bz-eyebrow bz-eyebrow-light"><span className="bz-eyebrow-line" /> ENGINEERING / REIMAGINED</p>
              <h1 id="bz-hero-title">MAKE<br />POWER<br /><em>MOVE.</em></h1>
              <div className="bz-hero-description-row">
                <p className="bz-hero-description">A sharper point of view on the systems that keep the world moving.</p>
                <Link to="/about" className="bz-round-link" aria-label="Discover BRENZIL">
                  <Arrow diagonal />
                </Link>
              </div>
            </div>

            <div className="bz-hero-art" aria-hidden="true">
              <div className="bz-art-coordinate bz-art-coordinate-top">21° 10' 58.5" N<br />72° 59' 47.0" E</div>
              <div className="bz-art-ring bz-art-ring-one" />
              <div className="bz-art-ring bz-art-ring-two" />
              <div className="bz-art-cross bz-art-cross-horizontal" />
              <div className="bz-art-cross bz-art-cross-vertical" />
              <div className="bz-art-orbit bz-art-orbit-one" />
              <div className="bz-art-orbit bz-art-orbit-two" />
              <div className="bz-art-core">
                <img src="/brenzil-mark.svg" alt="" className="bz-hero-mark" />
              </div>
              <div className="bz-art-label bz-art-label-left">FORM / FUNCTION</div>
              <div className="bz-art-label bz-art-label-right">ENERGY IN MOTION</div>
              <div className="bz-art-coordinate bz-art-coordinate-bottom">FIG. 001 — THE BRENZIL MARK</div>
              <span className="bz-art-pulse bz-art-pulse-one" />
              <span className="bz-art-pulse bz-art-pulse-two" />
            </div>
          </div>

          <div className="bz-hero-bottom">
            <a href="#bz-introduction" className="bz-scroll-cue"><span className="bz-scroll-line" /> SCROLL TO EXPLORE</a>
            <span className="bz-hero-bottom-center">A DIFFERENT CURRENT.</span>
            <span className="bz-hero-bottom-right">01 / 04</span>
          </div>
        </div>
      </section>

      <div className="bz-marquee" aria-label="A different current, a different perspective, a new way forward">
        <div className="bz-marquee-track" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>A DIFFERENT CURRENT <b>✳</b> A CLEARER PERSPECTIVE <b>✳</b> BUILT TO MOVE FORWARD <b>✳</b></span>
          ))}
        </div>
      </div>

      <section className="bz-introduction bz-section" id="bz-introduction">
        <div className="bz-section-index" data-bz-reveal><span>01</span><span>THE IDEA</span></div>
        <div className="bz-intro-layout">
          <div className="bz-intro-heading" data-bz-reveal>
            <p className="bz-eyebrow"><span className="bz-eyebrow-line" /> THE WORLD DOESN'T STAND STILL.</p>
            <h2>NEITHER<br />SHOULD <em>WE.</em></h2>
          </div>
          <div className="bz-intro-aside" data-bz-reveal>
            <div className="bz-intro-aside-mark"><img src="/brenzil-mark.svg" alt="" /></div>
            <p>Some things are built to follow a pattern. Others are built to question it.</p>
            <p className="bz-body-muted">BRENZIL is a new point of view: considered in its thinking, confident in its direction and always looking beyond the obvious.</p>
            <Link to="/about" className="bz-text-link">GET TO KNOW US <Arrow /></Link>
          </div>
        </div>
        <div className="bz-intro-bottomline"><span>THINK DIFFERENTLY.</span><span>MOVE PURPOSEFULLY.</span><span>STAY CURIOUS.</span></div>
      </section>

      <section className="bz-manifesto">
        <div className="bz-manifesto-shape" aria-hidden="true">
          <div className="bz-manifesto-shape-ring" />
          <img src="/brenzil-mark.svg" alt="" />
        </div>
        <div className="bz-manifesto-content" data-bz-reveal>
          <p className="bz-eyebrow bz-eyebrow-light"><span className="bz-eyebrow-line" /> OUR POINT OF VIEW / 002</p>
          <h2>NOT HERE<br />TO BLEND <em>IN.</em></h2>
          <div className="bz-manifesto-foot">
            <p>We believe progress starts when you stop accepting the default. Ask better questions. Find a more thoughtful way. Make every detail count.</p>
            <span>LESS EXPECTED.<br />MORE INTENTIONAL.</span>
          </div>
        </div>
      </section>

      <section className="bz-principles bz-section">
        <div className="bz-section-index" data-bz-reveal><span>02</span><span>THE WAY WE THINK</span></div>
        <div className="bz-principles-heading" data-bz-reveal>
          <p className="bz-eyebrow"><span className="bz-eyebrow-line" /> A FEW THINGS WE BELIEVE</p>
          <h2>GOOD WORK<br />STARTS <em>WITH INTENT.</em></h2>
        </div>
        <div className="bz-principle-list">
          {principles.map((principle) => (
            <article className="bz-principle" key={principle.number} data-bz-reveal>
              <span className="bz-principle-number">{principle.number}</span>
              <div className="bz-principle-main">
                <span className="bz-principle-tag">{principle.tag}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
              <span className="bz-principle-plus" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="bz-interlude">
        <div className="bz-interlude-top"><span>FORM FOLLOWS THINKING</span><span>003 / MOMENTUM</span></div>
        <div className="bz-interlude-visual" aria-hidden="true">
          <div className="bz-interlude-bar bz-interlude-bar-one" />
          <div className="bz-interlude-bar bz-interlude-bar-two" />
          <div className="bz-interlude-bar bz-interlude-bar-three" />
          <div className="bz-interlude-circle" />
          <span className="bz-interlude-cross">+</span>
        </div>
        <div className="bz-interlude-bottom">
          <p>NO SHORTCUTS.<br />NO STATIC THINKING.</p>
          <p className="bz-interlude-bottom-right">JUST THE CONSTANT<br />PURSUIT OF BETTER.</p>
        </div>
      </section>

      <section className="bz-closing-cta">
        <div className="bz-closing-cta-top"><span>YOUR NEXT MOVE</span><span>LET'S MAKE IT COUNT.</span></div>
        <div className="bz-closing-cta-main" data-bz-reveal>
          <p className="bz-eyebrow bz-eyebrow-light"><span className="bz-eyebrow-line" /> START A CONVERSATION</p>
          <h2>WHAT'S<br /><em>YOUR</em> NEXT<br />MOVE?</h2>
          <Link to="/contact" className="bz-cta-button">LET'S TALK <Arrow diagonal /></Link>
        </div>
        <div className="bz-closing-cta-mark" aria-hidden="true"><img src="/brenzil-mark.svg" alt="" /></div>
      </section>
    </div>
  );
}
