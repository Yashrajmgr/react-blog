import usePageTitle from "../utils/usePageTitle";
function About() {
    usePageTitle("About | Yash Raj");
    return (
        <div className="page">
            <h1 style={{ marginBottom: "20px" }}>About Me</h1>

            <p style={{ marginBottom: "16px", fontSize: "17px" }}>
                I am a Computer Science undergraduate specializing in Artificial
                Intelligence, with a strong interest in Generative AI, Agentic AI,
                and modern web development. I enjoy building practical projects
                that strengthen my core programming and problem-solving skills.
            </p>

            <h3 style={{ marginTop: "25px", marginBottom: "10px" }}>Skills</h3>
            <ul style={{ marginLeft: "20px", marginBottom: "20px" }}>
                <li>HTML5, CSS3, JavaScript (ES6+)</li>
                <li>ReactJS & Frontend Development</li>
                <li>Python Programming</li>
                <li>Basic Data Structures</li>
                <li>Git & GitHub</li>
            </ul>

            <h3 style={{ marginBottom: "10px" }}>Purpose of This Blog</h3>
            <p style={{ marginBottom: "20px" }}>
                This blog is created to document my learning journey, share technical
                knowledge, and showcase projects built using real-world development
                practices. It also serves as a personal portfolio and learning reference.
            </p>

            <h3 style={{ marginBottom: "10px" }}>Contact & Social Links</h3>
            <ul style={{ marginLeft: "20px" }}>
                <li>Email: yashrajmgr07@gmail.com</li>
                <li>
                    LinkedIn:{" "}
                    <a
                        href="https://www.linkedin.com/in/yashraj-ai"
                        target="_blank"
                        rel="noreferrer"
                    >
                        linkedin.com/in/yashraj-ai
                    </a>
                </li>
                <li>
                    GitHub:{" "}
                    <a
                        href="https://github.com/Yashrajmgr"
                        target="_blank"
                        rel="noreferrer"
                    >
                        github.com/Yashrajmgr
                    </a>
                </li>
            </ul>
        </div>
    );
}

export default About;
