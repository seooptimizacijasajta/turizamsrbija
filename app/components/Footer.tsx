"use client";
import Link from "next/link";
import PaymentBadges from "./PaymentBadges";
import { useLang } from "@/lib/i18n";
import { sectionPath, infoPath, voucherPath, marketingPath, hostGuidePath } from "@/lib/slug";
import { dealsPath } from "@/lib/deals";
import { recnikPath } from "@/lib/recnik";
import { weatherPath } from "@/lib/weather";
import { catsIndexPath } from "@/lib/blogCategories";
import { nekretnineIndexPath } from "@/lib/nekretnine";
import { letovanjePath, zimovanjePath } from "@/lib/sezona";
import { gdeNaOdmorPath } from "@/lib/gdenaodmor";
import { amenityPath } from "@/lib/amenities";
import { pijacaPath } from "@/lib/pijaca";
import { firmeIndexPath } from "@/lib/firme";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  const { lang, t } = useLang();
  const col = (title: string, items: [string, string][]) => (
    <div>
      <h4>{title}</h4>
      {items.map(([label, href]) => (<Link key={label} href={href}>{label}</Link>))}
    </div>
  );
  return (
    <footer className="site-footer">
      <div className="container">
        <NewsletterForm />
        <div className="footer-grid">
          <div>
            <div className="footer-brand"><span className="mark">★</span> TurizamSrbija</div>
            <p style={{ maxWidth: 340, color: "#bfe0d3", fontSize: ".92rem" }}>{t("foot_about")}</p>
            <div style={{ display: "flex", gap: 16, marginTop: 14, fontWeight: 600 }}>
              <a href="https://www.instagram.com/turizamsrbija_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
              <a href="https://www.facebook.com/profile.php?id=61591282649462" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>
            </div>
          </div>
          {col(t("foot_explore"), [
            [t("nav_mountains"), sectionPath("mountain", lang)],
            [t("nav_lakes"), sectionPath("lake", lang)],
            [t("nav_rivers"), sectionPath("river", lang)],
            [t("nav_monasteries"), sectionPath("monastery", lang)],
            [t("nav_spas"), sectionPath("spa", lang)],
            [t("nav_ethno"), sectionPath("ethno", lang)],
            [t("nav_stays"), sectionPath("stay", lang)],
            [lang === "sr" ? "Gde na odmor?" : lang === "de" ? "Wohin in den Urlaub?" : "Where to go?", gdeNaOdmorPath(lang)],
            [lang === "sr" ? "☀️ Letovanje" : lang === "de" ? "☀️ Sommerurlaub" : "☀️ Summer", letovanjePath(lang)],
            [lang === "sr" ? "❄️ Zimovanje" : lang === "de" ? "❄️ Winterurlaub" : "❄️ Winter", zimovanjePath(lang)],
            [lang === "sr" ? "🌤️ Vremenska prognoza" : lang === "de" ? "🌤️ Wetter" : "🌤️ Weather", weatherPath(lang)],
            [lang === "sr" ? "🌍 Inostranstvo i teme" : lang === "de" ? "🌍 Ausland & Themen" : "🌍 Abroad & topics", catsIndexPath(lang)],
          ])}
          {col(t("foot_company"), [
            [lang === "sr" ? "🔥 Akcije i popusti" : lang === "de" ? "🔥 Angebote" : "🔥 Deals", dealsPath(lang)],
            [t("nav_pijaca"), pijacaPath(lang)],
            [t("nav_firme"), firmeIndexPath(lang)],
            [lang === "sr" ? "Nekretnine" : lang === "de" ? "Immobilien" : "Real estate", nekretnineIndexPath(lang)],
            [t("nav_vauceri"), voucherPath(lang)],
            [t("nav_marketing"), marketingPath(lang)],
            [t("nav_hostguide"), hostGuidePath(lang)],
            ["FAQ", infoPath("faq", lang)],
            [lang === "sr" ? "Utisci korisnika" : lang === "de" ? "Erfahrungen" : "Reviews", lang === "sr" ? "/utisci-korisnika" : lang === "de" ? "/de/erfahrungen" : "/en/reviews"],
            [lang === "sr" ? "Rečnik turizma" : lang === "de" ? "Tourismus-Glossar" : "Tourism glossary", recnikPath(lang)],
          ])}
          {col(lang === "sr" ? "Informacije" : lang === "de" ? "Informationen" : "Information", [
            [t("foot_about_link"), infoPath("about", lang)],
            [t("foot_contact"), infoPath("contact", lang)],
            [t("foot_terms"), infoPath("terms", lang)],
            [t("foot_privacy"), infoPath("privacy", lang)],
          ])}
        </div>
        <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 14px", fontSize: ".85rem", color: "#bfe0d3" }}>
          <span style={{ opacity: 0.7 }}>{lang === "sr" ? "Po pogodnosti:" : lang === "de" ? "Nach Ausstattung:" : "By amenity:"}</span>
          <Link href={amenityPath("vouchers", lang)}>{lang === "sr" ? "Prima vaučere" : lang === "de" ? "Akzeptiert Gutscheine" : "Accepts vouchers"}</Link>
          <Link href={amenityPath("pool", lang)}>{lang === "sr" ? "Sa bazenom" : lang === "de" ? "Mit Pool" : "With pool"}</Link>
          <Link href={amenityPath("pet", lang)}>{lang === "sr" ? "Pet friendly" : lang === "de" ? "Haustierfreundlich" : "Pet friendly"}</Link>
          <Link href={amenityPath("kids", lang)}>{lang === "sr" ? "Za porodice sa decom" : lang === "de" ? "Familienfreundlich" : "Family friendly"}</Link>
          <Link href={amenityPath("wellness", lang)}>{lang === "sr" ? "Sa wellness sadržajem" : lang === "de" ? "Mit Wellness" : "With wellness"}</Link>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.12)", marginTop: 24, paddingTop: 18, display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 300px", minWidth: 260 }}><PaymentBadges compact /></div>
          <div style={{ flex: "1 1 360px" }}>
            <div style={{ fontWeight: 700, marginBottom: 10, textAlign: "center" }}>{lang === "de" ? "Partner" : lang === "en" ? "Partners" : "Partneri"}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 8 }}>
              {[
                { t: "Banja Vrujci", s: "banja-vrujci.net", href: "https://banja-vrujci.net", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
      { t: "Banja Vrujci apartmani", s: "banjavrujci.info", href: "https://www.banjavrujci.info", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
                { t: "Izrada sajta", s: "izradasajta.rs", href: "https://www.izradasajta.rs", g: "linear-gradient(135deg,#2563eb,#7c3aed)", e: "🖥️" },
                { t: "SEO Hosting", s: "seohosting.rs", href: "https://seohosting.rs", g: "linear-gradient(135deg,#f59e0b,#ef4444)", e: "🚀" },
                { t: "Optimizacija sajta", s: "optimizacijasajta.org", href: "https://www.optimizacijasajta.org", g: "linear-gradient(135deg,#06b6d4,#3b82f6)", e: "📈" },
                { t: "Mionica", s: "mionica.eu", href: "https://mionica.eu", g: "linear-gradient(135deg,#84cc16,#16a34a)", e: "🌄" },
      { t: "Divčibare smeštaj", s: "divcibare.org.rs", href: "https://www.divcibare.org.rs", g: "linear-gradient(135deg,#16a34a,#0ea5a4)", e: "🌲" },
      { t: "Banja Vrujci smeštaj", s: "banja-vrujci.org", href: "https://www.banja-vrujci.org", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
      { t: "Banja Vrujci privatni smeštaj", s: "banja-vrujci.net", href: "https://www.banja-vrujci.net", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
      { t: "Vrujci", s: "banja-vrujci.co.rs", href: "https://www.banja-vrujci.co.rs", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
      { t: "Vrujci Banja", s: "vrujci.org", href: "https://www.vrujci.org", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
      { t: "Banja Vrujci Srbija", s: "banjavrujci.eu", href: "https://www.banjavrujci.eu", g: "linear-gradient(135deg,#0ea5a4,#14b86a)", e: "♨️" },
              ].map((p) => (
                <a key={p.href} href={p.href} target="_blank" rel="noopener" className="partner-banner"
                  style={{ background: p.g }}>
                  <span className="partner-banner-icon" aria-hidden="true">{p.e}</span>
                  <span style={{ fontWeight: 800, fontSize: ".95rem" }}>{p.t}</span>
                  <span style={{ display: "block", fontSize: ".74rem", opacity: .92, marginTop: 2 }}>{p.s}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} turizamsrbija.com — {t("foot_rights")}</span>
          <span>Beograd · Srbija</span>
        </div>
        <div style={{ textAlign: "center", marginTop: 10, fontSize: ".82rem", opacity: .72 }}>
          <a href="https://www.izradasajta.rs" target="_blank" rel="noopener">Izrada sajta</a>
          {" i "}
          <a href="https://www.optimizacijasajta.org" target="_blank" rel="noopener">SEO optimizacija</a>
          {" od "}
          <a href="https://seohosting.rs" target="_blank" rel="noopener">najjeftiniji hosting u Srbiji</a>
        </div>
      </div>
    </footer>
  );
}
