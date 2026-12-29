import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import JSZip from 'jszip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname);
const PORT = Number(process.env.PORT) || 3000;

// Strict allowlist of root files included in the downloadable archive.
// Never includes .env, credentials, git history, or uploaded private media.
const ALLOWED_ROOT_FILES = [
  'Dockerfile',
  'docker-compose.yml',
  'nginx.conf',
  '.dockerignore',
  'README.md',
  'package.json',
  'index.html',
  'tsconfig.json',
  'vite.config.ts',
  'metadata.json',
  '.env.example',
  'server.ts',
];

const ARCHIVE_ROOT_FOLDER = 'dependency-network-slides';

function isSafePathInsideRoot(targetPath: string): boolean {
  const resolved = path.resolve(targetPath);
  return resolved.startsWith(ROOT_DIR + path.sep);
}

function addDirectoryToZip(zipFolder: JSZip, dirPath: string, relativeBase: string): void {
  if (!isSafePathInsideRoot(dirPath) || !fs.existsSync(dirPath)) return;

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    // Skip dotfiles, hidden directories, and symlinks
    if (entry.name.startsWith('.') || entry.isSymbolicLink()) continue;

    const fullPath = path.resolve(dirPath, entry.name);
    if (!isSafePathInsideRoot(fullPath)) continue;

    const zipRelPath = path.posix.join(relativeBase, entry.name);

    if (entry.isDirectory()) {
      addDirectoryToZip(zipFolder, fullPath, zipRelPath);
    } else if (entry.isFile()) {
      const stats = fs.lstatSync(fullPath);
      if (stats.isSymbolicLink()) continue;
      zipFolder.file(zipRelPath, fs.readFileSync(fullPath));
    }
  }
}

async function buildProjectZipBuffer(): Promise<Buffer> {
  const zip = new JSZip();
  const rootFolder = zip.folder(ARCHIVE_ROOT_FOLDER);
  if (!rootFolder) {
    throw new Error('Failed to initialize ZIP root folder');
  }

  for (const fileName of ALLOWED_ROOT_FILES) {
    const fullPath = path.resolve(ROOT_DIR, fileName);
    if (!isSafePathInsideRoot(fullPath) || !fs.existsSync(fullPath)) continue;
    const stats = fs.lstatSync(fullPath);
    if (!stats.isFile() || stats.isSymbolicLink()) continue;
    rootFolder.file(fileName, fs.readFileSync(fullPath));
  }

  addDirectoryToZip(rootFolder, path.resolve(ROOT_DIR, 'src'), 'src');

  return zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/download-zip', async (_req, res) => {
    try {
      const zipBuffer = await buildProjectZipBuffer();
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="dependency-network-slides.zip"');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Content-Length', String(zipBuffer.length));
      res.status(200).send(zipBuffer);
    } catch (err) {
      console.error('Error building project zip:', err);
      res.status(500).json({ error: 'Unable to package project archive' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Presentation server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
