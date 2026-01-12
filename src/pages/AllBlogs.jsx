import { useState } from "react";
import { getBlogs } from "../utils/localstorage";
import BlogCard from "../components/BlogCard";
import usePageTitle from "../utils/usePageTitle";

function AllBlogs() {
    usePageTitle("All Blogs | Yash Raj");

    const blogs = getBlogs() || [];

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredBlogs = blogs.filter((blog) => {
        if (!blog || typeof blog.title !== "string") return false;

        const matchSearch = blog.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All" || blog.category === category;

        return matchSearch && matchCategory;
    });

    return (
        <div className="page">
            <h1>All Blogs</h1>

            <div className="filters">
                <input
                    type="text"
                    placeholder="Search by blog title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Tech">Tech</option>
                    <option value="AI">AI</option>
                    <option value="Web">Web</option>
                </select>
            </div>

            {filteredBlogs.length === 0 ? (
                <p>No blogs found.</p>
            ) : (
                filteredBlogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                ))
            )}
        </div>
    );
}

export default AllBlogs;
