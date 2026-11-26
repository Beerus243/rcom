import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { QuoteCartPage } from "@/components/site";

export const metadata: Metadata = { title: "Ma demande de devis", description: "Préparez une demande de devis RCOM à partir du catalogue de démonstration." };

export default function QuotePage() {
  return <main><section className="page-hero page-hero-light quote-hero"><div className="container"><div className="breadcrumb"><Link href="/">Accueil</Link><span>/</span><span>Ma demande</span></div><span className="eyebrow">UNE DEMANDE, PLUSIEURS RÉFÉRENCES</span><h1>Votre demande de devis.</h1><p>Sélectionnez les équipements à inclure et partagez le contexte de votre projet.</p><Link href="/catalogue" className="back-catalog"><ArrowLeft size={14} /> Ajouter des produits</Link></div></section><section className="section quote-section"><div className="container"><QuoteCartPage /></div></section></main>;
}
