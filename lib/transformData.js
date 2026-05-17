export const transformWikiData = (wikiData) => {
  const title = wikiData?.title ?? "";
  const description = wikiData?.description ?? "";
  const pageLink = wikiData?.content_urls?.desktop?.page ?? "";

  return { title, description, pageLink };
};

export const transformNewsData = (newsData) => {
  return newsData?.articles ?? [];
};
