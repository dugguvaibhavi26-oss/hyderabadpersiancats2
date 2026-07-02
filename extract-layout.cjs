const fs = require('fs');
const path = require('path');

const homeFile = path.join(__dirname, 'src', 'pages', 'Home.jsx');
let code = fs.readFileSync(homeFile, 'utf-8');

// Find the template literal boundaries
const startMarker = 'dangerouslySetInnerHTML={{ __html: `';
const endMarker = '` }} />';

const startIndex = code.indexOf(startMarker) + startMarker.length;
const endIndex = code.lastIndexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error("Could not find the HTML template literal");
  process.exit(1);
}

const html = code.slice(startIndex, endIndex);

// Find main tags
const mainStart = html.indexOf('<main');
const mainEnd = html.indexOf('</main>') + 7;

if (mainStart === -1 || mainEnd === 6) { // 6 means -1 + 7
  console.error("Could not find <main> tags");
  process.exit(1);
}

const headerHtml = html.slice(0, mainStart);
const mainHtml = html.slice(mainStart, mainEnd);
const footerHtml = html.slice(mainEnd);

// Create components directory
const compDir = path.join(__dirname, 'src', 'components');
if (!fs.existsSync(compDir)) {
  fs.mkdirSync(compDir);
}

// Generate Header.jsx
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
    // Only attach to the header
    const headerEl = document.getElementById('extracted-header');
    if(headerEl) {
      headerEl.addEventListener('click', handleClick);
      return () => headerEl.removeEventListener('click', handleClick);
    }
  }, [navigate]);

  return (
    <div id="extracted-header" dangerouslySetInnerHTML={{ __html: \`${headerHtml.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />
  );
}
`;
fs.writeFileSync(path.join(compDir, 'Header.jsx'), headerJsx);

// Generate Footer.jsx
const footerJsx = `import React from 'react';
export default function Footer() {
  return (
    <div dangerouslySetInnerHTML={{ __html: \`${footerHtml.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />
  );
}
`;
fs.writeFileSync(path.join(compDir, 'Footer.jsx'), footerJsx);

// Generate Layout.jsx
const layoutJsx = `import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
`;
fs.writeFileSync(path.join(compDir, 'Layout.jsx'), layoutJsx);

// Update Home.jsx to only use mainHtml
// We need to preserve the interceptor in Home since mainHtml might have links
const newHomeCode = code.substring(0, startIndex) + mainHtml.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$') + code.substring(endIndex);
fs.writeFileSync(homeFile, newHomeCode);

console.log("Extraction complete!");
