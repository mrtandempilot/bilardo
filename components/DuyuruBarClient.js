"use client";
import { useEffect, useState } from "react";
import { Megaphone, ChevronRight, X } from "lucide-react";

// Sabit duyuru şeridi: kapatılırsa aynı duyuru o ziyaretçiye bir daha gösterilmez
export default function DuyuruBarClient({ id, baslik }) {
  const [gizli, setGizli] = useState(false);
  const key = "duyuru-kapali";

  useEffect(() => {
    try { if (localStorage.getItem(key) === String(id)) setGizli(true); } catch {}
  }, [id]);

  function kapat() {
    setGizli(true);
    try { localStorage.setItem(key, String(id)); } catch {}
  }

  return (
    <div className="duyuru-bar" hidden={gizli} role="region" aria-label="Duyuru">
      <a href="/duyurular" className="db-link">
        <span className="db-icon"><Megaphone size={15} /></span>
        <span className="db-text">{baslik}</span>
        <span className="db-more">Detaylar <ChevronRight size={14} /></span>
      </a>
      <button type="button" className="db-close" onClick={kapat} aria-label="Duyuruyu kapat"><X size={16} /></button>
    </div>
  );
}
