# Image Download Proxy

Express.js application that proxies image downloads and returns base64 data URLs.

## API

```
GET /proxy?url=<image_url>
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
const response = await fetch("/proxy?url=https://example.com/image.jpg");
const data = await response.json();

if (data.dataUrl) {
  const img = document.createElement("img");
  img.src = data.dataUrl;
  document.body.appendChild(img);
}
```

## Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

3. **Test endpoints:**
   - Health check: `http://localhost:3000/`
   - Image proxy: `http://localhost:3000/proxy?url=https://example.com/image.jpg`

## Deployment

```bash
npm run deploy
```
