const fs = require('fs');
const path = require('path');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

const PUBLIC_DIR = path.join(__dirname, 'public');
const DIST_DIR = path.join(__dirname, 'dist');

// Create dist directory if it doesn't exist
if (!fs.existsSync(DIST_DIR)) {
  fs.mkdirSync(DIST_DIR, { recursive: true });
}

async function build() {
  console.log('Starting build process...');

  // 1. Minify JS
  const jsDir = path.join(PUBLIC_DIR, 'js');
  const distJsDir = path.join(DIST_DIR, 'js');
  if (!fs.existsSync(distJsDir)) fs.mkdirSync(distJsDir, { recursive: true });

  const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js'));
  for (const file of jsFiles) {
    const filePath = path.join(jsDir, file);
    const code = fs.readFileSync(filePath, 'utf8');
    const minified = await minify(code);
    fs.writeFileSync(path.join(distJsDir, file), minified.code);
    console.log(`Minified ${file}`);
  }

  // 2. Minify CSS
  const cssDir = path.join(PUBLIC_DIR, 'css');
  const distCssDir = path.join(DIST_DIR, 'css');
  if (!fs.existsSync(distCssDir)) fs.mkdirSync(distCssDir, { recursive: true });

  const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
  for (const file of cssFiles) {
    const filePath = path.join(cssDir, file);
    const code = fs.readFileSync(filePath, 'utf8');
    const output = new CleanCSS({}).minify(code);
    fs.writeFileSync(path.join(distCssDir, file), output.styles);
    console.log(`Minified ${file}`);
  }

  // 3. Copy HTML
  fs.copyFileSync(path.join(PUBLIC_DIR, 'index.html'), path.join(DIST_DIR, 'index.html'));
  console.log('Copied index.html');

  console.log('Build completed successfully!');
}

build().catch(err => {
  console.error('Build failed:', err);
  process.exit(1);
});
