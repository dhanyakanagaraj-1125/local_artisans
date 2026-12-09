import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (text) => {
    return sanitizeHtml(text, {
        allowedTags: [],
        allowedAttributes: []
    });
};

export default sanitizeOutput;
