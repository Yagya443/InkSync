const crypto = require("crypto");
const path = require("path");
const cloudinary = require("../config/cloudinary");
const { PDFDocument } = require("pdf-lib");

const uploadDocument = async (req, res) => {
    try {
        const { shopId } = req.body;
        const files = req.files;

        if (!files || files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one document is required.",
            });
        }
        if (!shopId) {
            return res.status(400).json({
                success: false,
                message: "Shop ID is required.",
            });
        }


        const uploadedFileDetails = await Promise.all(
            files.map(async (file) => {
                const pages = await getPageCount(file);
                const result = await uploadToCloudinary(file);

                return {
                    fileName: file.originalname,
                    fileKey: result.public_id,
                    fileType: file.mimetype,
                    fileSize: file.size,
                    pages,
                };
            }),
        );

        return res.status(201).json({
            data: {
                shopId,
                totalFiles: files.length,
                files: uploadedFileDetails,
            },
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Something went wrong in Get Upload Controller",
        });
    }
};

const getPageCount = async (file) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (extension === ".pdf") {
        try {
            const pdf = await PDFDocument.load(file.buffer);
            const pages = pdf.getPageCount();

            if (pages < 1) {
                throw new Error("PDF contains no pages");
            }

            return pages;
        } catch {
            throw new Error(`Unable to read PDF: ${file.originalname}`);
        }
    }

    if ([".jpg", ".jpeg", ".png"].includes(extension)) {
        return 1;
    }

    throw new Error("Unsupported document format");
};

const uploadToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
        const extension = path.extname(file.originalname).toLowerCase();

        cloudinary.uploader
            .upload_stream(
                {
                    folder: "inksync/documents",
                    public_id: `${crypto.randomUUID()}${extension}`,
                    resource_type: "raw",
                    type: "private",
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                },
            )
            .end(file.buffer);
    });
};

module.exports = { uploadDocument, uploadToCloudinary };
