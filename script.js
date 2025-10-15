const searchInput = document.getElementById("searchInput");
const resultsList = document.getElementById("results");
const message = document.getElementById("message");
const loader = document.getElementById("loader");

let typingTimer;
const delay = 400;

function highlightTerm(text, term) {
  if (!term) return text;
  const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
}

searchInput.addEventListener("input", () => {
  clearTimeout(typingTimer);
  const term = searchInput.value.trim();

  if (!term) {
    resultsList.innerHTML = "";
    message.textContent = "Unesite pojam za pretragu.";
    return;
  }

  typingTimer = setTimeout(() => {
    fetchData(term);
  }, delay);
});

async function fetchData(term) {
  loader.style.display = "block";
  message.textContent = "";
  resultsList.innerHTML = "";

  try {
    const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song`);
    const data = await response.json();

    loader.style.display = "none";

    if (!data.results.length) {
      message.textContent = `Nema rezultata za "${term}".`;
      return;
    }

    data.results.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `${highlightTerm(item.trackName, term)} — ${highlightTerm(item.artistName, term)}`;
      resultsList.appendChild(li);
    });

  } catch (error) {
    loader.style.display = "none";
    message.textContent = "Došlo je do pogreške pri dohvaćanju podataka.";
  }
}