"use client";
import { useState, useEffect } from "react";
import { site, masaWhatsApp } from "@/lib/data";
import { Phone, MessageCircle, Menu, X, UserRound, House, CalendarDays, ChevronDown } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export default function Navbar() {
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
        <a href="/" className="brand-logo" aria-label="Ana sayfa">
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
          <div className="brand-text">
            <span className="brand-main">Fethiye Bilardo</span>
            <span className="brand-sub">Akademi</span>
          </div>
          <span className="brand-divider" aria-hidden="true" />
        </a>

        {/* Desktop Links */}
        <nav className="desktop-nav" aria-label="Ana menü">
          <a href="/" className="nav-home" aria-label="Ana sayfa"><House size={20} fill="currentColor" /></a>
          <a href="/#masalar" className="nav-link">Masalar & Fiyat</a>
          <a href="/#salon" className="nav-link">Salon</a>
          <a href="/#yorumlar" className="nav-link">Yorumlar</a>
          <a href="/#konum" className="nav-link">Konum</a>
          <a href="/duyurular" className="nav-link">Duyurular</a>
          <a href="/canli" className="nav-link nav-live"><span className="live-dot" /> Canlı</a>
          <div className="nav-drop">
            <a href="/kurslar" className="nav-link">Dersler <ChevronDown size={15} /></a>
            <div className="nav-drop-menu">
              <a href="/kurslar">Kurslar</a>
              <a href="/abonelik">Aylık Abonelik</a>
              <a href="/kurslar#online">Video Dersler</a>
              <a href="/kurslar#test">Seviye Testi</a>
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          {user ? (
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
          <a href={masaWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn-primary-sm hide-mobile">
            <CalendarDays size={17} /><span>Masa Ayırt</span>
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menüyü aç/kapat"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="mobile-dropdown">
          <div className="wrap mobile-links">
            <a href="/" onClick={() => setMobileOpen(false)}>🏠 Ana Sayfa</a>
            <a href="/#masalar" onClick={() => setMobileOpen(false)}>🎱 Masalar & Fiyat</a>
            <a href="/#salon" onClick={() => setMobileOpen(false)}>🏆 Salon</a>
            <a href="/#yorumlar" onClick={() => setMobileOpen(false)}>⭐ Google Yorumları</a>
            <a href="/#konum" onClick={() => setMobileOpen(false)}>📍 Konum & Yol Tarifi</a>
            <a href="/duyurular" onClick={() => setMobileOpen(false)}>📣 Duyurular</a>
            <a href="/canli" onClick={() => setMobileOpen(false)}>🔴 Canlı Yayın</a>
            <a href="/kurslar" onClick={() => setMobileOpen(false)}>🎓 Dersler & Kurslar</a>
            <a href="/abonelik" onClick={() => setMobileOpen(false)}>💳 Aylık Abonelik</a>
            <button className="mobile-auth-btn" onClick={() => { setMobileOpen(false); user ? openAccount() : openAuth("giris"); }}>
              <UserRound size={17} /> {user ? "Hesabım" : "Giriş yap / Üye ol"}
            </button>
            <a href={masaWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-block mobile-book" onClick={() => setMobileOpen(false)}>Masa Ayırt</a>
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
