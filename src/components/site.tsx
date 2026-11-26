"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, Menu, Plus, ShoppingBag, X } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { products } from "@/data/products";
import type { Product } from "@/data/types";

type CartItem = { slug: string; quantity: number };
type CartApi = { items: CartItem[]; add: (slug: string) => void; remove: (slug: string) => void; clear: () => void };
const CartContext = createContext<CartApi | null>(null);
const useCart = () => {
  const value = useContext(CartContext);
  if (!value) throw new Error("CartProvider manquant");
  return value;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("rcom-quote-cart") || "[]");
      setItems(Array.isArray(saved) ? saved.filter((item): item is CartItem => typeof item?.slug === "string" && Number.isInteger(item?.quantity) && item.quantity > 0) : []);
    } catch { setItems([]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("rcom-quote-cart", JSON.stringify(items)); }, [items, ready]);
  const api = useMemo<CartApi>(() => ({
    items,
    add: (slug) => setItems((old) => old.some((item) => item.slug === slug) ? old.map((item) => item.slug === slug ? { ...item, quantity: item.quantity + 1 } : item) : [...old, { slug, quantity: 1 }]),
    remove: (slug) => setItems((old) => old.filter((item) => item.slug !== slug)),
    clear: () => setItems([]),
  }), [items]);
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function AddToQuote({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return <button className={`button button-orange ${compact ? "button-small" : ""}`} onClick={() => { add(product.slug); setAdded(true); window.setTimeout(() => setAdded(false), 1800); }}>
    {added ? <><Check size={16} /> Ajouté à ma demande</> : <><Plus size={16} /> Ajouter à ma demande</>}
  </button>;
}

const navItems = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/solutions", label: "Solutions" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { items } = useCart();
  const [open, setOpen] = useState(false);
  const total = items.reduce((sum, item) => sum + item.quantity, 0);
  useEffect(() => setOpen(false), [pathname]);
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Solutions professionnelles · Zone d’intervention à confirmer</span><Link href="/contact">Contacter RCOM <ArrowRight size={13} /></Link></div></div>
    <header className="site-header"><div className="container nav-inner">
      <Link href="/" className="brand" aria-label="RCOM, accueil"><span className="brand-mark">R<span>·</span></span><span className="brand-name">RCOM<small>SOLUTIONS PROFESSIONNELLES</small></span></Link>
      <nav className="desktop-nav" aria-label="Navigation principale">{navItems.map((item) => <Link key={item.href} href={item.href} className={pathname.startsWith(item.href) ? "active" : ""}>{item.label}</Link>)}</nav>
      <div className="nav-actions"><Link href="/devis" className="quote-link"><ShoppingBag size={17} /><span>Ma demande</span><b>{total}</b></Link><Link href="/contact" className="button button-navy nav-cta">Parlons de votre projet <ArrowRight size={15} /></Link><button className="mobile-menu-button" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
    </div>{open && <nav className="mobile-nav" aria-label="Navigation mobile">{navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}<ArrowRight size={16} /></Link>)}<Link href="/devis">Ma demande de devis <span className="mobile-count">{total}</span></Link></nav>}</header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-main">
    <div className="footer-brand"><Link href="/" className="brand brand-light"><span className="brand-mark">R<span>·</span></span><span className="brand-name">RCOM<small>SOLUTIONS PROFESSIONNELLES</small></span></Link><p>Les équipements et solutions qui font avancer vos opérations.</p><Link href="/contact">Formulaire de contact <ArrowRight size={13} /></Link></div>
    <div><h3>Explorer</h3><Link href="/catalogue">Catalogue</Link><Link href="/solutions">Solutions</Link><Link href="/a-propos">À propos</Link></div>
    <div><h3>Nos domaines</h3><Link href="/catalogue?categorie=informatique">Informatique</Link><Link href="/catalogue?categorie=reseaux">Réseaux &amp; télécoms</Link><Link href="/catalogue?categorie=energie">Énergie &amp; solaire</Link><Link href="/catalogue?categorie=securite">Sécurité</Link></div>
    <div className="footer-cta"><span className="eyebrow eyebrow-light">UN PROJET À ÉQUIPER ?</span><h3>Parlons de votre prochain site.</h3><Link className="button button-orange" href="/contact">Demander un échange <ArrowRight size={16} /></Link></div>
  </div><div className="container footer-bottom"><span>© RCOM SARL · Démonstration produit</span><span>Catalogue et marques illustratifs · Aucun prix officiel affiché</span></div></footer>;
}

export function QuoteCartPage() {
  const { items, remove, clear } = useCart();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const chosen = items.map((item) => ({ ...item, product: products.find((p) => p.slug === item.slug) })).filter((item): item is CartItem & { product: Product } => !!item.product);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) { setError("Vérifiez les champs obligatoires avant l’envoi."); return; }
    setError(""); setSent(true); clear();
  }
  if (sent) return <section className="form-success"><span className="success-icon"><Check size={24} /></span><span className="eyebrow">DEMANDE ENREGISTRÉE</span><h2>Merci pour votre demande.</h2><p>Cette démonstration confirme le parcours de demande. Aucun message n’a été transmis à un serveur.</p><Link className="button button-navy" href="/catalogue">Continuer le catalogue <ArrowRight size={16} /></Link></section>;
  return <div className="quote-layout"><section className="quote-items"><div className="section-kicker">VOTRE SÉLECTION</div><h2>Les produits à chiffrer</h2>{chosen.length === 0 ? <div className="empty-state"><ShoppingBag size={28} /><h3>Votre demande est encore vide.</h3><p>Ajoutez des références au catalogue pour préparer une demande unique.</p><Link className="button button-navy" href="/catalogue">Parcourir le catalogue <ArrowRight size={15} /></Link></div> : <div className="quote-list">{chosen.map(({ product, quantity }) => <article className="quote-row" key={product.slug}><div className="quote-thumb" style={{ backgroundImage: `url('${product.images[0].src}')` }} /><div className="quote-row-info"><Link href={`/catalogue/${product.slug}`}>{product.name}</Link><small>{product.reference} · {product.brand}</small><span>Quantité souhaitée : {quantity}</span></div><button className="icon-button remove-button" onClick={() => remove(product.slug)} aria-label={`Retirer ${product.name}`}><X size={17} /></button></article>)}</div>}</section>
    <form className="form-card quote-form" onSubmit={submit}><div className="section-kicker">VOTRE PROJET</div><h2>Transmettre la demande</h2><p className="form-intro">Décrivez votre besoin. Notre équipe pourra qualifier les références avec vous.</p><div className="form-grid"><label>Nom et prénom <input required name="name" autoComplete="name" placeholder="Votre nom" /></label><label>Entreprise <input required name="company" autoComplete="organization" placeholder="Organisation" /></label><label>E-mail professionnel <input required name="email" type="email" autoComplete="email" placeholder="vous@entreprise.com" /></label><label>Téléphone <input name="phone" type="tel" autoComplete="tel" placeholder="+243 ..." /></label><label className="field-full">Sujet<select name="subject" defaultValue="demande-devis"><option value="demande-devis">Demande de devis</option><option value="conseil">Conseil et dimensionnement</option><option value="autre">Autre demande</option></select></label><label className="field-full">Votre contexte<textarea required name="message" rows={4} placeholder="Site, quantité, délai souhaité, contraintes particulières..." /></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-orange form-submit" type="submit">Envoyer la demande <ArrowRight size={16} /></button><small className="form-privacy">Démonstration : le formulaire ne transmet aucune donnée.</small></form>
  </div>;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (!event.currentTarget.reportValidity()) { setError("Vérifiez les champs obligatoires."); return; } setError(""); setSent(true); }
  if (sent) return <div className="inline-success"><Check size={18} /><div><strong>Merci, votre message est prêt.</strong><p>Dans cette démonstration, aucune donnée n’est transmise.</p></div><button onClick={() => setSent(false)}>Nouveau message</button></div>;
  return <form className="contact-form" onSubmit={submit}><div className="form-grid"><label>Nom et prénom<input required name="name" placeholder="Votre nom" /></label><label>Entreprise<input required name="company" placeholder="Organisation" /></label><label>E-mail professionnel<input required name="email" type="email" placeholder="vous@entreprise.com" /></label><label>Téléphone<input name="phone" type="tel" placeholder="+243 ..." /></label><label className="field-full">Sujet<select defaultValue="projet"><option value="projet">Parler d’un projet</option><option value="catalogue">Question sur un produit</option><option value="partenariat">Autre demande</option></select></label><label className="field-full">Votre message<textarea required rows={5} placeholder="Quelques lignes sur votre besoin..." /></label></div>{error && <p className="form-error">{error}</p>}<button className="button button-orange">Envoyer le message <ArrowRight size={16} /></button></form>;
}

export function ProductCatalog({ initialCategory = "toutes" }: { initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState("toutes");
  const visible = products.filter((p) => `${p.name} ${p.reference} ${p.summary} ${p.brand}`.toLowerCase().includes(query.toLowerCase()) && (category === "toutes" || p.category === category) && (brand === "toutes" || p.brand === brand));
  const categories = [{ value: "toutes", label: "Toutes les catégories" }, { value: "informatique", label: "Informatique" }, { value: "reseaux", label: "Réseaux & télécoms" }, { value: "securite", label: "Sécurité" }, { value: "energie", label: "Énergie & solaire" }, { value: "climatisation", label: "Climatisation" }, { value: "mobilier", label: "Mobilier" }];
  const brands = ["toutes", ...Array.from(new Set(products.map((p) => p.brand)))];
  return <><div className="catalog-tools"><label className="search-field"><span className="sr-only">Rechercher un produit</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un équipement ou une référence" /><span>⌕</span></label><label><span className="sr-only">Catégorie</span><select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option value={c.value} key={c.value}>{c.label}</option>)}</select></label><label><span className="sr-only">Marque</span><select value={brand} onChange={(e) => setBrand(e.target.value)}>{brands.map((b) => <option value={b} key={b}>{b === "toutes" ? "Toutes les marques" : b}</option>)}</select></label><span className="result-count">{visible.length} référence{visible.length > 1 ? "s" : ""}</span></div>{visible.length ? <div className="product-grid">{visible.map((product) => <ProductCard key={product.slug} product={product} />)}</div> : <div className="empty-state catalog-empty"><h3>Aucun résultat</h3><p>Essayez une autre recherche ou modifiez les filtres.</p><button className="text-link" onClick={() => { setQuery(""); setCategory("toutes"); setBrand("toutes"); }}>Effacer les filtres <ArrowRight size={15} /></button></div>}</>;
}

export function ProductCard({ product }: { product: Product }) {
  return <article className="product-card"><Link className="product-image" href={`/catalogue/${product.slug}`} style={{ backgroundImage: `url('${product.images[0].src}')` }}><span className="demo-label">EXEMPLE</span><span className="image-arrow"><ArrowRight size={17} /></span></Link><div className="product-card-body"><div className="product-meta"><span>{product.brand}</span><span>{product.reference}</span></div><h3><Link href={`/catalogue/${product.slug}`}>{product.name}</Link></h3><p>{product.summary}</p><div className="product-card-bottom"><Link className="text-link" href={`/catalogue/${product.slug}`}>Voir la fiche <ArrowRight size={14} /></Link><AddToQuote product={product} compact /></div></div></article>;
}

