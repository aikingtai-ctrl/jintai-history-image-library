/* Separate the 2019 animated White Snake from the Cantonese opera Snake White. */
(() => {
  const wid = "white-snake-2019";
  const id = "film:" + wid;
  const wrongQ = "https://www.wikidata.org/wiki/Q125988394";
  const correctQ = "https://www.wikidata.org/wiki/Q60566698";
  const distributor = "https://gkids.com/films/white-snake/";

  function correctSources(sources) {
    if (!Array.isArray(sources)) return;
    for (let i = sources.length - 1; i >= 0; i--) {
      const item = sources[i];
      if (typeof item?.url !== "string") continue;
      if (item.url.startsWith(wrongQ + "#")) sources.splice(i, 1);
      else if (item.url === wrongQ) {
        item.url = correctQ;
        item.site = "Wikidata";
        item.identity = true;
      }
    }
    if (!sources.some(item => item.url === correctQ)) {
      sources.push({site: "Wikidata", url: correctQ, identity: true});
    }
    if (!sources.some(item => item.url === distributor)) {
      sources.push({site: "GKIDS 发行方影片原页", url: distributor, identity: true});
    }
  }

  function correctSourceText(source) {
    const parts = String(source || "").split("；").filter(Boolean)
      .filter(url => !url.startsWith(wrongQ + "#"))
      .map(url => url === wrongQ ? correctQ : url);
    if (!parts.includes(correctQ)) parts.push(correctQ);
    if (!parts.includes(distributor)) parts.push(distributor);
    return parts.join("；");
  }

  const previousSource = window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection = function (record) {
    if (previousSource) previousSource(record);
    if (!record || record.id !== id) return record;
    record.src = correctQ;
    if (record.film && record.film.wid === wid) correctSources(record.film.sources);
    return record;
  };

  const previousWork = window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection = function (work) {
    if (previousWork) previousWork(work);
    if (work && work.wid === wid) work.src = correctSourceText(work.src);
    return work;
  };

  const previousCatalogue = window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection = function (work) {
    if (previousCatalogue) previousCatalogue(work);
    if (work && work.id === wid) correctSources(work.sources);
    return work;
  };

  window.JINTAI_FILM_WHITE_SNAKE_CORRECTION = Object.freeze({id, wid, correctQ, distributor});
})();
