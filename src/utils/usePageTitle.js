import { useEffect } from "react";

export default function usePageTitle(title) {
    useEffect(() => {
        if (title && typeof title === "string") {
            document.title = title;
        }
    }, [title]);
}
