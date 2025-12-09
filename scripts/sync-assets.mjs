import { cp, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'src', 'assets');
const destDir = path.join(root, 'public', 'assets');

async function exists(dir) {
  try {
    await stat(dir);
    return true;
  } catch (error) {
    if (error && error.code === 'ENOENT') return false;
    throw error;
  }
}

async function main() {
  const hasSrc = await exists(srcDir);
  if (!hasSrc) {
    console.warn(`[sync-assets] Skip: source folder not found: ${srcDir}`);
    return;
  }

  await cp(srcDir, destDir, {
    recursive: true,
    force: true,
    // Skip macOS metadata files
    filter: (srcPath) => !srcPath.endsWith('.DS_Store'),
  });

  console.log(`[sync-assets] Copied ${srcDir} -> ${destDir}`);
}

main().catch((error) => {
  console.error('[sync-assets] Failed to copy assets:', error);
  process.exit(1);
});
