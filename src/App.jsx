import { site } from "./data/site";
import "./styles/global.css";

function applyTheme() {
  return {
    "--color-primary": site.theme.colors.primary,
    "--color-secondary": site.theme.colors.secondary,
    "--color-background": site.theme.colors.background,
    "--color-light": site.theme.colors.lightBackground,
    "--color-text": site.theme.colors.text,
    "--color-muted": site.theme.colors.mutedText,
    "--font-heading": site.theme.fonts.heading,
    "--font-body": site.theme.fonts.body,
    "--radius": site.theme.borderRadius
  };
}

export default function App() {
  return <main style={applyTheme()}>
    <header className="nav"><strong>{site.businessName}</strong><a href="#kontakt">Kontakt</a></header>
    <section className="hero">
      <div><p className="eyebrow">{site.hero.label}</p><h1>{site.hero.title}</h1><p>{site.hero.subtitle}</p><div className="actions"><a className="btn" href="#kontakt">{site.hero.primaryButton}</a><a className="btn secondary" href="#usluge">{site.hero.secondaryButton}</a></div></div>
      <img src={site.hero.image} alt="Ilustracija" />
    </section>
    <section id="usluge"><p className="eyebrow">Usluge</p><h2>Što nudimo</h2><div className="grid">{site.services.map((s) => <article className="card" key={s.title}><h3>{s.title}</h3><p>{s.description}</p></article>)}</div></section>
    <section className="split"><div><p className="eyebrow">Prednosti</p><h2>Zašto ova struktura radi</h2></div><ul>{site.benefits.map((b) => <li key={b}>{b}</li>)}</ul></section>
    <section><p className="eyebrow">Galerija</p><h2>Fotografije / radovi</h2><div className="gallery">{site.gallery.map((img, i) => <img src={img} alt={`Primjer ${i+1}`} key={img} />)}</div></section>
    <section><p className="eyebrow">Proces</p><h2>Kako ide izrada</h2><div className="grid">{site.process.map((p) => <article className="card" key={p.step}><span className="badge">{p.step}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div></section>
    <section id="kontakt" className="contact"><p className="eyebrow">Kontakt</p><h2>{site.contact.cta}</h2><p>{site.contact.phone} · {site.contact.email}</p><p>{site.contact.workingArea}</p><form><input placeholder="Ime i prezime" /><input placeholder="Email" /><textarea placeholder="Poruka" /><button className="btn" type="button">Pošalji upit</button></form></section>
    <footer>© {new Date().getFullYear()} {site.businessName}</footer>
  </main>;
}
