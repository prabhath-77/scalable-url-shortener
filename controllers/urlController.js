import Url from "../models/UrlModel.js";
import generateCode from "../utils/generateCode.js";

const createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        // Check whether URL was provided
        if (!originalUrl) {
            return res.status(400).json({
                message: "Original URL is required"
            });
        }

        // Validate URL
        let parsedUrl;

        try {
            parsedUrl = new URL(originalUrl);
        } catch {
            return res.status(400).json({
                message: "Please provide a valid URL"
            });
        }

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

        // Generate short code
        const shortCode = generateCode();

        // Save URL in MongoDB
        const newUrl = await Url.create({
            originalUrl,
            shortCode
        });

        // Construct short URL
        const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

        return res.status(201).json({
            message: "Short URL created successfully",
            originalUrl: newUrl.originalUrl,
            shortCode: newUrl.shortCode,
            shortUrl: shortUrl
        });

    } catch (error) {
        console.error("URL creation error:", error.message);

        return res.status(500).json({
            message: "Server error while creating short URL"
        });
    }
};

export { createShortUrl, redirectUrl };

const redirectUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOneAndUpdate(
            { shortCode },
            { $inc: { clicks: 1 } },
            { new: true }
        );

        if (!url) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        return res.redirect(url.originalUrl);

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};