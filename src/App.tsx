import { useEffect, useState } from 'react'
import ScrollVideo from './ScrollVideo'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Clicking "O mnie" centers the profile (text + figure) on screen, while
  // keeping the "Umiejętności" heading just below the fold — even on tall
  // viewports where naive centering would reveal it.
  const scrollToProfil = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const grid = document.querySelector('#profil .about-grid')
    const heading = document.querySelector('#skills .sec-h')
    if (!grid) return
    const gr = grid.getBoundingClientRect()
    const gridCenter = window.scrollY + gr.top + gr.height / 2
    let target = gridCenter - window.innerHeight / 2
    if (heading) {
      const headingTop = window.scrollY + heading.getBoundingClientRect().top
      target = Math.min(target, headingTop - window.innerHeight - 20)
    }
    window.scrollTo({ top: Math.max(0, target), behavior: 'smooth' })
  }

  // reveal-on-scroll, mirroring the reference's IntersectionObserver
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('rv')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    const els = document.querySelectorAll<HTMLElement>(
      'section .eyebrow, section .lede, .sec-h, .card, .row, .edu-h, .edu-list li, .contact-card',
    )
    els.forEach((el, i) => {
      el.style.animationDelay = (i % 6) * 0.06 + 's'
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <>
      <nav id="nav" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-in">
          <div className="pills">
            <a className="pill" href="#profil" onClick={scrollToProfil}>
              O mnie
            </a>
            <a className="pill" href="#skills">
              Umiejętności
            </a>
            <a className="pill" href="#exp">
              Doświadczenie
            </a>
          </div>
          <div className="brand">Daria Kowal</div>
          <a className="cta" href="mailto:dariakaja23@gmail.com">
            Napisz do mnie
          </a>
        </div>
      </nav>

      <header className="wrap hero">
        <div className="stage rv" style={{ animationDelay: '.1s' }}>
          <h1 className="disp">
            Marketing
            <br />
            <span className="amp">&amp; AI</span>
          </h1>
        </div>
        <div className="tagline rv" style={{ animationDelay: '.5s' }}>
          Marketing Assistant&nbsp;&nbsp;·&nbsp;&nbsp;AI w praktyce&nbsp;&nbsp;·&nbsp;&nbsp;Angielski C1/C2
        </div>
        <div className="rule rv" style={{ animationDelay: '.6s' }}></div>
      </header>

      <section id="profil" className="wrap">
        <div className="eyebrow">Profil</div>
        <div className="about-grid">
          <div className="about-text">
            <p className="lede">
              Od ponad 10 lat pracuję z ludźmi - <em>obsługa klienta premium</em> i biznesowy angielski C1/C2.
            </p>
            <div className={`more${open ? ' open' : ''}`} id="moreText">
              <p className="lede" style={{ fontSize: 'clamp(20px,2.6vw,30px)', fontWeight: 500, color: '#2a2a2e' }}>
                Łączę bezpośredni kontakt z człowiekiem ze sprawną organizacją, a na co dzień pracuję z narzędziami AI. Jestem zdyscyplinowana,
                konkretna i dobrze czuję się w roli pierwszego kontaktu. Posiadam certyfikat QA Engineer, więc znam narzędzia biznesowe i AI.
              </p>
            </div>
            <button className={`toggle${open ? ' open' : ''}`} id="toggleBtn" aria-expanded={open} onClick={() => setOpen(o => !o)}>
              {open ? 'Zwiń ' : 'Rozwiń '}
              <span className="chev">▾</span>
            </button>
          </div>
          <div className="about-media">
            <ScrollVideo />
          </div>
        </div>
      </section>

      <section id="skills" className="wrap">
        <h2 className="disp sec-h">Umiejętności</h2>
        <div className="cards">
          <div className="card">
            <div className="dot"></div>
            <h3>
              Marketing
              <br />
              &amp; klient
            </h3>
            <ul>
              <li>Komunikacja PL / EN</li>
              <li>Budowanie relacji</li>
              <li>Reklamacje i zgłoszenia</li>
              <li>Koordynacja wydarzeń</li>
              <li>Fakturowanie i rozliczenia</li>
            </ul>
          </div>
          <div className="card">
            <div className="dot"></div>
            <h3>AI &amp; narzędzia</h3>
            <ul>
              <li>ChatGPT · Gemini · Claude</li>
              <li>GitHub · Jira · Postman</li>
              <li>Podstawy QA</li>
              <li>Szybka adaptacja do systemów</li>
            </ul>
          </div>
          <div className="card">
            <div className="dot"></div>
            <h3>Atuty</h3>
            <ul>
              <li>Angielski C1/C2 (biznesowy)</li>
              <li>Wysoka kultura osobista</li>
              <li>Precyzja i empatia</li>
              <li>Praca zespołowa</li>
              <li>Łatwość w nawiązywaniu kontaktów</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="exp" className="wrap">
        <h2 className="disp sec-h">Doświadczenie</h2>
        <div className="exp">
          <div className="row">
            <div className="role">Właścicielka / Manager gabinetu - obsługa klienta i organizacja</div>
            <div className="date">2014 - 2025</div>
            <div className="desc">
              Komunikacja PL/EN mailem, telefonicznie i bezpośrednio. Reklamacje, fakturowanie, koordynacja kalendarza, rezerwacji i zespołu
              z wysokim standardem kultury i tempa.
            </div>
          </div>
          <div className="row">
            <div className="role">Lektor biznesowego angielskiego (C1/C2)</div>
            <div className="date">2015 - 2025</div>
            <div className="desc">
              Indywidualne zajęcia dopasowane do ucznia - badanie potrzeb i dopasowanie programu do celu, w całym zakresie wiekowym.
            </div>
          </div>
          <div className="row">
            <div className="role">Współorganizacja AI Brave Community Meetup, Warszawa</div>
            <div className="date">2026</div>
            <div className="desc">
              Koordynacja prelegentów i uczestników, obsługa rejestracji, wsparcie wydarzeń na żywo (we współpracy z Brave i SGH).
            </div>
          </div>
        </div>

        <div className="edu-h">Edukacja</div>
        <ul className="edu-list">
          <li>
            <span>
              <span className="name">University of Bedfordshire, Wielka Brytania</span>
              <br />
              <span className="meta">Business Management - zarządzanie, biznes, finanse</span>
            </span>
            <span className="yr">2012 - 2014</span>
          </li>
          <li>
            <span>
              <span className="name">Certyfikat QA Engineer</span>
              <br />
              <span className="meta">GitHub, Jira, Postman - program szkoleniowy QA online</span>
            </span>
            <span className="yr">2023</span>
          </li>
          <li>
            <span>
              <span className="name">Narzędzia AI w praktyce</span>
              <br />
              <span className="meta">Samodzielna nauka i codzienne wykorzystanie</span>
            </span>
            <span className="yr">2024 - 2026</span>
          </li>
        </ul>
      </section>

      <section id="kontakt" className="wrap contact">
        <div className="contact-card">
          <div className="contact-eyebrow">Kontakt</div>
          <a className="mail-row" href="mailto:dariakaja23@gmail.com">
            <span className="ic-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </span>
            <span className="mail disp">
              dariakaja23
              <wbr />
              @gmail.com
            </span>
          </a>
          <div className="contact-divider"></div>
          <div className="contact-rows">
            <a className="crow" href="https://www.linkedin.com/in/daria-kowal-79196325b/" target="_blank" rel="noopener">
              <span className="ic-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </span>
              <span className="crow-label">LinkedIn</span>
              <span className="crow-val">linkedin.com/in/daria-kowal</span>
            </a>
            <a className="crow" href="tel:+48730813300">
              <span className="ic-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="crow-label">Telefon</span>
              <span className="crow-val">730 813 300</span>
            </a>
          </div>
          <a className="btn-dark" href="mailto:dariakaja23@gmail.com">
            Napisz do mnie
          </a>
        </div>
      </section>

      <footer className="wrap">
        <div className="foot">
          <div className="logo">DK</div>
          <nav className="foot-menu">
            <a href="#profil" onClick={scrollToProfil}>O mnie</a>
            <a href="#skills">Umiejętności</a>
            <a href="#exp">Doświadczenie</a>
          </nav>
          <span className="copy">© Daria Kowal 2026</span>
        </div>
      </footer>
    </>
  );
}
