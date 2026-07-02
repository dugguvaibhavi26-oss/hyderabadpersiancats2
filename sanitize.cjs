const fs = require('fs');
const path = require('path');

const homeFile = path.join(__dirname, 'src', 'pages', 'Home.jsx');

let code = fs.readFileSync(homeFile, 'utf-8');

// 1. Update imports
code = code.replace("import React from 'react';", "import React, { useEffect } from 'react';\nimport { useNavigate } from 'react-router-dom';");
code = code.replace("import './App.css';", "import '../App.css';");

// 2. Rename function
code = code.replace("function App() {", "function Home() {");
code = code.replace("export default App;", "export default Home;");

// 3. Add link interceptor inside Home
const interceptor = `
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
`;

code = code.replace("function Home() {", "function Home() {\n" + interceptor);

// 4. Sanitize absolute URLs in the raw HTML string
// Replace https://headsupfortails.com/paths with /paths
code = code.replace(/https:\/\/headsupfortails\.com\//g, '/');
// Optionally block out some major external domains
code = code.replace(/href="https:\/\/(www\.)?(facebook|instagram|twitter|youtube)\.com[^"]*"/gi, 'href="#"');

fs.writeFileSync(homeFile, code);

console.log("Sanitized Home.jsx!");
