# Image Download Proxy

Vercel serverless function that proxies image downloads and returns base64 data URLs.

## API

```
GET /api/proxy?url=<image_url>
```

### Response

**Success:**

```json
{
  "dataUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
}
```

**Error:**

```json
{
  "error": "Error message"
}
```

### Usage

```javascript
const response = await fetch("/api/proxy?url=https://example.com/image.jpg");
const data = await response.json();

if (data.dataUrl) {
  const img = document.createElement("img");
  img.src = data.dataUrl;
  document.body.appendChild(img);
}
```

## Deployment

```bash
npm i -g vercel
vercel --prod
```

## Local Development

```bash
npm run dev
```

Test: `http://localhost:3000/api/proxy?url=https://example.com/image.jpg`
