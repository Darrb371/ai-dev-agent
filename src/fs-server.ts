import fs from 'fs/promises';
import path from 'path';

const CWD = process.cwd();

export async function listDir(dirPath: string = '.') {
  const fullPath = path.join(CWD, dirPath);
  const files = await fs.readdir(fullPath, { withFileTypes: true });
  return files.map(file => ({
    name: file.name,
    isDirectory: file.isDirectory(),
  }));
}

export async function readFile(filePath: string) {
  const fullPath = path.join(CWD, filePath);
  return fs.readFile(fullPath, 'utf-8');
}

export async function writeFile(filePath: string, content: string) {
  const fullPath = path.join(CWD, filePath);
  await fs.writeFile(fullPath, content, 'utf-8');
  return { success: true, path: fullPath };
}
