const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const originalFile = path.join(__dirname, '..', 'headsupfortails.com', 'index.html');
const code = fs.readFileSync(originalFile, 'utf-8');

const dom = new JSDOM(code);
const document = dom.window.document;

const bodyChildren = Array.from(document.body.children);
let mainIndex = -1;

for (let i = 0; i < bodyChildren.length; i++) {
  if (bodyChildren[i].tagName.toLowerCase() === 'main') {
    mainIndex = i;
    break;
  }
}

if (mainIndex === -1) {
  console.error("Could not find <main> element.");
  process.exit(1);
}

// Collect HTML
let headerHtml = '';
for (let i = 0; i < mainIndex; i++) {
  headerHtml += bodyChildren[i].outerHTML;
}

let mainHtml = bodyChildren[mainIndex].outerHTML;

let footerHtml = '';
for (let i = mainIndex + 1; i < bodyChildren.length; i++) {
  // skip scripts to avoid duplicates, or just include them
  if (bodyChildren[i].tagName.toLowerCase() === 'script') {
    // If the script was just setting up shopify objects at the bottom, we might include it.
    // Let's include everything to be safe.
  }
  footerHtml += bodyChildren[i].outerHTML;
}

// Convert HTML to valid JSX string format (escape backticks and variables)
function escapeForJsx(str) {
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

// Write components
const compDir = path.join(__dirname, 'src', 'components');

const headerJsx = `import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  useEffect(() => {
    const handleClick = (e) => {
      let target = e.target;
      while (target && target.tagName !== 'A') {
        target = target.parentNode;
      }
      if (target && target.tagName === 'A') {
        const href = target.getAttribute('href');
        if (href && href.startsWith('/') && !href.startsWith('//')) {
          e.preventDefault();
          navigate(href);
        }
      }
    };
    const headerEl = document.getElementById('extracted-header');
    if(headerEl) {
      headerEl.addEventListener('click', handleClick);
      return () => headerEl.removeEventListener('click', handleClick);
    }
  }, [navigate]);

  return (
    <div id="extracted-header" dangerouslySetInnerHTML={{ __html: \`${escapeForJsx(headerHtml)}\` }} />
  );
}
`;
fs.writeFileSync(path.join(compDir, 'Header.jsx'), headerJsx);

const footerJsx = `import React from 'react';
export default function Footer() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${escapeForJsx(footerHtml)}\` }} />
  );
}
`;
fs.writeFileSync(path.join(compDir, 'Footer.jsx'), footerJsx);

// Update Home.jsx
const homeJsx = `import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function Home() {
  const navigate = useNavigate();
  useEffect(() => {
    const handleClick = (e) => {
      let target = e.target;
      while (target && target.tagName !== 'A') {
        target = target.parentNode;
      }
      if (target && target.tagName === 'A') {
        const href = target.getAttribute('href');
        if (href && href.startsWith('/') && !href.startsWith('//')) {
          e.preventDefault();
          navigate(href);
        }
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigate]);

  return (
    <div className="huft-container">
      <div dangerouslySetInnerHTML={{ __html: \`${escapeForJsx(mainHtml).replace(/https:\/\/headsupfortails\.com\//g, '/')}\` }} />
    </div>
  );
}
`;
fs.writeFileSync(path.join(__dirname, 'src', 'pages', 'Home.jsx'), homeJsx);

console.log("Successfully extracted cleanly!");
