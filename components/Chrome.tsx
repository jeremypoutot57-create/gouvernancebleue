"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

const NAV = [
  { href: "/instruments", label: "Instruments" },
  { href: "/dossiers", label: "Dossiers" },
  { href: "/notes", label: "Notes" },
  { href: "/radiographie", label: "Radiographie" },
  { href: "/mandats", label: "Mandats" },
  { href: "/croissance", label: "Croissance" },
  { href: "/la-cellule", label: "La Cellule" },
];

export function Header() {
  const path = usePathname();
  return (
    <header>
      <div className="wrap hd">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-paper.png" alt="" width={34} height={38} />
          <span className="b-col"><span className="b-t">GOUVERNANCE</span><span className="b-s">Arras Patrimoine</span></span>
        </Link>
        <nav>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} data-on={path.startsWith(n.href) ? "1" : "0"}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a href={site.contact.telHref} className="hd-line">
          <span className="dot" />
          <span className="t">{site.contact.tel}</span>
        </a>
      </div>
    </header>
  );
}

export function MobileCallbar() {
  return (
    <div className="mobile-callbar">
      <a href="tel:+33759525455" className="mcb-tel">07 59 52 54 55</a>
      <a href="https://cal.com/arras-patrimoine/15min" target="_blank" rel="noopener" className="mcb-cal">15 minutes →</a>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-paper.png" alt="" width={40} height={45} style={{ marginBottom: 18, opacity: 0.92 }} />
            <h4>Arras Patrimoine</h4>
            <p>
              {site.legal.forme} · {site.legal.adresse}
              <br />
              SIREN {site.legal.siren} · {site.legal.rcs}
              <br />
              <a href={site.contact.telHref} style={{ display: "inline", padding: 0 }}>{site.contact.tel}</a>
              {" · "}
              <a href={`mailto:${site.contact.email}`} style={{ display: "inline", padding: 0 }}>{site.contact.email}</a>
            </p>
            <div className="perim-f">
              {site.perimetre.join(" ")}
              <br />
              <span>{site.perimetreNote}</span>
            </div>
          </div>
          <div>
            <h4>Le dossier</h4>
            <Link href="/instruments">Les instruments</Link>
            <Link href="/radiographie">La radiographie</Link>
            <Link href="/mandats">Les mandats</Link>
            <Link href="/croissance">La croissance</Link>
            <Link href="/la-cellule">La Cellule</Link>
            <Link href="/la-carte">La carte</Link>
            <Link href="/dossiers">Les dossiers</Link>
            <Link href="/cabinet">Le cabinet</Link>
          </div>
          <div>
            <h4>Légal</h4>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <a href={site.legal.mediateur.site} target="_blank" rel="noopener">
              Médiation : CM2C
            </a>
            <a href={site.contact.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="ft-b">
          <span>Esse non videri</span>
          <span>© {new Date().getFullYear()} Arras Patrimoine</span>
        </div>
      </div>
    </footer>
  );
}
