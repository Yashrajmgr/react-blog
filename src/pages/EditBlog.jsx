import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getBlogById, updateBlog, } from "../utils/localstorage";
import usePageTitle from "../utils/usePageTitle";

function EditBlog() {
    usePageTitle("Edit Blog | Yash Raj");
    const { id } = useParams();
    const navigate = useNavigate();

    const existingBlog = getBlogById(String(id));

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("Tech");
    const [image, setImage] = useState("");

    useEffect(() => {
        if (existingBlog) {
            setTitle(existingBlog.title);
            setDescription(existingBlog.description);
            setContent(existingBlog.content);
            setCategory(existingBlog.category);
            setImage(existingBlog.image || "");
        }
    }, [existingBlog]);

    if (!existingBlog) {
        return <div className="page">Blog not found.</div>;
    }

    const handleUpdate = (e) => {
        e.preventDefault();

        updateBlog({
            ...existingBlog,
            title,
            description,
            content,
            category,
            image,
        });

        navigate(`/blogs/${existingBlog.id}`);
    };

    return (
        <div className="page">
            <h1>Edit Blog</h1>

            <form className="form-container" onSubmit={handleUpdate}>
                <div className="form-group">
                    <label>Title</label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <input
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
                        <option>Tech</option>
                        <option>AI</option>
                        <option>Web</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Image URL</label>
                    <input value={image} onChange={(e) => setImage(e.target.value)} />
                </div>

                <div className="form-group">
                    <label>Content</label>
                    <textarea
                        rows="6"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>

                <button type="submit" className="primary-btn">
                    Update Blog
                </button>
            </form>
        </div>
    );
}

export default EditBlog;
