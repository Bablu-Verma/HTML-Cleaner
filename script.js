const style = `
<style>

/* ===== THEME ===== */
:root {
    --bg: #f3f4f6;
    --card: #ffffff;
    --text: #111827;
    --muted: #6b7280;
    --primary: #2563eb;
    --border: #e5e7eb;
}

@media (prefers-color-scheme: dark) {
    :root {
        --bg: #0f172a;
        --card: #111827;
        --text: #e5e7eb;
        --muted: #9ca3af;
        --primary: #3b82f6;
        --border: #1f2937;
    }
}

/* ===== RESET ===== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: system-ui, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.7;
    padding: 24px;
}

/* ===== LAYOUT ===== */
body > * {
    max-width: 900px;
    margin: auto;
    background: var(--card);
    padding: 28px;
    border-radius: 14px;
    border: 1px solid var(--border);
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}

/* ===== HEADINGS ===== */
h1 { font-size: 32px; margin-bottom: 18px; }
h2 { font-size: 26px; margin-bottom: 16px; }
h3 { font-size: 22px; margin-bottom: 14px; }
h4 { font-size: 18px; margin-bottom: 12px; }
h5 { font-size: 16px; margin-bottom: 10px; }
h6 { font-size: 14px; margin-bottom: 8px; }

/* ===== TEXT ===== */
p { margin-bottom: 14px; }
small { color: var(--muted); }
strong { font-weight: 600; }
em { font-style: italic; }
mark { background: yellow; }

/* ===== LINKS ===== */
a {
    color: var(--primary);
    text-decoration: none;
}
a:hover { text-decoration: underline; }

/* ===== LISTS ===== */
ul, ol {
    padding-left: 22px;
    margin-bottom: 14px;
}
li { margin-bottom: 6px; }
dl { margin-bottom: 14px; }
dt { font-weight: bold; }
dd { margin-left: 20px; }

/* ===== MEDIA ===== */
img, video {
    max-width: 100%;
    border-radius: 10px;
    margin: 12px 0;
}
figure { margin: 12px 0; }
figcaption { font-size: 13px; color: var(--muted); }

/* ===== TABLE ===== */
table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 18px;
    font-size: 14px;
}
th, td {
    border: 1px solid var(--border);
    padding: 10px;
}
th {
    background: rgba(0,0,0,0.03);
}

/* ===== FORM ===== */
form { margin-bottom: 16px; }

input, textarea, select {
    width: 100%;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: 8px;
    margin-bottom: 10px;
    background: var(--card);
    color: var(--text);
}

input:focus, textarea:focus, select:focus {
    outline: 2px solid var(--primary);
}

label {
    display: block;
    margin-bottom: 6px;
    font-weight: 500;
}

/* ===== BUTTON ===== */
button {
    background: var(--primary);
    color: white;
    border: none;
    padding: 9px 16px;
    border-radius: 8px;
    cursor: pointer;
}
button:hover { opacity: 0.9; }

/* ===== CODE ===== */
pre {
    background: #0f172a;
    color: #f9fafb;
    padding: 14px;
    border-radius: 10px;
    overflow-x: auto;
}
code {
    background: var(--border);
    padding: 3px 6px;
    border-radius: 6px;
}

/* ===== QUOTES ===== */
blockquote {
    border-left: 4px solid var(--primary);
    padding-left: 12px;
    color: var(--muted);
    margin: 12px 0;
}
q { font-style: italic; }

/* ===== MISC ===== */
hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 20px 0;
}

details {
    margin: 10px 0;
    cursor: pointer;
}
summary {
    font-weight: 600;
}

/* ===== IFRAME ===== */
iframe {
    width: 100%;
    border-radius: 10px;
    margin: 12px 0;
}

/* ===== PROGRESS ===== */
progress {
    width: 100%;
    height: 10px;
}

/* ===== SCROLL ===== */
html {
    scroll-behavior: smooth;
}

/* ===== MOBILE ===== */
@media (max-width: 600px) {
    body { padding: 14px; }
    body > * { padding: 18px; }

    h1 { font-size: 26px; }
    h2 { font-size: 22px; }
}

</style>
`;

function cleanHTML() {
  let dirty = document.getElementById("inputHTML").value;

  if (!dirty.trim()) {
    alert("Please paste some HTML first!");
    return;
  }

  // --- Your cleaning rules ---
  dirty = dirty.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  dirty = dirty.replace(/<link[^>]*>/gi, "");
  dirty = dirty.replace(/<o:p>[\s\S]*?<\/o:p>/gi, "");
  dirty = dirty.replace(/\s*data-[a-z-]+="[^"]*"/gi, "");
  dirty = dirty.replace(/\s*class="[^"]*"/gi, "");
  dirty = dirty.replace(/\s*nonce="[^"]*"/gi, "");
  dirty = dirty.replace(/\s*align="[^"]*"/gi, "");
  dirty = dirty.replace(/\s*target="[^"]*"/gi, "");
  dirty = dirty.replace(/\s*crossorigin="[^"]*"/gi, "");
  dirty = dirty.replace(/\n\s*\n/g, "\n");
  dirty = dirty.replace(/^\s+|\s+$/g, "");

  const inputLen = document.getElementById("inputHTML").value.length;
  const outputLen = dirty.length;
  const removed = inputLen - outputLen;
  const percent = inputLen > 0 ? ((removed / inputLen) * 100).toFixed(1) : 0;

  document.getElementById("outputHTML").value = dirty;
  document.getElementById("outputCount").textContent = outputLen + " chars";

  // Show stats
  document.getElementById("statsBar").classList.remove("hidden");
  document.getElementById("statInput").textContent = inputLen;
  document.getElementById("statOutput").textContent = outputLen;
  document.getElementById("statRemoved").textContent = removed;
  document.getElementById("statPercent").textContent = percent;
}

function copyOutput() {
  const output = document.getElementById("outputHTML");
  if (!output.value.trim()) {
    alert("Nothing to copy!");
    return;
  }
  navigator.clipboard.writeText(output.value).then(() => {
    alert("✅ Copied to clipboard!");
  });
}

function clearAll() {
  document.getElementById("inputHTML").value = "";
  document.getElementById("outputHTML").value = "";
  document.getElementById("inputCount").textContent = "0 chars";
  document.getElementById("outputCount").textContent = "0 chars";
  document.getElementById("statsBar").classList.add("hidden");
}

function updateCount() {
  const len = document.getElementById("inputHTML").value.length;
  document.getElementById("inputCount").textContent = len + " chars";
}

function downloadHTML() {
  let content = document.getElementById("outputHTML").value;

  if (!content.trim()) {
    alert("Nothing to download!");
    return;
  }

  // 👇 Filename
  let fileName = prompt("Enter file name:", "clean");

  if (fileName === null) return;

  fileName = fileName.trim() || "clean";

  if (!fileName.toLowerCase().endsWith(".html")) {
    fileName += ".html";
  }

  // 👇 Your default CSS (Tailwind-like styling)

  // 👇 Wrap HTML with structure + style
  const finalHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${fileName}</title>
${style}
</head>
<body>
<div class="container">
${content}
</div>
</body>
</html>
`;

  // 👇 Create file
  const blob = new Blob([finalHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();

  URL.revokeObjectURL(url);
}
