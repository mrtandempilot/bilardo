import { Phone, MessageCircle, MapPin, Mail, Camera } from "lucide-react";
import { site } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <strong className="foot-brand">{site.name}</strong>
          <p>{site.tagline}</p>
          <p>4 Amerikan ve 4 adet 3 bant masa · masa saati {site.tableHourly} TL. Birebir bilardo dersi de veriyoruz.</p>
          <p className="foot-social">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Camera size={16} /> @fethiyebilardoakademi</a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.2H8v3.6h2.6V22H14v-9.9h2.7l.4-3.6H14Z" /></svg> Facebook
            </a>
          </p>
        </div>
        <div>
          <h4>İletişim</h4>
          <p><Phone size={15} /> <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}>{site.phone}</a></p>
          <p><MessageCircle size={15} /> <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
          <p><Mail size={15} /> <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <div>
          <h4>Adres</h4>
          <p><MapPin size={15} /> <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address}</a></p>
          <p>{site.workingHours}</p>
        </div>
      </div>
      <div className="wrap foot-bottom">© {year} {site.name} · <a href="/gizlilik">Gizlilik politikası</a></div>

      <a className="wa-float" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp’tan yaz">
        <MessageCircle size={26} />
      </a>
    </footer>
  );
}
