import { useEffect, useRef, useState } from 'react';
import churchQr from './assets/church-qr.png';

// 21 January 2027, 11:30 AM IST
const WEDDING_DATE = new Date('2027-01-21T11:30:00+05:30');
const SONG_SRC = '/a-thousand-years.mp3';
const CHURCH_MAP = 'https://maps.app.goo.gl/vx1YHNwz8S3NsR1f7';
const CHURCH_ADDRESS = "St. Mary's Forane Church, Tripunithura, Ernakulam, Kerala";
const mapSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const EVENTS = [
  {
    tag: 'The Engagement',
    title: 'Betrothal',
    date: 'Saturday, 16th January 2027',
    time: '12:00 PM',
    venue: 'St. George Orthodox Church Auditorium',
    place: 'Konni, Pathanamthitta',
    note: 'We warmly invite you to share this joyful beginning with us.',
    map: mapSearch('St. George Orthodox Church Konni'),
  },
  {
    tag: 'The Wedding',
    title: 'Holy Matrimony',
    date: 'Thursday, 21st January 2027',
    time: '11:30 AM',
    venue: "St. Mary's Forane Church",
    place: 'Tripunithura, Ernakulam',
    note: 'In the presence of God, we begin our journey together.',
    map: CHURCH_MAP,
    featured: true,
  },
  {
    tag: 'Celebrate With Us',
    title: 'The Reception',
    date: 'Thursday, 21st January 2027',
    time: 'Following the ceremony',
    venue: 'Jesus Generation Auditorium',
    place: 'Tripunithura, Ernakulam',
    note: 'Join us for an afternoon of love, laughter and celebration.',
    map: mapSearch('Jesus Generation Auditorium Tripunithura'),
  },
];

function getTimeLeft() {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);
  return timeLeft;
}

// Fades sections in as they scroll into view.
function useReveal(active) {
  useEffect(() => {
    if (!active) return undefined;
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [active]);
}

const Icon = {
  calendar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </svg>
  ),
  cross: (
    <svg viewBox="0 0 40 56" aria-hidden="true">
      <path d="M20 2v52M6 16h28" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
};

function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <i />
      <span />
    </div>
  );
}

function Flourish({ light = false }) {
  return (
    <svg className={`flourish${light ? ' light' : ''}`} viewBox="0 0 160 24" aria-hidden="true">
      <path d="M2 12h50M108 12h50" />
      <path d="M52 12c8-10 20-10 28 0c8 10 20 10 28 0M52 12c8 10 20 10 28 0c8-10 20-10 28 0" />
      <circle cx="80" cy="12" r="3" />
    </svg>
  );
}

function SectionHead({ kicker, title, light = false }) {
  return (
    <header className={`section-head reveal${light ? ' light' : ''}`}>
      <Flourish light={light} />
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      <Divider />
    </header>
  );
}

function Countdown() {
  const { done, days, hours, minutes, seconds } = useCountdown();
  if (done) return <p className="countdown-done">Happily married! ♡</p>;
  const units = [
    ['Days', days],
    ['Hours', hours],
    ['Minutes', minutes],
    ['Seconds', seconds],
  ];
  return (
    <div className="countdown" role="timer" aria-live="off">
      {units.map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-value">{String(value).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function MusicToggle({ playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-toggle${playing ? ' playing' : ''}`}
      onClick={onToggle}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title="A Thousand Years"
    >
      <span className="eq" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="music-text">{playing ? 'Pause' : 'Play'}</span>
    </button>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const audioRef = useRef(null);

  useReveal(opened);

  const playMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  // Browsers block autoplay with sound, so start the song on the first user interaction.
  useEffect(() => {
    playMusic();
    const startOnInteraction = () => {
      if (audioRef.current?.paused) playMusic();
      window.removeEventListener('pointerdown', startOnInteraction);
      window.removeEventListener('keydown', startOnInteraction);
    };
    window.addEventListener('pointerdown', startOnInteraction);
    window.addEventListener('keydown', startOnInteraction);
    return () => {
      window.removeEventListener('pointerdown', startOnInteraction);
      window.removeEventListener('keydown', startOnInteraction);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
  }, [opened]);

  const toggleMusic = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const openInvitation = () => {
    setOpened(true);
    playMusic();
    window.scrollTo({ top: 0 });
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy the address:', CHURCH_ADDRESS);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={SONG_SRC} loop preload="auto" />

      {/* ---------- Opening gate ---------- */}
      <div className={`gate${opened ? ' gone' : ''}`} aria-hidden={opened}>
        <div className="gate-inner">
          <span className="gate-cross">{Icon.cross}</span>
          <p className="kicker light">A Blessing • A Promise • A Lifetime</p>
          <h1 className="script gate-names">
            Riya <span className="amp">&amp;</span> Joseph
          </h1>
          <p className="gate-date">21 · 01 · 2027</p>
          <button type="button" className="btn btn-gold" onClick={openInvitation} tabIndex={opened ? -1 : 0}>
            Open Invitation
          </button>
          <p className="gate-hint">♪ Best experienced with sound on</p>
        </div>
      </div>

      <main className="site">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-content">
            <span className="hero-cross">{Icon.cross}</span>
            <p className="quote">
              “Therefore what God has joined together,
              <br />
              let no one separate.”
              <span className="quote-ref">Matthew 19:6</span>
            </p>
            <h1 className="script names">
              Riya
              <span className="amp">&amp;</span>
              Joseph
            </h1>
            <div className="date-card">
              <p className="date-main">Thursday, 21st January 2027</p>
              <p className="date-sub">Holy Matrimony · 11:30 AM</p>
              <p className="date-venue">St. Mary&apos;s Forane Church · Tripunithura</p>
            </div>
            <p className="hero-blurb">
              Together with our families, we seek your presence and blessings as we unite in marriage
            </p>
            <a className="scroll-cue" href="#countdown">
              <span>Scroll to explore</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
          </div>
        </section>

        {/* ---------- Countdown ---------- */}
        <section className="band dark" id="countdown">
          <SectionHead kicker="Counting Down" title="Until We Say “I Do”" light />
          <p className="band-sub reveal">Thursday, 21st January 2027 • 11:30 AM</p>
          <div className="reveal">
            <Countdown />
          </div>
        </section>

        {/* ---------- Invitation & families ---------- */}
        <section className="band">
          <SectionHead kicker="With Joyful Hearts" title="You Are Cordially Invited" />
          <p className="lead reveal">
            With the blessings of God Almighty and our beloved families, we joyfully invite you and your
            loved ones to grace the occasion and celebrate our <em>Holy Matrimony</em>.
          </p>

          <div className="couple">
            <article className="person-card reveal">
              <p className="kicker">The Bride</p>
              <h3>Riya</h3>
              <hr />
              <p className="kicker small">Daughter of</p>
              <p className="parents">
                Mr. Titus P. Koshy
                <br />
                &amp; Mrs. Reny Titus
              </p>
              <div className="residence">
                <p className="kicker small">Family Residence</p>
                <p className="res-name">Puthuparampil House</p>
                <p className="res-place">Konni, Pathanamthitta</p>
              </div>
            </article>

            <span className="script couple-amp reveal" aria-hidden="true">
              &amp;
            </span>

            <article className="person-card reveal">
              <p className="kicker">The Groom</p>
              <h3>Joseph</h3>
              <hr />
              <p className="kicker small">Son of</p>
              <p className="parents">
                Mr. Johny Antony
                <br />
                &amp; Mrs. Philomina Johny
              </p>
              <div className="residence">
                <p className="kicker small">Family Residence</p>
                <p className="res-name">Kaliyath House</p>
                <p className="res-place">Tripunithura, Ernakulam</p>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- Programme ---------- */}
        <section className="band tinted">
          <SectionHead kicker="Programme" title="Celebrations" />
          <div className="events">
            {EVENTS.map((ev) => (
              <article className={`event-card reveal${ev.featured ? ' featured' : ''}`} key={ev.tag}>
                {ev.featured && <span className="ribbon">The Big Day</span>}
                <p className="kicker">{ev.tag}</p>
                <h3>{ev.title}</h3>
                <ul className="event-info">
                  <li>
                    {Icon.calendar}
                    <span>{ev.date}</span>
                  </li>
                  <li>
                    {Icon.clock}
                    <span>{ev.time}</span>
                  </li>
                  <li>
                    {Icon.pin}
                    <span>
                      {ev.venue}
                      <small>{ev.place}</small>
                    </span>
                  </li>
                </ul>
                <p className="event-note">{ev.note}</p>
                <a className="btn btn-outline" href={ev.map} target="_blank" rel="noreferrer">
                  {Icon.pin} Directions
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Venue ---------- */}
        <section className="band">
          <SectionHead kicker="Find Your Way" title="Church Location" />
          <div className="venue-card reveal">
            <div className="venue-qr">
              <img src={churchQr} alt="QR code for the church location" width="180" height="180" />
              <p>Scan to open in Google Maps</p>
            </div>
            <div className="venue-details">
              <p className="kicker">✦ Wedding Venue ✦</p>
              <h3>St. Mary&apos;s Forane Church</h3>
              <p className="venue-place">Tripunithura, Ernakulam, Kerala</p>
              <div className="venue-actions">
                <a className="btn btn-dark" href={CHURCH_MAP} target="_blank" rel="noreferrer">
                  {Icon.pin} Get Directions
                </a>
                <button type="button" className="btn btn-outline" onClick={copyAddress}>
                  {Icon.copy} {copied ? 'Copied!' : 'Copy Address'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="band dark closing">
          <Flourish light />
          <h2 className="reveal">Thank You</h2>
          <p className="band-sub reveal">Your presence and prayers will make our day complete</p>
        </section>

        <footer className="footer">
          <span className="kicker light">With Love, Remya</span>
        </footer>
      </main>

      {opened && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </>
  );
}
