import { cpSync, mkdirSync, existsSync, rmSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

console.log('Starting static build...');

// Clean dist directory
if (existsSync('dist')) {
    console.log('Cleaning existing dist directory...');
    rmSync('dist', { recursive: true, force: true });
}

// Create dist directory
console.log('Creating dist directory...');
mkdirSync('dist', { recursive: true });

// Copy index.html
console.log('Copying index.html...');
cpSync('index.html', 'dist/index.html');

// Copy public directory contents if it exists
if (existsSync('public')) {
    console.log('Copying public directory contents...');
    const publicFiles = readdirSync('public');

    publicFiles.forEach(file => {
        const sourcePath = join('public', file);
        const destPath = join('dist', file);

        if (statSync(sourcePath).isFile()) {
            console.log(`  - Copying ${file}`);
            cpSync(sourcePath, destPath);
        }
    });
}

// Verify dist directory was created
if (existsSync('dist') && existsSync('dist/index.html')) {
    console.log('✓ Static build completed successfully!');
    console.log('✓ Output directory: dist/');
    console.log('✓ Files in dist:');
    const distFiles = readdirSync('dist');
    distFiles.forEach(file => console.log(`  - ${file}`));
} else {
    console.error('✗ Build failed: dist directory or index.html not found');
    process.exit(1);
}
