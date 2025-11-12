// Список тем для генерации (можно расширять)
const topics = [
  "How to get free website traffic",
  "Top SEO tools for beginners",
  "How to use ChatGPT for marketing",
  "Affiliate marketing strategies 2025",
  "Building backlinks automatically"
];

// Генерация случайной статьи
function generateArticle() {
  const topic = topics[Math.floor(Math.random() * topics.length)];
  const content = `
    <h2>${topic}</h2>
    <p>${generateParagraph()}</p>
    <p>${generateParagraph()}</p>
  `;
  
  const articleName = article-${Date.now()}.html;
  saveArticle(articleName, content);
}

function generateParagraph() {
  return "AI-generated insights on this topic. Stay tuned for daily SEO articles crafted for better Google visibility.";
}

// Имитируем создание файла (в реальности можно позже подключить API GitHub)
function saveArticle(name, content) {
  const link = document.createElement("a");
  link.href = name;
  link.textContent = name.replace(".html", "");
  document.getElementById("articles").appendChild(link);
  document.getElementById("articles").appendChild(document.createElement("br"));
  console.log("New article generated:", name);
}

// Автоматически создаёт статью каждый день (для теста – каждые 10 сек)
setInterval(generateArticle, 10000);
