"use client";
import { useState, useEffect } from "react";
import ArticleCard from "@/components/articles/ArticleCard";

async function getArticles() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/articles`, {
        cache: "no-store",
    });
    if (!res.ok) throw new Error("Erreur lors du chargement des articles");
    return res.json();
}

export default function ArticlesPage() {
    const [articles, setArticles] = useState<any[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const articlesPerPage = 3;

    useEffect(() => {
        getArticles().then(setArticles);
    }, []);

    const totalPages = Math.ceil(articles.length / articlesPerPage);
    const startIdx = (currentPage - 1) * articlesPerPage;
    const paginatedArticles = articles.slice(startIdx, startIdx + articlesPerPage);

    // state pour le chat
    const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages((prev) => [...prev, { sender: "user", text: input }]);
        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "Réponse du chatbot 🤖" },
            ]);
        }, 800);
        setInput("");
    };

    return (
        <main className="container-fluid p-5">
            <h1 className="titre">📰 Liste des articles</h1>

            <div className="row">
                {/* Colonne principale */}
                <div className="col-md-8">
                    {/* Filtre */}
                    <div className="row filtre mb-4">
                        <div className="col-md-8 mb-2 mb-md-0">
                            <div className="input-group">
                                <input
                                    key="search-input"
                                    type="text"
                                    className="form-control"
                                    placeholder="Recherche..."
                                    name="search"
                                />
                                <button className="btn search-btn" type="button">
                                    <i className="bi bi-search"></i>
                                </button>
                            </div>
                        </div>
                        <div className="col-md-4 mb-2 mb-md-0">
                            <button className="btn sort-btn w-100" type="button">
                                <i className="bi bi-sort-up"></i> Trier
                            </button>
                        </div>
                    </div>

                    {/* Liste des articles */}
                    <div className="row">
                        {paginatedArticles.map((article: any) => (
                            <div key={article.id} className="col-12 d-flex mb-4">
                                <ArticleCard article={article} />
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="d-flex justify-content-center align-items-center my-4 gap-2">
                        <button
                            className="btn btn-search-btn"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            Précédent
                        </button>
                        <span>
                            Page {currentPage} / {totalPages}
                        </span>
                        <button
                            className="btn search-btn"
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            Suivant
                        </button>
                    </div>
                </div>

                {/* Sidebar chat */}
                <div className="col-md-4">
                    <div className="border rounded p-3 gris-clair" style={{ height: "100%" }}>
                        <h5 className="mb-3">💬 Chatbot</h5>
                        <div
                            className="mb-3 p-2 border rounded bg-white"
                            style={{ height: 250, overflowY: "auto", backgroundColor: "#f8f9fa" }}
                        >
                            {messages.length === 0 && (
                                <p className="text-muted">Démarre la conversation…</p>
                            )}
                            {messages.map((msg, i) => (
                                <div
                                    key={i}
                                    className={msg.sender === "user" ? "text-end" : "text-start"}
                                >
                                    <span
                                        className={
                                            msg.sender === "user"
                                                ? "badge bg-primary text-white"
                                                : "badge bg-secondary"
                                        }
                                    >
                                        {msg.text}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="input-group">
                            <div className="input-group">
                                <textarea
                                    className="form-control"
                                    rows={2}
                                    value={input}
                                    placeholder="Écris un message..."
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())}
                                />
                                <button className="btn btn-send" onClick={handleSend}>
                                    <i className="bi bi-send"></i>
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
