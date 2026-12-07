import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/authContext";
import { API_URL } from "../config";
import axios from "axios";

const Community = () => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();
    const [topic, setTopic] = useState("");
    const [content, setContent] = useState("");
    const [anonymous, setAnonymous] = useState(false);
    const [discussions, setDiscussions] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [commentText, setCommentText] = useState({});
    const [openComments, setOpenComments] = useState({});

    useEffect(() => {
        if (!loading && user) {
            fetchDiscussions();
        }
    }, [user, loading, currentPage]);

    if (loading) return <p>Loading...</p>;

    const fetchDiscussions = async () => {
        try {
            const response = await fetch(`${API_URL}/api/discussions?page=${currentPage}&limit=3`);
            if (!response.ok) throw new Error("Failed to fetch discussions");

            const data = await response.json();
            setDiscussions(data.discussions || []);
            setTotalPages(data.totalPages || 1);
        } catch (error) {
            console.error("Error fetching discussions:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        if (!token) {
            alert("You must be logged in to post a discussion.");
            navigate("/account");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/discussions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({ topic, content, anonymous }),
            });

            if (!response.ok) throw new Error("Failed to create discussion");

                        setTopic("");
            setContent("");
            setAnonymous(false);
            fetchDiscussions();
        } catch (error) {
            alert(error.message);
        }
    };

    const handleDeleteDiscussion = async (discussionId) => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`${API_URL}/api/discussions/${discussionId}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` },
            });

            if (!response.ok) throw new Error("Failed to delete discussion");

            fetchDiscussions();
        } catch (error) {
            console.error("Error deleting discussion:", error);
        }
    };

    const deleteReply = async (discussionId, replyId) => {
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`${API_URL}/api/discussions/${discussionId}/reply/${replyId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
    
            // ✅ Remove the reply from the local state
            setDiscussions(prevDiscussions =>
                prevDiscussions.map(discussion =>
                    discussion._id === discussionId
                        ? { ...discussion, replies: discussion.replies.filter(r => r._id !== replyId) }
                        : discussion
                )
            );
        } catch (error) {
            console.error("Error deleting reply:", error.response?.data || error);
            alert(error.response?.data?.message || "Failed to delete reply.");
        }
    };
    

    const handleLike = async (discussionId) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                alert("You must be logged in to like a discussion.");
                return;
            }

            const response = await fetch(`${API_URL}/api/discussions/${discussionId}/like`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` },
            });

            if (!response.ok) throw new Error("Failed to like/unlike discussion");

            fetchDiscussions();
        } catch (error) {
            console.error("Error liking discussion:", error);
        }
    };

    const handleCommentSubmit = async (discussionId) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                alert("You must be logged in to comment.");
                return;
            }

            if (!commentText[discussionId]) {
                alert("Comment cannot be empty.");
                return;
            }

            const response = await fetch(`${API_URL}/api/discussions/${discussionId}/reply`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({ content: commentText[discussionId] }),
            });

            if (!response.ok) throw new Error("Failed to post comment");

            setCommentText({ ...commentText, [discussionId]: "" });
            fetchDiscussions();
        } catch (error) {
            console.error("Error posting comment:", error);
        }
    };

    const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();

    return (
        <main className="community">
            <div className="container stack-lg">
                <header className="section__head">
                    <div className="stack">
                        <p className="eyebrow eyebrow--rose">Community</p>
                        <h1 className="h2">Messy thoughts<br /><em>welcome here.</em></h1>
                    </div>
                    <p className="lead">Ask, share and reply. Be kind: everyone here is figuring out their body too.</p>
                </header>

                <div className="community__grid">
                    <section className="community__posts" aria-label="Discussions">
                        {discussions.length === 0 && (
                            <div className="card"><p className="muted">No posts yet. Start the first conversation.</p></div>
                        )}
                        {discussions.map((discussion) => {
                            const author = discussion.anonymous ? "Anonymous" : discussion.user?.name || "Unknown user";
                            const isOpen = !!openComments[discussion._id];
                            return (
                                <article key={discussion._id} className="post card">
                                    <header className="post__head">
                                        <span className="avatar" aria-hidden="true">{discussion.anonymous ? "?" : initial(author)}</span>
                                        <span className="post__author">{author}</span>
                                        {discussion.user?._id === user?.id && (
                                            <button className="icon-button" aria-label="Delete post" onClick={() => handleDeleteDiscussion(discussion._id)}>
                                                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                                            </button>
                                        )}
                                    </header>
                                    <h2 className="post__title">{discussion.topic}</h2>
                                    <p className="post__text">{discussion.content}</p>
                                    <footer className="post__foot">
                                        <button className="post__action" onClick={() => handleLike(discussion._id)} aria-label="Like">
                                            <svg width="18" height="18" viewBox="0 0 44 44" aria-hidden="true"><path d="M22 36S7 27 7 17a7 7 0 0 1 15-3 7 7 0 0 1 15 3c0 10-15 19-15 19z" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
                                            {discussion.likes || 0}
                                        </button>
                                        <button
                                            className="post__action"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenComments((prev) => ({ ...prev, [discussion._id]: !prev[discussion._id] }))}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                                            {discussion.replies?.length || 0} {discussion.replies?.length === 1 ? "reply" : "replies"}
                                        </button>
                                    </footer>

                                    {isOpen && (
                                        <div className="replies">
                                            {discussion.replies?.map((reply) => (
                                                <div key={reply._id} className="reply">
                                                    <span className="avatar avatar--sm" aria-hidden="true">{initial(reply.name)}</span>
                                                    <p><b>{reply.name}</b> {reply.content}</p>
                                                    {reply.user === user?.id && (
                                                        <button className="icon-button" aria-label="Delete reply" onClick={() => deleteReply(discussion._id, reply._id)}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                            <form
                                                className="reply-form"
                                                onSubmit={(e) => { e.preventDefault(); handleCommentSubmit(discussion._id); }}
                                            >
                                                <input
                                                    type="text"
                                                    placeholder="Write a reply…"
                                                    aria-label="Write a reply"
                                                    value={commentText[discussion._id] || ""}
                                                    onChange={(e) => setCommentText({ ...commentText, [discussion._id]: e.target.value })}
                                                />
                                                <button type="submit" className="btn btn--primary">Reply</button>
                                            </form>
                                        </div>
                                    )}
                                </article>
                            );
                        })}

                        {totalPages > 1 && (
                            <nav className="pager" aria-label="Pages">
                                <button className="btn btn--ghost" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>← Newer</button>
                                <span className="muted small">Page {currentPage} of {totalPages}</span>
                                <button className="btn btn--ghost" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Older →</button>
                            </nav>
                        )}
                    </section>

                    <aside className="community__aside">
                        <form onSubmit={handleSubmit} className="card stack new-post">
                            <h2 className="h3">Start a conversation</h2>
                            <label className="field">
                                <span>Topic</span>
                                <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Cramps that won't quit" required />
                            </label>
                            <label className="field">
                                <span>Your post</span>
                                <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={5} required />
                            </label>
                            <label className="check">
                                <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} />
                                <span>Post anonymously</span>
                            </label>
                            <button type="submit" className="btn btn--primary btn--block">Post</button>
                        </form>
                        <div className="card card--lilac stack">
                            <h2 className="h3">House rules</h2>
                            <ul className="rules">
                                <li>Be kind. No judgement about bodies or choices.</li>
                                <li>Share experiences, not diagnoses.</li>
                                <li>If something feels serious, talk to a doctor.</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default Community;
