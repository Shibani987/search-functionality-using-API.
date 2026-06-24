const form = document.querySelector('#searchForm');
const input = document.querySelector('#searchInput');
const results = document.querySelector('#results');
const statusText = document.querySelector('#statusText');
const submitButton = form.querySelector('button');

const API_URL = 'https://en.wikipedia.org/w/api.php';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = input.value.trim();

  if (!query) {
    setStatus('Type something to search.');
    input.focus();
    return;
  }

  searchWikipedia(query);
});

async function searchWikipedia(query) {
  setLoading(true);
  setStatus(`Searching for "${query}"...`);
  results.innerHTML = '';

  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: query,
    gsrlimit: '10',
    prop: 'extracts|info',
    exintro: '1',
    explaintext: '1',
    exsentences: '2',
    inprop: 'url',
    format: 'json',
    origin: '*'
  });

  try {
    const response = await fetch(`${API_URL}?${params.toString()}`);

    if (!response.ok) {
      throw new Error('The search API did not respond successfully.');
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    if (!pages.length) {
      setStatus(`No results found for "${query}".`);
      renderEmptyState('Try a broader search term.');
      return;
    }

    const sortedPages = pages.sort((first, second) => first.index - second.index);
    renderResults(sortedPages);
    setStatus(`Showing ${sortedPages.length} result${sortedPages.length === 1 ? '' : 's'} for "${query}".`);
  } catch (error) {
    setStatus('Something went wrong while searching.');
    renderEmptyState('Check your internet connection and try again.');
  } finally {
    setLoading(false);
  }
}

function renderResults(pages) {
  const fragment = document.createDocumentFragment();

  pages.forEach((page) => {
    const card = document.createElement('article');
    card.className = 'result-card';

    const title = document.createElement('h2');
    title.textContent = page.title;

    const extract = document.createElement('p');
    extract.textContent = page.extract || 'No preview is available for this article.';

    const link = document.createElement('a');
    link.href = page.fullurl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Read article';

    card.append(title, extract, link);
    fragment.append(card);
  });

  results.append(fragment);
}

function renderEmptyState(message) {
  const emptyState = document.createElement('div');
  emptyState.className = 'empty-state';
  emptyState.textContent = message;
  results.append(emptyState);
}

function setStatus(message) {
  statusText.textContent = message;
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  submitButton.textContent = isLoading ? 'Searching...' : 'Search';
}
