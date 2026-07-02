const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'index.html');
const viteIndexFile = path.join(__dirname, 'index.html');
const appJsxFile = path.join(__dirname, 'src', 'App.jsx');

let html = fs.readFileSync(inputFile, 'utf-8');

// Extract head and body
const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

if (!headMatch || !bodyMatch) {
  console.error("Could not find head or body in index.html");
  process.exit(1);
}

let headContent = headMatch[1];
let bodyContent = bodyMatch[1];

const appJsxContent = `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="huft-container">
      {/* Extracted from original body */}
      <div dangerouslySetInnerHTML={{ __html: \`${bodyContent.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />
    </div>
  );
}

export default App;
`;

// Create Vite index.html
const newViteIndex = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Heads Up For Tails (React)</title>
    ${headContent.replace(/\$/g, '&#36;')}
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;

fs.writeFileSync(viteIndexFile, newViteIndex);
fs.writeFileSync(appJsxFile, appJsxContent);

console.log("Conversion script complete!");
