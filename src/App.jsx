import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AllBlogs from "./pages/AllBlogs";
import BlogDetails from "./pages/BlogDetails";
import CreateBlog from "./pages/CreateBlog";
import EditBlog from "./pages/EditBlog";
import About from "./pages/About";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { getBlogs, saveBlogs } from "./utils/localstorage";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // 🌙 Dark mode toggle
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // 🧠 Seed default blogs (ONLY once)
  useEffect(() => {
    const blogs = getBlogs();

    if (blogs.length === 0) {
      saveBlogs([
        {
          id: crypto.randomUUID(),
          title: "Welcome to My Blog Journey",
          description:
            "An introduction to my personal blog where I share my learning, projects, and tech insights.",
          content: `Welcome to my personal blog! 👋
I'm Yash Raj, a Computer Science (Artificial Intelligence) undergraduate passionate about technology, AI, and modern web development.

This blog is a place where I document my learning journey, share technical concepts, and showcase projects.

Happy learning! 🚀`,
          category: "Tech",
          author: "Yash Raj",
          date: "13/01/2026",
          image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
        },

        {
          id: crypto.randomUUID(),
          title: "Getting Started with Web Development",
          description:
            "An introduction to web development and its core technologies.",
          content:
            "Web development involves building websites using HTML, CSS, and JavaScript.",
          category: "Web",
          author: "Yash Raj",
          date: "08/01/2026",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        },

        {
          id: crypto.randomUUID(),
          title: "Artificial Intelligence: A Beginner's Perspective",
          description:
            "An introductory overview of Artificial Intelligence and its impact.",
          content:
            "Artificial Intelligence enables machines to learn, reason, and make decisions.",
          category: "AI",
          author: "Yash Raj",
          date: "08/01/2026",
          image:
            "https://tehelka.com/media/2025/12/Cover-story-3.jpg",
        },

        {
          id: crypto.randomUUID(),
          title: "How Technology is Shaping Our Future",
          description: "A look at how modern technology is transforming the world.",
          content: "Technology has changed communication, work, and innovation globally.",
          category: "Tech",
          author: "Yash Raj",
          date: "08/01/2026",
          image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
        },
      ]);
    }
  }, []);

  return (
    <Router>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<AllBlogs />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/edit/:id" element={<EditBlog />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
