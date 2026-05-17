const statusEl = document.querySelector("#status");
const resultsEl = document.querySelector("#results");
const wikiPanel = document.querySelector("#wiki-panel");
const newsPanel = document.querySelector("#news-panel");
const searchBtn = document.querySelector("#search-btn");

export const showStatus = (message, isError = false) => {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
};

export const hideStatus = () => {
  statusEl.textContent = "";
  statusEl.classList.remove("error");
};

export const showResults = () => {
  resultsEl.classList.remove("hidden");
};
export const hideResults = () => {
  resultsEl.classList.add("hidden");
};

export const clearPanels = () => {
  wikiPanel.replaceChildren();
  newsPanel.replaceChildren();
};

export const setLoading = (isLoading) => {
  if (typeof isLoading !== "boolean") return;
  searchBtn.disabled = isLoading;
  if (isLoading) {
    showStatus("Loading..");
  }
};

export const renderWikiPanel = (data) => {
  const { title, description, pageLink } = data;
  if (!title || !description || !pageLink) return;

  const titleP = document.createElement("p");
  titleP.textContent = title;

  const descriptionP = document.createElement("p");
  descriptionP.textContent = description;

  const linkP = document.createElement("a");
  linkP.setAttribute("href", pageLink);
  linkP.setAttribute("target", "_blank");
  linkP.setAttribute("rel", "noopener noreferrer");
  linkP.textContent = "Article Link";

  wikiPanel.appendChild(titleP);
  wikiPanel.appendChild(descriptionP);
  wikiPanel.appendChild(linkP);
};

export const renderNewsPanel = (articles) => {
  if (!articles.length) return;

  articles.forEach((article) => {
    if (!article?.title || !article?.description) return;
    const articleContainer = document.createElement("div");
    articleContainer.classList.add("panel-space");

    const titleP = document.createElement("p");
    titleP.textContent = article.title;

    const descriptionP = document.createElement("p");
    descriptionP.textContent = article.description;

    articleContainer.appendChild(titleP);
    articleContainer.appendChild(descriptionP);
    newsPanel.appendChild(articleContainer);
  });
};
