"use client";
import { useState, useEffect } from "react";
import { site } from "@/lib/data";
import { dict, waLink, home, livePath, LANGS, LANG_LABEL, LANG_NAME } from "@/lib/i18n";
import { Phone, MessageCircle, Menu, X, UserRound, House, CalendarDays, ChevronDown, Globe } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

// Dil seçici: aynı sayfanın diğer dillerdeki adresine götürür
function LangSwitch({ lang, paths, className = "" }) {
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={dict(lang).nav.language}>
      {LANGS.map((l) => (
        <a key={l} href={paths[l]} hrefLang={l} lang={l} className={l === lang ? "on" : ""} aria-current={l === lang ? "page" : undefined} title={LANG_NAME[l]}>
          {LANG_LABEL[l]}
        </a>
      ))}
    </div>
  );
}

// Masaüstü: yer kaplamasın diye açılır dil menüsü
function LangDrop({ lang, paths }) {
  return (
    <div className="nav-drop lang-drop hide-mobile">
      <button type="button" className="lang-cur" aria-label={`${dict(lang).nav.language}: ${LANG_NAME[lang]}`}>
        <Globe size={15} /> {LANG_LABEL[lang]} <ChevronDown size={13} />
      </button>
      <div className="nav-drop-menu lang-menu">
        {LANGS.map((l) => (
          <a key={l} href={paths[l]} hrefLang={l} lang={l} className={l === lang ? "on" : ""} aria-current={l === lang ? "page" : undefined}>
            <b>{LANG_LABEL[l]}</b> {LANG_NAME[l]}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Navbar({ lang = "tr", paths }) {
  const t = dict(lang).nav;
  const tr = lang === "tr";
  const h = home(lang);
  const a = (id) => (tr ? `/#${id}` : `${h}#${id}`);
  const alt = paths || { tr: "/", en: "/en", ru: "/ru" };
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, aktifAbone, openAuth, openAccount } = useAuth();
  const initial = (user?.user_metadata?.full_name || user?.email || "?").trim()[0].toUpperCase();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`nav-header ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href={h} className="brand-logo" aria-label={t.home}>
          <div className="logo-8ball" aria-hidden="true">
            <svg viewBox="0 0 60 50">
              <defs>
                <radialGradient id="b8" cx="35%" cy="28%" r="75%"><stop offset="0" stopColor="#8a9099" /><stop offset=".3" stopColor="#2a2d31" /><stop offset="1" stopColor="#050506" /></radialGradient>
              </defs>
              <path d="M6 34 A 26 9 -16 0 1 54 18" fill="none" stroke="#B8901A" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="30" cy="23" r="19" fill="url(#b8)" stroke="#4a4f56" strokeWidth="1" />
              <ellipse cx="23" cy="14" rx="6" ry="3.5" fill="#fff" opacity=".22" transform="rotate(-30 23 14)" />
              <circle cx="31" cy="22" r="8.5" fill="#fff" />
              <text x="31" y="26.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#111" fontFamily="Arial, sans-serif">8</text>
              <path d="M54 18 A 26 9 -16 0 1 6 34" fill="none" stroke="#F5D46A" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="brand-text" lang="tr">
            <span className="brand-main">Fethiye Bilardo</span>
            <span className="brand-sub">Akademi</span>
          </div>
          <span className="brand-divider" aria-hidden="true" />
        </a>

        {/* Desktop Links */}
        <nav className="desktop-nav" aria-label="Ana menü">
          <a href={h} className="nav-home" aria-label={t.home}><House size={20} fill="currentColor" /></a>
          <a href={a("masalar")} className="nav-link">{t.tables}</a>
          <a href={a("salon")} className="nav-link">{t.salon}</a>
          <a href={a("yorumlar")} className="nav-link">{t.reviews}</a>
          <a href={a("konum")} className="nav-link">{t.location}</a>
          {t.announcements && <a href="/duyurular" className="nav-link">{t.announcements}</a>}
          <a href={livePath(lang)} className="nav-link nav-live"><span className="live-dot" /> {t.live}</a>
          {tr && <div className="nav-drop">
            <a href="/kurslar" className="nav-link">Dersler <ChevronDown size={15} /></a>
            <div className="nav-drop-menu">
              <a href="/kurslar">Kurslar</a>
              <a href="/abonelik">Aylık Abonelik</a>
              <a href="/kurslar#online">Video Dersler</a>
              <a href="/kurslar#test">Seviye Testi</a>
            </div>
          </div>}
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          <LangDrop lang={lang} paths={alt} />
          {!tr ? null : user ? (
            <button className="btn-account" onClick={openAccount} title="Hesabım">
              <span className={`account-avatar ${aktifAbone ? "vip" : ""}`}>{initial}</span>
              <span className="hide-mobile">Hesabım</span>
            </button>
          ) : (
            <button className="btn-login" onClick={() => openAuth("giris")}>
              <UserRound size={17} />
              <span className="hide-mobile">Giriş Yap</span>
            </button>
          )}
          <a href={waLink(lang)} target="_blank" rel="noopener noreferrer" className="btn-primary-sm hide-mobile">
            <CalendarDays size={17} /><span>{t.book}</span>
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={t.menu}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="mobile-dropdown">
          <div className="wrap mobile-links">
            <LangSwitch lang={lang} paths={alt} className="lang-switch-mobile" />
            <a href={h} onClick={() => setMobileOpen(false)}>{t.mHome}</a>
            <a href={a("masalar")} onClick={() => setMobileOpen(false)}>{t.mTables}</a>
            <a href={a("salon")} onClick={() => setMobileOpen(false)}>{t.mSalon}</a>
            <a href={a("yorumlar")} onClick={() => setMobileOpen(false)}>{t.mReviews}</a>
            <a href={a("konum")} onClick={() => setMobileOpen(false)}>{t.mLocation}</a>
            {t.mAnnouncements && <a href="/duyurular" onClick={() => setMobileOpen(false)}>{t.mAnnouncements}</a>}
            <a href={livePath(lang)} onClick={() => setMobileOpen(false)}>{t.mLive}</a>
            {tr && <>
              <a href="/kurslar" onClick={() => setMobileOpen(false)}>🎓 Dersler & Kurslar</a>
              <a href="/abonelik" onClick={() => setMobileOpen(false)}>💳 Aylık Abonelik</a>
              <button className="mobile-auth-btn" onClick={() => { setMobileOpen(false); user ? openAccount() : openAuth("giris"); }}>
                <UserRound size={17} /> {user ? "Hesabım" : "Giriş yap / Üye ol"}
              </button>
            </>}
            <a href={waLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-block mobile-book" onClick={() => setMobileOpen(false)}>{t.book}</a>
            <div className="mobile-contact-bar">
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="mobile-contact-btn">
                <Phone size={16} /> {site.phone}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-contact-btn whatsapp"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
