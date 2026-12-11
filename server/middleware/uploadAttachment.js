import path from 'node:path';
import multer from 'multer';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

function hasValidMagicBytes(buffer, ext) {
  if (!buffer || buffer.length < 4) return false;
  if (ext === '.pdf') {
    return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.docx') {
    // ZIP container header (PK\x03\x04)
    return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
  }
  if (ext === '.doc') {
    // OLE2 compound document header (D0 CF 11 E0)
    return buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0;
  }
  return false;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mimeOk = ALLOWED_MIME_TYPES.has(file.mimetype);
    if (!ALLOWED_EXTENSIONS.has(ext) || !mimeOk) {
      const err = new Error('Only PDF (.pdf) or Word (.doc, .docx) files are allowed.');
      err.code = 'INVALID_FILE_TYPE';
      return cb(err);
    }
    return cb(null, true);
  },
}).single('attachment');

/**
 * Parses optional multipart/form-data attachment while keeping JSON requests supported.
 */
export function parseContactAttachment(req, res, next) {
  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('multipart/form-data')) {
    return next();
  }

  return upload(req, res, (err) => {
    if (err) {
      const message =
        err.code === 'LIMIT_FILE_SIZE'
          ? 'Attachment must be 5 MB or smaller.'
          : err.code === 'INVALID_FILE_TYPE'
            ? err.message
            : 'Unable to process the uploaded file.';

      return res.status(400).json({
        success: false,
        message,
        errors: { attachment: message },
      });
    }

    if (req.file) {
      const ext = path.extname(req.file.originalname || '').toLowerCase();
      if (!hasValidMagicBytes(req.file.buffer, ext)) {
        const message = 'The uploaded file does not match a valid PDF or Word document.';
        return res.status(400).json({
          success: false,
          message,
          errors: { attachment: message },
        });
      }

      const safeFilename = path.basename(req.file.originalname || `attachment${ext}`).replace(/[^\w.\- ()]/g, '_');
      req.validatedAttachment = {
        originalName: safeFilename,
        mimeType: req.file.mimetype,
        size: req.file.size,
        buffer: req.file.buffer,
      };
    }

    return next();
  });
}
