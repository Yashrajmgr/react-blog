import { Link } from "react-router-dom";
import { calculateReadTime } from "../utils/readTime";

function BlogCard({ blog }) {
    const readTime = calculateReadTime(blog.content);

    return (
        <div className="card blog-card">
            {blog.image && (
                <img
                    src={blog.image}
                    alt={blog.title}
                    className="blog-card-image"
                />
            )}

            <h3>{blog.title}</h3>

            <p className="blog-description">{blog.description}</p>

            <p className="blog-meta">
                {blog.author} • {blog.date} • {blog.category} • {readTime}
            </p>

            <Link to={`/blogs/${String(blog.id)}`} className="read-more">
                Read More →
            </Link>
        </div>
    );
}

export default BlogCard;
