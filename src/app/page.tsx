"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ─────────────────────────────────────────────
   DATA  — swap in real names / images freely
───────────────────────────────────────────── */

const currentExcos = [
  {
    name: "Chukwuemeka Bello",
    role: "President",
    year: "Class of 2010",
    img: "/images/excos/current-president.jpg",
  },
  {
    name: "Aisha Mohammed",
    role: "Vice President",
    year: "Class of 2012",
    img: "/images/excos/current-vp.jpg",
  },
  {
    name: "Seun Adeniyi",
    role: "General Secretary",
    year: "Class of 2013",
    img: "/images/excos/current-secretary.jpg",
  },
  {
    name: "Blessing Okafor",
    role: "Financial Secretary",
    year: "Class of 2011",
    img: "/images/excos/current-finance.jpg",
  },
];

const pastExcos = [
  {
    name: "Adebola Okonkwo",
    role: "Former President",
    year: "Class of 1998",
    tenure: "2016 – 2018",
    img: "/images/excos/past-president-1.jpg",
  },
  {
    name: "Ngozi Adeyemi",
    role: "Former Vice President",
    year: "Class of 2003",
    tenure: "2018 – 2020",
    img: "/images/excos/past-vp-1.jpg",
  },
  {
    name: "Emeka Usman",
    role: "Former President",
    year: "Class of 2007",
    tenure: "2020 – 2022",
    img: "/images/excos/past-president-2.jpg",
  },
  {
    name: "Fatima Aliyu",
    role: "Former Secretary",
    year: "Class of 2005",
    tenure: "2020 – 2022",
    img: "/images/excos/past-secretary.jpg",
  },
];

const events = [
  {
    month: "Aug 2025",
    location: "Ajaokuta · Annual",
    title: "Grand Homecoming Reunion",
    desc: "All graduating classes gather at the school premises for our annual reunion weekend — speeches, awards, and a march-past through the compound.",
    img: "/images/WhatsApp Image 2026-04-20 at 15.53.39.jpeg",
  },
  {
    month: "Oct 2025",
    location: "Lagos · Networking",
    title: "Lagos Alumni Summit",
    desc: "Connect with ASCSS alumni based across Lagos. A professional evening of networking, mentorship talks, and celebration of shared roots.",
    img: "/images/WhatsApp Image 2026-04-20 at 15.54.50.jpeg",
  },
  {
    month: "Dec 2025",
    location: "Abuja · Scholarship",
    title: "ASCSS Scholarship Gala",
    desc: "Our annual fundraising dinner supporting bright students at ASCSS. Every seat filled is a future secured for the next generation of greatness.",
    img: "/images/WhatsApp Image 2026-04-20 at 15.55.14.jpeg",
  },
];

const galleryImages = [
  { src: "/images/WhatsApp Image 2026-04-20 at 15.55.28.jpeg", label: "Graduation Day" },
  { src: "/images/gallery/photo-2.jpg", label: "Sports Day" },
  { src: "/images/gallery/photo-3.jpg", label: "Assembly Ground" },
  { src: "/images/gallery/photo-4.jpg", label: "Prize Giving" },
  { src: "/images/gallery/photo-5.jpg", label: "Reunion 2023" },
];

/* ─────────────────────────────────────────────
   TINY HELPERS
───────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={styles.sectionLabel}>
      <span style={styles.sectionLabelLine} />
      {children}
    </div>
  );
}

function SectionLabelLight({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ ...styles.sectionLabel, color: "rgba(211,36,39,0.8)" }}>
      <span style={{ ...styles.sectionLabelLine, background: "rgba(211,36,39,0.8)" }} />
      {children}
    </div>
  );
}

function AlumniPhoto({
  src,
  alt,
  aspectRatio = "3/4",
}: {
  src: string;
  alt: string;
  aspectRatio?: string;
}) {
  const [error, setError] = useState(false);
  return (
    <div style={{ ...styles.alumniPhoto, aspectRatio }}>
      {!error ? (
        <Image
          src={src}
          alt={alt}
          fill
          style={{ objectFit: "cover" }}
          onError={() => setError(true)}
        />
      ) : (
        <div style={styles.photoPlaceholder}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.2)">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
          <span style={styles.photoPlaceholderText}>Photo Here</span>
        </div>
      )}
      <div style={styles.photoOverlay} />
    </div>
  );
}

function EventImg({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  return (
    <div style={styles.eventImg}>
      {!error ? (
        <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} onError={() => setError(true)} />
      ) : (
        <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>
          Event Photo
        </span>
      )}
    </div>
  );
}

function GalleryImg({ src, label }: { src: string; label: string }) {
  const [error, setError] = useState(false);
  return (
    <div style={styles.galleryItem}>
      {!error ? (
        <Image src={src} alt={label} fill style={{ objectFit: "cover" }} onError={() => setError(true)} />
      ) : (
        <div style={styles.galleryPlaceholder}>{label}</div>
      )}
      <div style={styles.galleryOverlay} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */

export default function ASCSSAlumniPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

        :root {
          --navy: #081152;
          --red: #D32427;
          --cream: #F9F6F0;
          --warm-white: #FDFCFA;
          --text-dark: #0D0D0D;
          --text-mid: #4A4A4A;
          --text-muted: #8A8A8A;
          --border: rgba(8,17,82,0.12);
          --border-light: rgba(8,17,82,0.06);
        }

        input, select, textarea, button { font-family: 'DM Sans', sans-serif; }
        input::placeholder, textarea::placeholder { color: var(--text-muted); }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up  { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards; }
        .delay-1  { animation-delay: 0.1s;  opacity: 0; }
        .delay-2  { animation-delay: 0.22s; opacity: 0; }
        .delay-3  { animation-delay: 0.36s; opacity: 0; }
        .delay-4  { animation-delay: 0.5s;  opacity: 0; }

        .event-card:hover  { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(8,17,82,0.09); }
        .alumni-card:hover { transform: translateY(-2px); }
        .pillar-item:hover { background: rgba(255,255,255,0.04) !important; }

        .btn-primary:hover   { background: #0d1a6b !important; transform: translateY(-1px); }
        .btn-ghost:hover     { border-color: var(--navy) !important; }
        .nav-cta:hover       { background: #0d1a6b !important; }
        .footer-link:hover   { color: #fff !important; }
        .social-link:hover   { background: var(--navy) !important; color: #fff !important; border-color: var(--navy) !important; }
        .upload-btn:hover    { background: var(--navy) !important; color: #fff !important; }
        .form-submit:hover   { background: #b81e21 !important; transform: translateY(-1px); }
        .contact-submit:hover { background: #0d1a6b !important; transform: translateY(-1px); }
        .legacy-cta:hover    { background: rgba(255,255,255,0.9) !important; }

        .gallery-item-wrap:hover .gallery-ov { background: rgba(8,17,82,0.45) !important; }

        @media (max-width: 900px) {
          .hero-grid    { grid-template-columns: 1fr !important; }
          .hero-visual  { display: none !important; }
          .about-grid   { grid-template-columns: 1fr !important; }
          .about-vis    { display: none !important; }
          .pillars-grid { grid-template-columns: 1fr !important; }
          .events-grid  { grid-template-columns: 1fr !important; }
          .excos-grid   { grid-template-columns: 1fr 1fr !important; }
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          .member-grid  { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .footer-grid  { grid-template-columns: 1fr 1fr !important; }
          .nav-links    { display: none !important; }
          .form-row     { grid-template-columns: 1fr !important; }
          .hero-stats   { flex-wrap: wrap !important; gap: 24px !important; }
          .legacy-inner { flex-direction: column !important; }
        }
        @media (max-width: 600px) {
          .excos-grid  { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{ ...styles.nav, boxShadow: scrolled ? "0 1px 24px rgba(8,17,82,0.07)" : "none" }}>
        <Link href="#hero" style={styles.navLogo}>
          <Image src="/images/logox.png" alt="ASCSS Alumni Logo" width={48} height={48} style={{ objectFit: "contain" }} />
          <div style={styles.navWordmark}>
            <span style={styles.navWordmarkMain}>ASCSS Alumni</span>
            <span style={styles.navWordmarkSub}>Ajaokuta, Kogi State</span>
          </div>
        </Link>
        <ul className="nav-links" style={styles.navLinks}>
          {["#about", "#events", "#spotlight", "#gallery", "#contact"].map((href, i) => (
            <li key={href} style={{ listStyle: "none" }}>
              <Link href={href} style={styles.navLink}>
                {["About", "Events", "Excos", "Gallery", "Contact"][i]}
              </Link>
            </li>
          ))}
          <li style={{ listStyle: "none" }}>
            <Link href="#membership" className="nav-cta" style={styles.navCta}>Join Network</Link>
          </li>
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={styles.hero}>
        <div style={styles.heroBgPattern} />
        <div style={styles.heroGridLines} />
        <div className="hero-grid" style={styles.heroInner}>
          <div style={styles.heroContent}>
            <div className="fade-up" style={styles.heroOverline}>
              <span style={styles.heroOverlineLine} />
              Est. Ajaokuta · Kogi State · Nigeria
            </div>
            <h1 className="fade-up delay-1" style={styles.heroHeadline}>
              Where Steel<br />Meets{" "}
              <em style={{ fontStyle: "italic", color: "var(--red)", fontFamily: "'Cormorant Garamond', serif" }}>Purpose</em>,<br />
              Legends Are Born.
            </h1>
            <p className="fade-up delay-2" style={styles.heroSub}>
              The alumni network of Ajaokuta Staff Comprehensive Secondary School — connecting graduates across generations, preserving our heritage, and advancing our collective legacy.
            </p>
            <div className="fade-up delay-3" style={styles.heroActions}>
              <Link href="#membership" className="btn-primary" style={styles.btnPrimary}>
                Join the Network
              </Link>
              <Link href="#about" className="btn-ghost" style={styles.btnGhost}>
                Our Story
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="fade-up delay-4 hero-stats" style={styles.heroStats}>
              {[["2,400+", "Alumni Worldwide"], ["35+", "Years of History"], ["12", "Annual Events"]].map(([num, label]) => (
                <div key={label}>
                  <div style={styles.heroStatNum}>{num}</div>
                  <div style={styles.heroStatLabel}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual" style={styles.heroVisual}>
            <div style={styles.heroImgFrame}>
              <Image src="/images/WhatsApp Image 2026-04-20 at 15.54.56.jpeg" alt="ASCSS School" fill style={{ objectFit: "cover" }} priority />
              <div style={styles.heroImgOverlay} />
            </div>
            <div style={styles.heroImgTag}>
              <span style={styles.heroImgTagNum}>ASCSS</span>
              <span style={styles.heroImgTagText}>Class of Legacy</span>
            </div>
            <div style={styles.heroImgBadge}>
              <span style={styles.heroImgBadgeNum}>Kogi</span>
              <span style={styles.heroImgBadgeSub}>State</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={styles.section}>
        <div style={styles.container}>
          <div className="about-grid" style={styles.aboutGrid}>
            <div style={styles.aboutText}>
              <SectionLabel>Our Heritage</SectionLabel>
              <h2 style={styles.sectionTitle}>
                Rooted in the<br />Heart of{" "}
                <em style={{ fontStyle: "italic", color: "var(--red)", fontFamily: "'Cormorant Garamond', serif" }}>Steel Country</em>
              </h2>
              <p style={styles.bodyText}>
                Ajaokuta Staff Comprehensive Secondary School stands as one of the proudest institutions in Kogi State — born out of the vision to provide world-class education for the families who helped build Nigeria&apos;s industrial dream at the Ajaokuta Steel Complex.
              </p>
              <p style={styles.bodyText}>
                For over three decades, our school has produced graduates who carry the spirit of Ajaokuta into every field — medicine, law, engineering, business, public service, and the arts. This alumni network exists to honour that journey and forge new paths together.
              </p>
              <p style={{ ...styles.bodyText, marginBottom: 0 }}>
                We are the children of a bold industrial vision. Wherever we go, we carry the resilience, the pride, and the brotherhood of ASCSS with us.
              </p>
              <div style={styles.aboutLocation}>
                <div style={styles.aboutLocationLabel}>School Location</div>
                <div style={styles.aboutLocationValue}>Ajaokuta, Kogi State<br />North Central Nigeria</div>
              </div>
            </div>

            <div className="about-vis" style={styles.aboutVisStack}>
              <div style={{ ...styles.aboutImgCard, gridRow: "span 2", marginTop: 32 }}>
                <div style={{ position: "relative", width: "100%", minHeight: 320, background: "var(--cream)" }}>
                  <Image src="/images/WhatsApp Image 2026-04-20 at 15.54.53.jpeg" alt="School Building" fill style={{ objectFit: "cover" }} />
                </div>
              </div>
              <div style={styles.aboutImgCard}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", background: "var(--cream)" }}>
                  <Image src="/images/WhatsApp Image 2026-04-20 at 15.55.31 (1).jpeg" alt="Assembly Ground" fill style={{ objectFit: "cover" }} />
                </div>
              </div>
              <div style={styles.aboutImgCard}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", background: "var(--cream)" }}>
                  <Image src="/images/WhatsApp Image 2026-04-20 at 15.55.03.jpeg" alt="Classroom Block" fill style={{ objectFit: "cover" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section id="pillars" style={{ ...styles.section, background: "var(--navy)" }}>
        <div style={styles.container}>
          <SectionLabelLight>What We Stand For</SectionLabelLight>
          <h2 style={{ ...styles.sectionTitle, color: "#fff", maxWidth: 560, marginBottom: 20 }}>
            Three Pillars of Our<br />Alumni Community
          </h2>
          <p style={styles.pillarsIntro}>
            Everything we do as a network is guided by a commitment to honour the past, empower the present, and build the future of ASCSS.
          </p>
          <div className="pillars-grid" style={styles.pillarsGrid}>
            {[
              ["01", "Connect & Reconnect", "Bridge decades of graduating classes — from early alumni who walked those first corridors to the most recent sets. No graduate is left behind."],
              ["02", "Invest in Education", "Fund scholarships, donate resources, and sponsor the next generation of ASCSS students. Give back what Ajaokuta gave to us."],
              ["03", "Honour Our Legacy", "Preserve the stories, the traditions, and the milestones that define who we are — a community forged in purpose and bound by shared history."],
            ].map(([num, title, text]) => (
              <div key={num} className="pillar-item" style={styles.pillarItem}>
                <span style={styles.pillarNum}>{num}</span>
                <h3 style={styles.pillarTitle}>{title}</h3>
                <p style={styles.pillarText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section id="events" style={{ ...styles.section, background: "var(--cream)" }}>
        <div style={styles.container}>
          <div style={styles.eventsHeader}>
            <div>
              <SectionLabel>Upcoming</SectionLabel>
              <h2 style={styles.sectionTitle}>Events &amp; Reunions</h2>
            </div>
            <Link href="#" style={styles.eventsLink}>View full calendar →</Link>
          </div>
          <div className="events-grid" style={styles.eventsGrid}>
            {events.map((ev) => (
              <div key={ev.title} className="event-card" style={styles.eventCard}>
                <div style={{ position: "relative" }}>
                  <EventImg src={ev.img} alt={ev.title} />
                  <span style={styles.eventDatePill}>{ev.month}</span>
                </div>
                <div style={styles.eventBody}>
                  <div style={styles.eventMeta}>{ev.location}</div>
                  <h3 style={styles.eventTitle}>{ev.title}</h3>
                  <p style={styles.eventDesc}>{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXCOS ── */}
      <section id="spotlight" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.ornamentDivider}>
            <span style={styles.ornamentLine} />
            <span style={styles.ornamentDiamond} />
            <span style={styles.ornamentLine} />
          </div>

          <div style={styles.excosSectionHeader}>
            <div>
              <SectionLabel>Leadership</SectionLabel>
              <h2 style={styles.sectionTitle}>Our Distinguished Excos</h2>
            </div>
            <p style={styles.excosIntro}>
              The men and women who serve and have served this alumni community with distinction.
            </p>
          </div>

          <div style={styles.excosBlock}>
            <div style={styles.excosBlockHeader}>
              <div style={styles.excosBlockIndicator} />
              <h3 style={styles.excosBlockTitle}>Current Executive</h3>
              <div style={styles.excosBlockRule} />
            </div>
            <div className="excos-grid" style={styles.excosGrid}>
              {currentExcos.map((ex) => (
                <div key={ex.name} className="alumni-card" style={styles.alumniCard}>
                  <div style={{ position: "relative" }}>
                    <AlumniPhoto src={ex.img} alt={ex.name} />
                    <div style={styles.photoInfoOverlay}>
                      <div style={styles.alumniName}>{ex.name}</div>
                      <div style={styles.alumniYear}>{ex.year}</div>
                    </div>
                  </div>
                  <div style={styles.alumniBody}>
                    <div style={styles.alumniRole}>{ex.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.excosInnerDivider}>
            <div style={styles.excosInnerDividerLine} />
            <span style={styles.excosInnerDividerLabel}>Past Executives</span>
            <div style={styles.excosInnerDividerLine} />
          </div>

          <div style={styles.excosBlock}>
            <div style={styles.excosBlockHeader}>
              <div style={{ ...styles.excosBlockIndicator, background: "var(--text-muted)" }} />
              <h3 style={{ ...styles.excosBlockTitle, color: "var(--text-mid)" }}>Past Executives</h3>
              <div style={styles.excosBlockRule} />
            </div>
            <div className="excos-grid" style={styles.excosGrid}>
              {pastExcos.map((ex) => (
                <div key={ex.name} className="alumni-card" style={{ ...styles.alumniCard, opacity: 0.88 }}>
                  <div style={{ position: "relative" }}>
                    <AlumniPhoto src={ex.img} alt={ex.name} />
                    <div style={styles.photoInfoOverlay}>
                      <div style={styles.alumniName}>{ex.name}</div>
                      <div style={styles.alumniYear}>{ex.year}</div>
                    </div>
                    <div style={styles.tenureBadge}>{ex.tenure}</div>
                  </div>
                  <div style={styles.alumniBody}>
                    <div style={{ ...styles.alumniRole, color: "var(--text-muted)" }}>{ex.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ ...styles.section, background: "var(--cream)" }}>
        <div style={styles.container}>
          <div style={styles.galleryHeader}>
            <div>
              <SectionLabel>Memories</SectionLabel>
              <h2 style={styles.sectionTitle}>The ASCSS Gallery</h2>
            </div>
            <p style={styles.galleryNote}>
              A living archive of our school&apos;s history — upload your photos and add to the collective memory of generations.
            </p>
          </div>
          <div className="gallery-grid" style={styles.galleryGrid}>
            {galleryImages.map((img, i) => (
              <div
                key={img.src}
                className="gallery-item-wrap"
                style={{
                  ...styles.galleryItemWrap,
                  gridColumn: i === 0 ? "span 5" : i === 1 ? "span 4" : i === 2 ? "span 3" : i === 3 ? "span 4" : "span 3",
                  gridRow: i === 0 ? "span 2" : undefined,
                }}
              >
                <GalleryImg src={img.src} label={img.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIP ── */}
      <section id="membership" style={{ ...styles.section, background: "var(--navy)" }}>
        <div style={styles.container}>
          <div className="member-grid" style={styles.memberGrid}>
            <div>
              <SectionLabelLight>Join Us</SectionLabelLight>
              <h2 style={{ ...styles.sectionTitle, color: "#fff" }}>
                Become Part<br />of the Network
              </h2>
              <p style={styles.memberText}>
                Whether you graduated ten years ago or last year, whether you live in Ajaokuta or across the ocean — there is a place for you in this community.
              </p>
              <p style={{ ...styles.memberText, marginTop: 20 }}>
                Register to access our alumni directory, receive event invitations, connect with classmates, and be part of initiatives that give back to our school.
              </p>
              <div style={styles.memberBullets}>
                {[
                  "Access the full alumni directory and connect with your classmates",
                  "Priority invitations to all alumni events and reunions",
                  "Mentorship opportunities for current ASCSS students",
                  "Recognition in the alumni spotlight and annual yearbook",
                ].map((text) => (
                  <div key={text} style={styles.memberBullet}>
                    <div style={styles.memberBulletDot} />
                    <span style={styles.memberBulletText}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.memberFormCard}>
              <h3 style={styles.formTitle}>Register Today</h3>
              <p style={styles.formSubtitle}>Free for all ASCSS graduates</p>
              <div className="form-row" style={styles.formRow}>
                <div>
                  <label style={styles.formLabel}>First Name</label>
                  <input type="text" style={styles.formInput} placeholder="Emeka" />
                </div>
                <div>
                  <label style={styles.formLabel}>Surname</label>
                  <input type="text" style={styles.formInput} placeholder="Okonkwo" />
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={styles.formLabel}>Email Address</label>
                <input type="email" style={styles.formInput} placeholder="emeka@example.com" />
              </div>
              <div className="form-row" style={styles.formRow}>
                <div>
                  <label style={styles.formLabel}>Graduating Set</label>
                  <select style={styles.formInput}>
                    <option>Select year…</option>
                    {["2024","2022","2020","2018","2016","2014","2012","2010","2008","2005","2000","Before 2000"].map(y => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={styles.formLabel}>Current Location</label>
                  <input type="text" style={styles.formInput} placeholder="Lagos, Nigeria" />
                </div>
              </div>
              <div>
                <label style={styles.formLabel}>Current Occupation</label>
                <input type="text" style={styles.formInput} placeholder="e.g. Engineer, Doctor, Teacher…" />
              </div>
              <button className="form-submit" style={styles.formSubmit}>
                Join the Alumni Network →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEGACY CALLOUT ── */}
      <div id="legacy" style={styles.legacyBar}>
        <div className="legacy-inner" style={styles.legacyInner}>
          <p style={styles.legacyText}>
            <em>&ldquo;Every graduate of ASCSS carries a piece of Ajaokuta — and Ajaokuta&apos;s future depends on every one of us.&rdquo;</em>
          </p>
          <Link href="#membership" className="legacy-cta" style={styles.legacyCta}>
            Support the School
          </Link>
        </div>
      </div>

      {/* ── CONTACT ── */}
      <section id="contact" style={styles.section}>
        <div style={styles.container}>
          <div className="contact-grid" style={styles.contactGrid}>
            <div>
              <SectionLabel>Get in Touch</SectionLabel>
              <h2 style={styles.sectionTitle}>Reach the<br />Alumni Executive</h2>
              <div style={styles.contactInfoItems}>
                {[
                  ["School Address", "Ajaokuta Staff Comprehensive Secondary School\nAjaokuta, Kogi State, Nigeria"],
                  ["Email", "alumni@ascss.edu.ng"],
                  ["WhatsApp Group", "+234 800 000 0000"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div style={styles.contactInfoLabel}>{label}</div>
                    <div style={styles.contactInfoValue}>{value}</div>
                  </div>
                ))}
              </div>
              <div style={styles.contactSocials}>
                {["f", "X", "Ig", "W"].map((icon) => (
                  <Link key={icon} href="#" className="social-link" style={styles.socialLink}>{icon}</Link>
                ))}
              </div>
            </div>

            <div>
              {[
                { label: "Your Name", type: "text", placeholder: "Full name" },
                { label: "Email Address", type: "email", placeholder: "your@email.com" },
                { label: "Subject", type: "text", placeholder: "How can we help?" },
              ].map((field) => (
                <div key={field.label} style={{ marginBottom: 20 }}>
                  <label style={styles.contactLabel}>{field.label}</label>
                  <input type={field.type} style={styles.contactInput} placeholder={field.placeholder} />
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <label style={styles.contactLabel}>Message</label>
                <textarea style={styles.contactTextarea} placeholder="Tell us what's on your mind…" rows={5} />
              </div>
              <button className="contact-submit" style={styles.contactSubmit}>Send Message</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div className="footer-grid" style={styles.footerGrid}>
            <div>
              <Link href="#" style={styles.footerLogo}>
                <Image src="/images/logox.png" alt="ASCSS Alumni Logo" width={44} height={44} style={{ objectFit: "contain" }} />
                <span style={styles.footerWordmark}>ASCSS Alumni Network</span>
              </Link>
              <p style={styles.footerTagline}>
                Connecting the graduates of Ajaokuta Staff Comprehensive Secondary School — across generations, across the nation, across the world.
              </p>
            </div>
            {[
              ["Navigate", ["#about:About", "#events:Events", "#spotlight:Excos", "#gallery:Gallery", "#membership:Join Network"]],
              ["Community", ["#:Alumni Directory", "#:Mentorship", "#:Scholarships", "#:Donate", "#:Newsletter"]],
              ["Connect", ["#:WhatsApp Group", "#:Facebook Page", "#:Instagram", "#contact:Contact Us"]],
            ].map(([title, links]) => (
              <div key={title as string}>
                <div style={styles.footerColTitle}>{title as string}</div>
                <ul style={styles.footerLinks}>
                  {(links as string[]).map((entry) => {
                    const [href, label] = entry.split(":");
                    return (
                      <li key={label} style={{ listStyle: "none" }}>
                        <Link href={href} className="footer-link" style={styles.footerLink}>{label}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div style={styles.footerBottom}>
            <p style={styles.footerCopy}>
              © 2025 ASCSS Alumni Network · Ajaokuta, Kogi State ·{" "}
              Built with <span style={{ color: "var(--red)" }}>♥</span> for our school
            </p>
            <div style={styles.footerBottomLinks}>
              {["Privacy", "Terms", "Sitemap"].map((t) => (
                <Link key={t} href="#" className="footer-link" style={styles.footerBottomLink}>{t}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ─────────────────────────────────────────────
   STYLES OBJECT
───────────────────────────────────────────── */

const styles: Record<string, React.CSSProperties> = {
  nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 48px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(253,252,250,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(8,17,82,0.06)", transition: "box-shadow 0.3s ease" },
  navLogo: { display: "flex", alignItems: "center", gap: 12, textDecoration: "none" },
  navCrest: { width: 38, height: 38, background: "#081152", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  navWordmark: { display: "flex", flexDirection: "column", lineHeight: 1.2 },
  navWordmarkMain: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 17, color: "#081152", letterSpacing: "0.01em" },
  navWordmarkSub: { fontSize: 10, fontWeight: 400, color: "#8A8A8A", letterSpacing: "0.08em", textTransform: "uppercase" },
  navLinks: { display: "flex", alignItems: "center", gap: 36, listStyle: "none", margin: 0, padding: 0 },
  navLink: { fontSize: 13, fontWeight: 400, color: "#4A4A4A", textDecoration: "none", letterSpacing: "0.03em" },
  navCta: { background: "#081152", color: "#fff", padding: "9px 22px", borderRadius: 4, fontSize: 13, letterSpacing: "0.04em", fontWeight: 500, textDecoration: "none", transition: "background 0.2s" },

  hero: { minHeight: "100vh", padding: "0 48px 100px", display: "flex", alignItems: "center", background: "#F9F6F0", position: "relative", overflow: "hidden" },
  heroBgPattern: { position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 50%, rgba(211,36,39,0.04) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(8,17,82,0.05) 0%, transparent 50%)" },
  heroGridLines: { position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(8,17,82,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(8,17,82,0.035) 1px, transparent 1px)", backgroundSize: "80px 80px" },
  heroInner: { maxWidth: 1120, margin: "0 auto", width: "100%", paddingTop: 140, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 1 },
  heroContent: {},
  heroOverline: { fontSize: 11, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D32427", marginBottom: 24, display: "flex", alignItems: "center", gap: 10 },
  heroOverlineLine: { display: "block", width: 28, height: 1, background: "#D32427", flexShrink: 0 },
  heroHeadline: { fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "clamp(48px, 5.5vw, 72px)", lineHeight: 1.05, color: "#081152", letterSpacing: "-0.02em", marginBottom: 28 },
  heroSub: { fontSize: 16, fontWeight: 300, color: "#4A4A4A", lineHeight: 1.8, maxWidth: 440, marginBottom: 48 },
  heroActions: { display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" },
  btnPrimary: { background: "#081152", color: "#fff", padding: "14px 32px", borderRadius: 4, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", textDecoration: "none", transition: "background 0.2s, transform 0.15s", display: "inline-block" },
  btnGhost: { color: "#081152", fontSize: 14, fontWeight: 400, textDecoration: "none", letterSpacing: "0.03em", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(8,17,82,0.12)", paddingBottom: 2 },
  heroStats: { display: "flex", gap: 40, marginTop: 64, paddingTop: 0 },
  heroStatNum: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 36, color: "#081152", lineHeight: 1, marginBottom: 6 },
  heroStatLabel: { fontSize: 12, fontWeight: 400, color: "#8A8A8A", letterSpacing: "0.05em", textTransform: "uppercase" },
  heroVisual: { position: "relative" },
  heroImgFrame: { width: "100%", aspectRatio: "4/3", background: "#081152", borderRadius: 8, overflow: "hidden", position: "relative" },
  heroImgOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,17,82,0.55) 0%, transparent 50%)" },
  heroImgTag: { position: "absolute", bottom: -20, left: -28, background: "#D32427", color: "#fff", padding: "20px 24px", borderRadius: 4, boxShadow: "0 8px 32px rgba(211,36,39,0.25)" },
  heroImgTagNum: { fontFamily: "'DM Sans', sans-serif", fontSize: 36, fontWeight: 700, lineHeight: 1, display: "block" },
  heroImgTagText: { fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85, display: "block", marginTop: 4 },
  heroImgBadge: { position: "absolute", top: 24, right: -20, background: "#FDFCFA", border: "1px solid rgba(8,17,82,0.12)", padding: "14px 18px", borderRadius: 6, textAlign: "center", boxShadow: "0 4px 20px rgba(8,17,82,0.08)" },
  heroImgBadgeNum: { fontFamily: "'DM Sans', sans-serif", fontSize: 24, fontWeight: 600, color: "#081152", display: "block", lineHeight: 1 },
  heroImgBadgeSub: { fontSize: 10, fontWeight: 400, color: "#8A8A8A", letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginTop: 4 },

  section: { padding: "120px 48px", background: "#FDFCFA" },
  container: { maxWidth: 1120, margin: "0 auto" },
  sectionLabel: { fontSize: 11, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "#D32427", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 },
  sectionLabelLine: { display: "block", width: 20, height: 1, background: "#D32427", flexShrink: 0 },
  sectionTitle: { fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "clamp(32px, 3.8vw, 50px)", lineHeight: 1.1, color: "#081152", marginBottom: 24, letterSpacing: "-0.02em" },
  bodyText: { fontSize: 16, fontWeight: 300, color: "#4A4A4A", lineHeight: 1.9, marginBottom: 20 },

  aboutGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "center" },
  aboutText: {},
  aboutLocation: { marginTop: 40, paddingTop: 40, borderTop: "1px solid rgba(8,17,82,0.06)" },
  aboutLocationLabel: { fontSize: 13, fontWeight: 400, color: "#8A8A8A", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 },
  aboutLocationValue: { fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 400, color: "#081152", lineHeight: 1.4 },
  aboutVisStack: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  aboutImgCard: { borderRadius: 6, overflow: "hidden", background: "#F9F6F0", border: "1px solid rgba(8,17,82,0.06)" },

  pillarsIntro: { fontSize: 16, fontWeight: 300, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, maxWidth: 560, marginBottom: 72 },
  pillarsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, overflow: "hidden" },
  pillarItem: { padding: "48px 36px", background: "#081152", transition: "background 0.25s" },
  pillarNum: { fontFamily: "'DM Sans', sans-serif", fontSize: 56, fontWeight: 700, color: "#D32427", opacity: 0.4, lineHeight: 1, marginBottom: 24, display: "block" },
  pillarTitle: { fontFamily: "'DM Sans', sans-serif", fontSize: 20, fontWeight: 500, color: "#fff", marginBottom: 12, lineHeight: 1.2 },
  pillarText: { fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 },

  eventsHeader: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 64, gap: 32, flexWrap: "wrap" },
  eventsLink: { fontSize: 13, fontWeight: 400, color: "#081152", textDecoration: "none", letterSpacing: "0.03em", borderBottom: "1px solid rgba(8,17,82,0.12)", paddingBottom: 2, whiteSpace: "nowrap" },
  eventsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 },
  eventCard: { background: "#FDFCFA", border: "1px solid rgba(8,17,82,0.06)", borderRadius: 6, overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" },
  eventImg: { width: "100%", aspectRatio: "16/9", background: "#081152", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" },
  eventDatePill: { position: "absolute", top: 12, left: 12, background: "#D32427", color: "#fff", fontSize: 11, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 3 },
  eventBody: { padding: 24 },
  eventMeta: { fontSize: 11, fontWeight: 400, color: "#8A8A8A", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 },
  eventTitle: { fontFamily: "'DM Sans', sans-serif", fontSize: 20, fontWeight: 500, color: "#081152", lineHeight: 1.3, marginBottom: 12 },
  eventDesc: { fontSize: 14, fontWeight: 300, color: "#4A4A4A", lineHeight: 1.7 },

  excosSectionHeader: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 56, gap: 32, flexWrap: "wrap" },
  excosIntro: { fontSize: 15, fontWeight: 300, color: "#4A4A4A", lineHeight: 1.7, maxWidth: 380, textAlign: "right" },
  excosBlock: { marginBottom: 16 },
  excosBlockHeader: { display: "flex", alignItems: "center", gap: 14, marginBottom: 32 },
  excosBlockIndicator: { width: 10, height: 10, background: "#D32427", borderRadius: "50%", flexShrink: 0 },
  excosBlockTitle: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: "#081152", letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" },
  excosBlockRule: { flex: 1, height: 1, background: "rgba(8,17,82,0.08)" },
  excosGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 },
  excosInnerDivider: { display: "flex", alignItems: "center", gap: 20, margin: "48px 0" },
  excosInnerDividerLine: { flex: 1, height: 1, background: "rgba(8,17,82,0.08)" },
  excosInnerDividerLabel: { fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8A8A8A", whiteSpace: "nowrap", padding: "6px 16px", border: "1px solid rgba(8,17,82,0.08)", borderRadius: 3 },

  alumniCard: { border: "1px solid rgba(8,17,82,0.06)", borderRadius: 6, overflow: "hidden", background: "#F9F6F0", transition: "transform 0.2s" },
  alumniPhoto: { width: "100%", background: "#081152", position: "relative", display: "block", overflow: "hidden" },
  photoOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,17,82,0.75) 0%, transparent 55%)" },
  photoPlaceholder: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 },
  photoPlaceholderText: { fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em", textTransform: "uppercase" },
  photoInfoOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 1, padding: 16 },
  alumniName: { fontFamily: "'DM Sans', sans-serif", fontSize: 17, fontWeight: 500, color: "#fff", lineHeight: 1.2, marginBottom: 4 },
  alumniYear: { fontSize: 11, fontWeight: 400, color: "#D32427", letterSpacing: "0.06em" },
  alumniBody: { padding: 16 },
  alumniRole: { fontSize: 13, fontWeight: 400, color: "#4A4A4A", lineHeight: 1.5 },
  tenureBadge: { position: "absolute", top: 12, right: 12, background: "rgba(8,17,82,0.7)", color: "rgba(255,255,255,0.75)", fontSize: 10, fontWeight: 500, letterSpacing: "0.06em", padding: "3px 8px", borderRadius: 3 },

  galleryHeader: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48, gap: 32, flexWrap: "wrap" },
  galleryNote: { fontSize: 14, fontWeight: 300, color: "#8A8A8A", fontStyle: "italic", maxWidth: 380, lineHeight: 1.7 },
  galleryGrid: { display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 12 },
  galleryItemWrap: { borderRadius: 5, overflow: "hidden", background: "#081152", position: "relative", minHeight: 220 },
  galleryItem: { position: "relative", width: "100%", height: "100%", minHeight: 220 },
  galleryPlaceholder: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.15)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase" },
  galleryOverlay: { position: "absolute", inset: 0, background: "rgba(8,17,82,0)", transition: "background 0.25s" },
  uploadCta: { marginTop: 32, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" },
  uploadBtn: { background: "transparent", border: "1px solid #081152", color: "#081152", padding: "12px 28px", borderRadius: 4, fontSize: 13, fontWeight: 500, letterSpacing: "0.04em", cursor: "pointer", transition: "background 0.2s, color 0.2s" },
  uploadNote: { fontSize: 13, fontWeight: 300, color: "#8A8A8A", fontStyle: "italic" },

  memberGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "start" },
  memberText: { fontSize: 16, fontWeight: 300, color: "rgba(255,255,255,0.5)", lineHeight: 1.9 },
  memberBullets: { marginTop: 40, display: "flex", flexDirection: "column", gap: 18 },
  memberBullet: { display: "flex", gap: 16, alignItems: "flex-start" },
  memberBulletDot: { width: 8, height: 8, background: "#D32427", borderRadius: "50%", marginTop: 7, flexShrink: 0 },
  memberBulletText: { fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 },
  memberFormCard: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: 48 },
  formTitle: { fontFamily: "'DM Sans', sans-serif", fontSize: 26, fontWeight: 500, color: "#fff", marginBottom: 8 },
  formSubtitle: { fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.4)", marginBottom: 36 },
  formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 },
  formLabel: { display: "block", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: 8 },
  formInput: { width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 4, color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 300, padding: "12px 16px", outline: "none" },
  formSubmit: { width: "100%", background: "#D32427", color: "#fff", border: "none", borderRadius: 4, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", padding: 15, cursor: "pointer", marginTop: 24, transition: "background 0.2s, transform 0.15s" },

  legacyBar: { background: "#D32427", padding: "80px 48px" },
  legacyInner: { maxWidth: 1120, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48, flexWrap: "wrap" },
  legacyText: { fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "clamp(24px, 2.8vw, 40px)", color: "#fff", lineHeight: 1.2, maxWidth: 680 },
  legacyCta: { background: "#fff", color: "#D32427", padding: "16px 36px", borderRadius: 4, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 },

  contactGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "start" },
  contactInfoItems: { marginTop: 48, display: "flex", flexDirection: "column", gap: 32 },
  contactInfoLabel: { fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8A8A8A", marginBottom: 6 },
  contactInfoValue: { fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 400, color: "#081152", lineHeight: 1.5, whiteSpace: "pre-line" },
  contactSocials: { display: "flex", gap: 16, marginTop: 48, paddingTop: 48, borderTop: "1px solid rgba(8,17,82,0.06)" },
  socialLink: { width: 40, height: 40, border: "1px solid rgba(8,17,82,0.12)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", color: "#081152", textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "background 0.2s, color 0.2s" },
  contactLabel: { display: "block", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8A8A8A", marginBottom: 8 },
  contactInput: { width: "100%", background: "#F9F6F0", border: "1px solid rgba(8,17,82,0.12)", borderRadius: 4, color: "#0D0D0D", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 300, padding: "12px 16px", outline: "none" },
  contactTextarea: { width: "100%", background: "#F9F6F0", border: "1px solid rgba(8,17,82,0.12)", borderRadius: 4, color: "#0D0D0D", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 300, padding: "12px 16px", outline: "none", resize: "vertical" },
  contactSubmit: { background: "#081152", color: "#fff", border: "none", borderRadius: 4, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: "0.04em", padding: "14px 32px", cursor: "pointer", transition: "background 0.2s, transform 0.15s" },

  footer: { background: "#081152", padding: "64px 48px 48px", borderTop: "1px solid rgba(255,255,255,0.06)" },
  footerGrid: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 60, paddingBottom: 56, borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: 40 },
  footerLogo: { display: "flex", alignItems: "center", gap: 12, marginBottom: 20, textDecoration: "none" },
  footerCrest: { width: 36, height: 36, background: "rgba(255,255,255,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" },
  footerWordmark: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 16, color: "#fff", lineHeight: 1.2 },
  footerTagline: { fontSize: 13, fontWeight: 300, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, maxWidth: 280 },
  footerColTitle: { fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 20 },
  footerLinks: { listStyle: "none", display: "flex", flexDirection: "column", gap: 12, padding: 0 },
  footerLink: { fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" },
  footerBottom: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 },
  footerCopy: { fontSize: 13, fontWeight: 300, color: "rgba(255,255,255,0.3)" },
  footerBottomLinks: { display: "flex", gap: 24 },
  footerBottomLink: { fontSize: 12, fontWeight: 300, color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" },

  ornamentDivider: { display: "flex", alignItems: "center", gap: 16, marginBottom: 64 },
  ornamentLine: { flex: 1, height: 1, background: "rgba(8,17,82,0.08)", display: "block" },
  ornamentDiamond: { width: 6, height: 6, background: "#D32427", transform: "rotate(45deg)", flexShrink: 0, display: "block" },
};
