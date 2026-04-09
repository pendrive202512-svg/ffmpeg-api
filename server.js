// server.js
const express = require('express');
const fileUpload = require('express-fileupload');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable file uploads
app.use(fileUpload());

// Simple route
app.get('/', (req, res) => {
  res.send('FFmpeg M4A → MP3 API is running!');
});

// Convert M4A to MP3
app.post('/convert', async (req, res) => {
  if (!req.files || !req.files.audio) {
    return res.status(400).send('No file uploaded.');
  }

  const audio = req.files.audio;
  const inputPath = path.join('/tmp', audio.name);
  const outputName = path.parse(audio.name).name + '.mp3';
  const outputPath = path.join('/tmp', outputName);

  // Save uploaded file
  await audio.mv(inputPath);

  // Run FFmpeg conversion
  exec(`ffmpeg -y -i "${inputPath}" "${outputPath}"`, (error) => {
    if (error) {
      console.error(error);
      return res.status(500).send('Conversion failed.');
    }

    // Send MP3 back
    res.download(outputPath, outputName, () => {
      // Clean up temp files
      fs.unlinkSync(inputPath);
      fs.unlinkSync(outputPath);
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});