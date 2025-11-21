
# Campus Vigil Guard Backend (Node + Express)

## How to run

1. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   npm install
   npm run dev   # or: npm start
   ```

2. Backend will start on `http://localhost:5000`.

## API

### POST /api/analyze-video

Upload a video and get dummy anomaly analysis.

- **URL**: `http://localhost:5000/api/analyze-video`
- **Method**: POST
- **Body type**: `multipart/form-data`
- **Field name**: `video` (this must match the key in your frontend `FormData`).

Example response:
```json
{
  "events": [
    { "type": "fight", "timestamp": "00:23", "confidence": 0.87 },
    { "type": "smoke", "timestamp": "01:10", "confidence": 0.92 }
  ],
  "summary": "2 anomalies detected",
  "fileName": "video-12345.mp4",
  "originalName": "my_cctv_clip.mp4",
  "filePath": "/uploads/video-12345.mp4"
}
```

You can later replace the dummy analysis logic in `server.js` with your actual ML model.
