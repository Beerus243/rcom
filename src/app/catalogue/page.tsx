import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageSearch } from "lucide-react";
import { ProductCatalog } from "@/components/site";

export const metadata: Metadata = { title: "Catalogue", description: "Parcourez les exemples de produits RCOM par domaine, marque et référence." };

async function CatalogueResults({ searchParams }: { searchParams: PageProps<"/catalogue">["searchParams"] }) {
  const params = await searchParams;
  const initialCategory = Array.isArray(params.categorie) ? params.categorie[0] : params.categorie;
  return <ProductCatalog initialCategory={initialCategory || "toutes"} />;
}

export default function CataloguePage({ searchParams }: PageProps<"/catalogue">) {
  return <main><section className="page-hero page-hero-light"><div className="container"><div className="breadcrumb"><a href="/">Accueil</a><span>/</span><span>Catalogue</span></div><span className="eyebrow">ÉQUIPEMENTS PROFESSIONNELS</span><div className="page-title-row"><div><h1>Catalogue</h1><p>Explorez les références de démonstration et préparez une demande adaptée à votre projet.</p></div><span className="page-icon"><PackageSearch size={23} /></span></div><div className="catalog-warning"><span>À SAVOIR</span><p>Produits, marques et caractéristiques fictifs — présentés pour démontrer le parcours de sélection. Demandez une proposition selon votre besoin réel.</p></div></div></section><section className="section catalog-section"><div className="container"><Suspense fallback={<div className="catalog-loading">Chargement du catalogue…</div>}><CatalogueResults searchParams={searchParams} /></Suspense></div></section></main>;
}
