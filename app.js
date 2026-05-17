import { fetchData } from "./lib/fetchData.js";
import { transformWikiData, transformNewsData } from "./lib/transformData.js";
import {
  showStatus,
  showResults,
  hideResults,
  clearPanels,
  setLoading,
  renderWikiPanel,
  renderNewsPanel,
  hideStatus,
} from "./lib/domHelpers.js";

const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");

const WIKI_URL = (query) =>
  `https://en.wikipedia.org/api/rest_v1/page/summary/${query}`;
const NEWS_URL = (query) =>
  `https://gnews.io/api/v4/search?q=${query}&lang=en&max=6&apikey=API_KEY`;

const handleSearch = async () => {
  const value = searchInput.value;
  if (!value.toLowerCase().trim()) return;

  try {
    setLoading(true);
    clearPanels();
    hideResults();

    const [wikiData, newsData] = await Promise.all([
      fetchData(WIKI_URL(value)),
      fetchData(NEWS_URL(value)),
    ]);

    const wikiCleanData = transformWikiData(wikiData);
    const newsCleanData = transformNewsData(newsData);

    renderWikiPanel(wikiCleanData);
    renderNewsPanel(newsCleanData);
    showResults();
    hideStatus();
  } catch (error) {
    showStatus("Error during fetching", true);
  } finally {
    searchBtn.disabled = false;
  }
};

searchBtn.addEventListener("click", handleSearch);
