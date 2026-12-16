// Herhangi bir bölümden (kurs kartı, abonelik, seviye testi) rezervasyon formuna paket aktarır.
// Sayfada form yoksa paketi hatırlayıp Dersler sayfasındaki forma gider.
export function pickPackage(label) {
  if (typeof window === "undefined") return;
  const form = document.getElementById("rezervasyon");
  if (!form) {
    try { sessionStorage.setItem("paket", label); } catch {}
    window.location.href = "/kurslar#rezervasyon";
    return;
  }
  window.dispatchEvent(new CustomEvent("paket-sec", { detail: label }));
  form.scrollIntoView({ behavior: "smooth" });
}
