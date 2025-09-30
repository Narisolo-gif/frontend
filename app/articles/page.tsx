// app/articles/page.tsx
import ArticleCard from "@/components/articles/ArticleCard";

async function getArticles() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/articles`, {
        cache: "no-store", // Pas de cache pour toujours avoir des données fraîches
    });
    if (!res.ok) throw new Error("Erreur lors du chargement des articles");
    return res.json();
}

export default async function ArticlesPage() {
    const articles = await getArticles();
    // ...existing code...
    return (
        <main className="max-w-4xl mx-auto p-6">
            <div className="container-fluid">
                <h1 className="font-bold">📰 Liste des articles</h1>
                {/* Section de filtre */}
                <div className="row filtre mb-6">
                    <div className="col-md-4 mb-2 mb-md-0">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Recherche..."
                            name="search"
                        />
                        <i className="bi bi-search"></i>
                    </div>
                    <div className="col-md-3 mb-2 mb-md-0">
                        <input
                            type="date"
                            className="form-control"
                            name="dateDebut"
                            placeholder="Date début"
                        />
                    </div>
                    <div className="col-md-3">
                        <input
                            type="date"
                            className="form-control"
                            name="dateFin"
                            placeholder="Date fin"
                        />
                    </div>
                </div>
                {/* Liste des articles */}
                <div className="row">
                    {articles.map((article: any) => (
                        <div key={article.id} className="col-sm-12 col-md-6 col-lg-6 col-xl-4 d-flex">
                            <ArticleCard article={article} />
                        </div>
                    ))}
                </div>
            </div>

        </main>
    );
    // ...existing code...
}
