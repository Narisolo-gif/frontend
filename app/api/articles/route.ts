// app/api/articles/route.ts
import { NextResponse } from "next/server";

// Simulation de base de données ou d'appel externe
const articles = [
  { id: 1, title: "Next.js 15 est sorti", content: "Découvrez les nouveautés..." },
  { id: 2, title: "Tailwind v4", content: "Configuration simplifiée..." },
  { id: 3, title: "React 19 Beta", content: "Nouvelles fonctionnalités à tester..." },
];

export async function GET() {
  return NextResponse.json(articles);
}
