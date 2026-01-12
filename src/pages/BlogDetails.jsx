import { useParams, Link, useNavigate } from "react-router-dom";
import { getBlogs, deleteBlog } from "../utils/localstorage";
import { calculateReadTime } from "../utils/readTime";
import usePageTitle from "../utils/usePageTitle";

function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const blogs = getBlogs();
    const blog = blogs.find((b) => String(b.id) === String(id));
    usePageTitle(
        blog ? `${blog.title} | Yash Raj` : "Blog Not Found | Yash Raj"
    );


    if (!blog) {
        return (
            <div className="page">
                <h2>Blog not found</h2>
                <Link to="/blogs" className="primary-btn">
                    ← Back to Blogs
                </Link>
            </div>
        );
    }

    const readTime = calculateReadTime(blog.content);

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete this blog?")) {
            deleteBlog(blog.id);
            navigate("/blogs");
        }
    };

    return (
        <div className="page">
            {blog.image && (
                <img
                    src={blog.image}
                    alt={blog.title}
                    style={{
                        width: "100%",
                        maxHeight: "420px",
                        objectFit: "cover",
                        borderRadius: "14px",
                        marginBottom: "32px",
                    }}
                />
            )}

            <h1>{blog.title}</h1>

            <p className="blog-meta">
                {blog.author} • {blog.date} • {blog.category} • {readTime}
            </p>

            <div style={{ marginTop: "28px", lineHeight: "1.8" }}>
                {blog.content}
            </div>

            <div style={{ marginTop: "40px", display: "flex", gap: "16px" }}>
                <Link to={`/edit/${blog.id}`} className="primary-btn">
                    ✏️ Edit Blog
                </Link>

                <button
                    onClick={handleDelete}
                    style={{
                        background: "#dc2626",
                        color: "#fff",
                        border: "none",
                        padding: "14px 28px",
                        borderRadius: "999px",
                        fontWeight: "600",
                        cursor: "pointer",
                    }}
                >
                    🗑 Delete Blog
                </button>
            </div>
        </div>
    );
}

export default BlogDetails;
