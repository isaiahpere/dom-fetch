const controllers = new Map();

export const fetchData = async (url) => {
  if (controllers.has(url)) {
    controllers.get(url).abort();
  }
  const controller = new AbortController();
  controllers.set(url, controller);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error("HTTP ERROR: Fetch failed.");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    if (error.name !== "AbortError") {
      throw error;
    }
  } finally {
    controllers.delete(url);
  }
};
