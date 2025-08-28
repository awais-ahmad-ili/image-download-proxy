const express = require("express");
const app = express();

// Enable CORS middleware
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Handle preflight requests
app.options("*", (req, res) => {
  res.status(200).end();
});

// Image proxy endpoint
app.get("/proxy", async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({ error: "URL parameter is required" });
    }

    // Validate URL
    try {
      new URL(url);
    } catch {
      return res.status(400).json({ error: "Invalid URL format" });
    }

    // Fetch the image
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Failed to fetch image: ${response.status}`,
      });
    }

    // Validate content type is an image
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.startsWith("image/")) {
      return res.status(400).json({
        error: "URL does not point to a valid image",
      });
    }

    // Get the image buffer
    const buffer = await response.arrayBuffer();

    // Convert to base64
    const base64 = Buffer.from(buffer).toString("base64");
    const dataUrl = `data:${contentType};base64,${base64}`;

    // Return only the data URL
    res.status(200).json({ dataUrl });
  } catch (error) {
    res.status(500).json({
      error: "Failed to proxy image",
    });
  }
});

// Health check endpoint
app.get("/", (req, res) => {
  res.send("Image Proxy API is running");
});

// Start server for local development
if (process.env.NODE_ENV !== "production") {
  app.listen(3000, () => {
    console.log("Server ready on port 3000.");
  });
}

module.exports = app;
