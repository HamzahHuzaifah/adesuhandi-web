"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadProposal = exports.uploadImage = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const UPLOADS_ROOT = path_1.default.resolve(__dirname, '../../uploads');
function ensureDir(dir) {
    if (!fs_1.default.existsSync(dir)) {
        fs_1.default.mkdirSync(dir, { recursive: true });
    }
}
ensureDir(path_1.default.join(UPLOADS_ROOT, 'images'));
ensureDir(path_1.default.join(UPLOADS_ROOT, 'proposals'));
const sanitizeFilename = (original) => {
    const ext = path_1.default.extname(original).toLowerCase();
    const base = path_1.default
        .basename(original, ext)
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 60);
    return `${Date.now()}-${base || 'file'}${ext}`;
};
exports.uploadImage = (0, multer_1.default)({
    storage: multer_1.default.diskStorage({
        destination: (_req, _file, cb) => {
            const dir = path_1.default.join(UPLOADS_ROOT, 'images');
            ensureDir(dir);
            cb(null, dir);
        },
        filename: (_req, file, cb) => cb(null, sanitizeFilename(file.originalname)),
    }),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (_req, file, cb) => {
        const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.svg'];
        const ext = path_1.default.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        }
        else {
            cb(new Error('Format gambar harus JPG, PNG, WEBP, atau SVG.'));
        }
    },
});
exports.uploadProposal = (0, multer_1.default)({
    storage: multer_1.default.diskStorage({
        destination: (_req, _file, cb) => {
            const dir = path_1.default.join(UPLOADS_ROOT, 'proposals');
            ensureDir(dir);
            cb(null, dir);
        },
        filename: (_req, file, cb) => cb(null, sanitizeFilename(file.originalname)),
    }),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (_req, file, cb) => {
        const allowed = ['.pdf', '.doc', '.docx', '.ppt', '.pptx'];
        const ext = path_1.default.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        }
        else {
            cb(new Error('Format dokumen harus PDF, DOC, DOCX, PPT, atau PPTX.'));
        }
    },
});
