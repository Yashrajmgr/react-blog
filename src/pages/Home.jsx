import { Link } from "react-router-dom";
import { getBlogs } from "../utils/localstorage";
import BlogCard from "../components/BlogCard";
import usePageTitle from "../utils/usePageTitle";

function Home() {
    usePageTitle("Yash Raj | Personal Blog");
    const blogs = getBlogs();
    const latestBlogs = blogs.slice(-3).reverse();

    return (
        <div>
            {/* ================= HERO SECTION ================= */}
            <section className="hero">
                <div className="hero-content">
                    <h1>
                        Build, Learn & Share <br />
                        <span>Modern AI & Web Ideas</span>
                    </h1>

                    <p>
                        I’m Yash Raj, a Computer Science (Artificial Intelligence) undergraduate
                        exploring Generative AI, Agentic AI, and modern web development.
                        This blog documents my learning journey, projects, and insights.
                    </p>

                    <div className="hero-actions">
                        <Link to="/blogs" className="primary-btn">
                            Explore Blogs
                        </Link>

                        <Link to="/create" className="secondary-btn">
                            Create Blog
                        </Link>
                    </div>
                </div>
            </section>

            {/* ================= LATEST BLOGS ================= */}
            <section className="page">
                <h2 className="section-title">Latest Blogs</h2>

                {latestBlogs.length === 0 ? (
                    <p>No blogs yet. Start writing your first post.</p>
                ) : (
                    latestBlogs.map((blog) => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))
                )}
            </section>
        </div>
    );
}

export default Home;
