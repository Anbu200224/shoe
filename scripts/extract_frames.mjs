import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const inputVideo = path.join(rootDir, 'public', 'shoe-scroll.mp4');
const outputDir = path.join(rootDir, 'public', 'frames');
const TARGET_FRAMES = 150;

if (!fs.existsSync(inputVideo)) {
  console.error(`Missing input video: ${inputVideo}`);
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });
for (const file of fs.readdirSync(outputDir)) {
  if (file.endsWith('.webp')) {
    fs.unlinkSync(path.join(outputDir, file));
  }
}

// Probe exact video duration so fps filter yields exactly TARGET_FRAMES frames.
const probe = spawnSync(
  'ffprobe',
  [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    inputVideo,
  ],
  { encoding: 'utf8' }
);

const duration = parseFloat(probe.stdout.trim()) || 8.0;
const fps = (TARGET_FRAMES / duration).toFixed(6);

// Seamlessly remove the bottom-right Gemini diamond (measured at x=1136..1183, y=576..623)
// with a slight safety margin, then apply a balanced 16:9 crop & scale back to 1280x720.
const filterGraph = [
  `fps=${fps}`,
  'delogo=x=1130:y=570:w=60:h=60',
  'crop=1216:684:32:18',
  'scale=1280:720:flags=lanczos',
].join(',');

console.log(`Extracting ${TARGET_FRAMES} WebP frames from ${inputVideo} (${duration.toFixed(2)}s @ ${fps} fps)...`);

const ffmpeg = spawnSync(
  'ffmpeg',
  [
    '-y',
    '-loglevel', 'error',
    '-i', inputVideo,
    '-vf', filterGraph,
    '-frames:v', String(TARGET_FRAMES),
    '-c:v', 'libwebp',
    '-lossless', '0',
    '-quality', '80',
    '-compression_level', '1',
    '-preset', 'photo',
    path.join(outputDir, 'frame_%04d.webp'),
  ],
  { stdio: 'inherit' }
);

if (ffmpeg.status !== 0) {
  console.error('FFmpeg extraction failed.');
  process.exit(ffmpeg.status ?? 1);
}

const files = fs.readdirSync(outputDir).filter((f) => f.endsWith('.webp')).sort();
const totalBytes = files.reduce((sum, f) => sum + fs.statSync(path.join(outputDir, f)).size, 0);
console.log(
  `Done! Extracted ${files.length} frames (${(totalBytes / (1024 * 1024)).toFixed(2)} MB total, avg ${(totalBytes / files.length / 1024).toFixed(1)} KB/frame).`
);
