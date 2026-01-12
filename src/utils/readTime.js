export function calculateReadTime(text = "") {
    if (!text || typeof text !== "string") return "1 min read";

    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200);

    return `${minutes} min read`;
}
