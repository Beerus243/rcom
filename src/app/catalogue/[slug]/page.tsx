import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, FileText } from "lucide-react";
import { notFound } from "next/navigation";
import { AddToQuote, ProductCard } from "@/components/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export async function generateMetadata({ params }: PageProps<"/catalogue/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return { title: product?.name ?? "Produit introuvable", description: product?.summary };
}

export default async function ProductPage({ params }: PageProps<"/catalogue/[slug]">) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const category = categories.find((item) => item.slug === product.category);
  const related = products.filter((item) => item.slug !== slug && item.category === product.category).slice(0, 2);
  return <main><section className="product-detail container"><div className="breadcrumb"><Link href="/">Accueil</Link><span>/</span><Link href="/catalogue">Catalogue</Link><span>/</span><span>{product.name}</span></div><div className="detail-grid"><div className="detail-image" style={{ backgroundImage: `url('${product.images[0].src}')` }}><span className="demo-label">PRODUIT DE DÉMONSTRATION</span></div><div className="detail-copy"><span className="eyebrow">{category?.name ?? "ÉQUIPEMENT"}</span><div className="detail-brand">{product.brand} <span>·</span> Réf. {product.reference}</div><h1>{product.name}</h1><p className="detail-lead">{product.summary}</p><p>{product.description}</p><div className="detail-assurance"><Check size={16} /><span>Une référence fictive, proposée à titre d’exemple. Disponibilité et configuration à confirmer.</span></div><div className="detail-actions"><AddToQuote product={product} /><Link className="text-link" href="/devis">Voir ma demande <ArrowRight size={15} /></Link></div><div className="detail-meta"><span><FileText size={15} /> Référence</span><strong>{product.reference}</strong><span>Marque</span><strong>{product.brand} <small>(illustrative)</small></strong></div></div></div><div className="spec-section"><div><span className="eyebrow">APERÇU TECHNIQUE</span><h2>Caractéristiques</h2><p>Les éléments ci-dessous décrivent une configuration indicative.</p></div><dl className="spec-list">{product.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl></div>{product.usages.length > 0 && <div className="usage-tags"><span>ENVIRONNEMENTS INDICATIFS</span>{product.usages.map((usage) => <b key={usage}>{usage}</b>)}</div>}</section>{related.length > 0 && <section className="section related-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">DANS LA MÊME FAMILLE</span><h2>À découvrir également</h2></div><Link href="/catalogue" className="text-link">Tout le catalogue <ArrowRight size={15} /></Link></div><div className="product-grid">{related.map((item) => <ProductCard key={item.slug} product={item} />)}</div></div></section>}<section className="detail-back"><div className="container"><Link href="/catalogue"><ArrowLeft size={15} /> Retour au catalogue</Link></div></section></main>;
}
