"use client";
import { useEffect, useState } from "react";
import { Megaphone, ChevronRight, X } from "lucide-react";

const SURE = 5000; // her duyuru 5 sn görünür

// Sabit duyurular peş peşe kayar. Kapatılırsa aynı duyuru seti o ziyaretçiye tekrar gösterilmez;
// yeni bir duyuru sabitlenince şerit yeniden çıkar.
export default function DuyuruBarClient({ items }) {
  const [gizli, setGizli] = useState(false);
  const [i, setI] = useState(0);
  const [dur, setDur] = useState(false);
  const key = "duyuru-kapali";
  const imza = items.map((d) => d.id).join(",");

  useEffect(() => {
    try { if (localStorage.getItem(key) === imza) setGizli(true); } catch {}
  }, [imza]);

  useEffect(() => {
    if (items.length < 2 || dur || gizli) return;
    const t = setInterval(() => setI((x) => (x + 1) % items.length), SURE);
    return () => clearInterval(t);
  }, [items.length, dur, gizli]);

  function kapat() {
    setGizli(true);
    try { localStorage.setItem(key, imza); } catch {}
  }

  return (
    <div className="duyuru-bar" hidden={gizli} role="region" aria-label="Duyurular"
      onMouseEnter={() => setDur(true)} onMouseLeave={() => setDur(false)}>
      <a href="/duyurular" className="db-link">
        <span className="db-icon"><Megaphone size={15} /></span>
        <span className="db-viewport" aria-live="polite">
          <span className="db-track" style={{ transform: `translateY(-${i * 1.4}em)` }}>
            {items.map((d, n) => (
              <span key={d.id} className="db-text" aria-hidden={n !== i ? "true" : undefined}>{d.baslik}</span>
            ))}
          </span>
        </span>
        {items.length > 1 && <span className="db-count">{i + 1}/{items.length}</span>}
        <span className="db-more">Detaylar <ChevronRight size={14} /></span>
      </a>
      <button type="button" className="db-close" onClick={kapat} aria-label="Duyuruları kapat"><X size={16} /></button>
    </div>
  );
}
