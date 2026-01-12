const KEY = "blogs";

export const getBlogs = () => {
    try {
        const data = localStorage.getItem(KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
};

export const saveBlogs = (blogs) => {
    localStorage.setItem(KEY, JSON.stringify(blogs));
};

export const getBlogById = (id) => {
    return getBlogs().find(
        (blog) => String(blog.id) === String(id)
    );
};


export const addBlog = (blog) => {
    const blogs = getBlogs();
    saveBlogs([...blogs, blog]);
};

export const updateBlog = (updatedBlog) => {
    const blogs = getBlogs().map((b) =>
        b.id === updatedBlog.id ? updatedBlog : b
    );
    saveBlogs(blogs);
};

export const deleteBlog = (id) => {
    const blogs = getBlogs().filter((b) => b.id !== id);
    saveBlogs(blogs);
};
