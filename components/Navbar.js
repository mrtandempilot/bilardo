"use client";
import { useState, useEffect } from "react";
import { site, masaWhatsApp } from "@/lib/data";
import { Phone, MessageCircle, Menu, X, UserRound } from "lucide-react";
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
          <div className="logo-ball-icon">
            <span className="logo-cue-ring"></span>
            <span className="logo-dot"></span>
          </div>
          <div className="brand-text">
            <span className="brand-main">Fethiye Bilardo</span>
            <span className="brand-sub">Akademi & Masterclass</span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="desktop-nav" aria-label="Ana menü">
          <a href="/#masalar" className="nav-link">Masalar & Fiyat</a>
          <a href="/#salon" className="nav-link">Salon</a>
          <a href="/#yorumlar" className="nav-link">Yorumlar</a>
          <a href="/#konum" className="nav-link">Konum</a>
          <a href="/kurslar" className="nav-link">Dersler</a>
          <a href="/abonelik" className="nav-link">Abonelik</a>
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          <a
            href={masaWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-sm"
            title="WhatsApp ile Hızlı Mesaj"
          >
            <MessageCircle size={17} />
            <span className="hide-mobile">WhatsApp</span>
          </a>
          {user ? (
            <button className="btn-account" onClick={openAccount} title="Hesabım">
              <span className={`account-avatar ${aktifAbone ? "vip" : ""}`}>{initial}</span>
              <span className="hide-mobile">Hesabım</span>
            </button>
          ) : (
            <button className="btn-login" onClick={() => openAuth("giris")}>
              <UserRound size={17} />
              <span className="hide-mobile">Giriş yap</span>
            </button>
          )}
          <a href={masaWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn-primary-sm hide-mobile">
            <span>Masa Ayırt</span>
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
            <a href="/#masalar" onClick={() => setMobileOpen(false)}>🎱 Masalar & Fiyat</a>
            <a href="/#salon" onClick={() => setMobileOpen(false)}>🏆 Salon</a>
            <a href="/#yorumlar" onClick={() => setMobileOpen(false)}>⭐ Google Yorumları</a>
            <a href="/#konum" onClick={() => setMobileOpen(false)}>📍 Konum & Yol Tarifi</a>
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
