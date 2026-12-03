
import path from "path";
import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

    const allowed = [".jpeg", ".jpg", ".png", ".gif", ".webp"];

    const extension = path.extname(file.originalname).toLowerCase();

    if (
        allowed.includes(extension) &&
        file.mimetype.startsWith("image/")
    ) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

export default upload;
