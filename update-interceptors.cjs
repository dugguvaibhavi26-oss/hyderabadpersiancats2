const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  path.join(__dirname, 'src', 'components', 'Header.jsx'),
  path.join(__dirname, 'src', 'pages', 'Home.jsx')
];

const interceptorCode = `const handleClick = (e) => {
      let targetNode = e.target;
      while (targetNode && targetNode.tagName !== 'A') {
        targetNode = targetNode.parentNode;
      }
      if (targetNode && targetNode.tagName === 'A') {
        const href = targetNode.getAttribute('href');
        if (href && !href.startsWith('javascript:')) {
          e.preventDefault();
          let target = href;
          if (href.startsWith('http') || href.startsWith('//')) {
            try {
              const url = new URL(href.startsWith('//') ? 'https:' + href : href);
              target = url.pathname + url.search;
            } catch (err) {
              target = '/';
            }
          }
          if (target !== '' && !target.startsWith('#')) {
            navigate(target);
          }
        }
      }
    };`;

filesToUpdate.forEach(file => {
  if (fs.existsSync(file)) {
    let code = fs.readFileSync(file, 'utf-8');
    
    // Replace the old handleClick logic with the new one
    // We use a regex that matches the entire handleClick function
    const oldLogicRegex = /const handleClick = \(e\) => \{[\s\S]*?\};/;
    if (oldLogicRegex.test(code)) {
      code = code.replace(oldLogicRegex, interceptorCode);
      fs.writeFileSync(file, code);
      console.log("Updated interceptor in " + file);
    } else {
      console.log("Could not find handleClick in " + file);
    }
  }
});
