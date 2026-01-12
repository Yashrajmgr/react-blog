import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addBlog } from "../utils/localstorage";

export default function CreateBlog() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("Tech");
    const [image, setImage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !description || !content) {
            alert("Please fill all required fields");
            return;
        }

        const newBlog = {
            title,
            description,
            content,
            category,
            image,
            author: "Yash Raj",
        };

        addBlog(newBlog);
        navigate("/blogs");
    };

    return (
        <div className="page">
            <h1>Create New Blog</h1>

            <form className="form-container" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Blog Title</label>
                    <input
                        type="text"
                        placeholder="Enter blog title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Short Description</label>
                    <input
                        type="text"
                        placeholder="Short summary of the blog"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="Tech">Tech</option>
                        <option value="AI">AI</option>
                        <option value="Web">Web</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Blog Image URL (Optional)</label>
                    <input
                        type="text"
                        placeholder="Paste image URL here"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Blog Content</label>
                    <textarea
                        rows="6"
                        placeholder="Write your blog content here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>

                <button type="submit" className="primary-btn">
                    Publish Blog
                </button>
            </form>
        </div>
    );
}
