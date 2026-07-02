const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const originalFile = path.join(__dirname, '..', 'headsupfortails.com', 'index.html');
const code = fs.readFileSync(originalFile, 'utf-8');

const dom = new JSDOM(code);
const document = dom.window.document;

// Log the top level children of the body
const bodyChildren = Array.from(document.body.children);
bodyChildren.forEach((child, index) => {
  console.log(`Child \${index}: tag=\${child.tagName}, id=\${child.id}, class=\${child.className}`);
});

// Try to identify the main content
const mainElement = document.querySelector('main');
if (mainElement) {
  console.log("Found <main> with id:", mainElement.id, "class:", mainElement.className);
} else {
  console.log("No <main> element found.");
}
