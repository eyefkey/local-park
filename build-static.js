import { cpSync, mkdirSync, existsSync, rmSync } from 'fs';
import { join } from 'path';

// Clean dist directory
if (existsSync('dist')) {
    rmSync('dist', { recursive: true, force: true });
}

// Create dist directory
mkdirSync('dist', { recursive: true });

// Copy index.html
cpSync('index.html', 'dist/index.html');

// Copy public directory contents
const publicFiles = ['favicon.ico', 'favicon.svg', 'logo.svg', 'robots.txt', 'apple-touch-icon.png'];

publicFiles.forEach(file => {
    const sourcePath = join('public', file);
    if (existsSync(sourcePath)) {
        cpSync(sourcePath, join('dist', file));
    }
});

console.log('✓ Static build completed successfully!');
console.log('✓ Output directory: dist/');
