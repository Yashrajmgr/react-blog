export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <h3>Yash Raj</h3>
                    <p>
                        Computer Science (AI) undergraduate exploring Generative AI,
                        Agentic AI, and modern web development.
                    </p>
                </div>

                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <a href="/">Home</a>
                    <a href="/blogs">All Blogs</a>
                    <a href="/create">Create Blog</a>
                    <a href="/about">About</a>
                </div>

                <div className="footer-social">
                    <h4>Connect</h4>
                    <a href="https://linkedin.com/in/yashraj-ai">LinkedIn</a>
                    <a href="https://github.com/Yashrajmgr">GitHub</a>
                    <a href="mailto:yashrajmgr07@gmail.com">Email</a>
                </div>
            </div>

            <div className="footer-bottom">
                © 2026 Yash Raj · React Blog Project
            </div>
        </footer>
    );
}
