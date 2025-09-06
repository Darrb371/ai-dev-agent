import { listDir, readFile, writeFile } from '../fs-server';
import fs from 'fs/promises';
import path from 'path';

describe('File System Server', () => {
  const testDir = 'test-dir';
  const testFile = 'test-file.txt';
  const testFilePath = path.join(testDir, testFile);
  const testContent = 'Hello, world!';

  beforeAll(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterAll(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  test('should write a file', async () => {
    const result = await writeFile(testFilePath, testContent);
    expect(result.success).toBe(true);
    const content = await fs.readFile(testFilePath, 'utf-8');
    expect(content).toBe(testContent);
  });

  test('should read a file', async () => {
    await fs.writeFile(testFilePath, testContent, 'utf-8');
    const content = await readFile(testFilePath);
    expect(content).toBe(testContent);
  });

  test('should list a directory', async () => {
    const files = await listDir(testDir);
    const fileNames = files.map(f => f.name);
    expect(fileNames).toContain(testFile);
  });
});
