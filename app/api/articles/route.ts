// app/api/articles/route.ts
import { NextResponse } from "next/server";

// Simulation de base de données ou d'appel externe
const articles = [
  { id: 1, title: "Next.js 15 est sorti", date :"19 septembre 2025", content: "La nouvelle version Next.js 15 vient d’être publiée, apportant une série d’améliorations significatives pour les développeurs. Cette mise à jour met l’accent sur la performance, la simplification de l’expérience développeur et une meilleure intégration avec l’écosystème React. Parmi les nouveautés phares, on retrouve une gestion plus fluide du rendu côté serveur, une optimisation avancée du streaming des pages et un support renforcé des composants serveur." },
  { id: 2, title: "Tailwind v4", date :"20 septembre 2025", content: "La nouvelle version Next.js 15 vient d’être publiée, apportant une série d’améliorations significatives pour les développeurs. " },
  { id: 3, title: "React 19 Beta",date :"21 septembre 2025", content: "La nouvelle version Next.js 15 vient d’être publiée, apportant une série d’améliorations significatives pour les développeurs. " },
];

export async function GET() {
  return NextResponse.json(articles);
}
