import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() { return <main className="not-found"><span className="eyebrow">PAGE INTROUVABLE</span><h1>Cette page n’existe pas.</h1><p>La ressource demandée a peut-être été déplacée ou n’est plus disponible.</p><Link className="button button-navy" href="/"><ArrowLeft size={16} /> Retour à l’accueil</Link></main>; }
