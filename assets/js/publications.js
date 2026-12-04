const renderPublication = (publication) => {
  const article = document.createElement("article");
  if (publication.id) article.id = publication.id;

  const year = document.createElement("p");
  year.className = "pub-year";
  year.textContent = publication.year;

  const details = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = publication.title;

  const authors = document.createElement("p");
  const highlightedName = "Duan, Y.";
  const nameIndex = publication.authors.indexOf(highlightedName);
  if (nameIndex < 0) {
    authors.textContent = publication.authors;
  } else {
    authors.append(document.createTextNode(publication.authors.slice(0, nameIndex)));
    const emphasis = document.createElement("strong");
    emphasis.textContent = highlightedName;
    authors.append(emphasis, document.createTextNode(publication.authors.slice(nameIndex + highlightedName.length)));
  }

  const venue = document.createElement("p");
  venue.className = "venue";
  venue.textContent = publication.venue;
  details.append(title, authors, venue);

  const link = document.createElement("a");
  link.href = publication.url;
  link.setAttribute("aria-label", publication.ariaLabel || `Open ${publication.title}`);
  link.textContent = "↗";

  article.append(year, details, link);
  return article;
};

document.querySelectorAll("[data-publications]").forEach(async (list) => {
  try {
    const response = await fetch(list.dataset.publicationsSrc, { cache: "no-cache" });
    if (!response.ok) throw new Error(`Publication data request failed: ${response.status}`);
    const publications = await response.json();
    const limit = Number.parseInt(list.dataset.limit || "0", 10);
    const visiblePublications = limit > 0 ? publications.slice(0, limit) : publications;
    list.replaceChildren(...visiblePublications.map(renderPublication));
  } catch (error) {
    console.error("Could not load shared publication records.", error);
  }
});
