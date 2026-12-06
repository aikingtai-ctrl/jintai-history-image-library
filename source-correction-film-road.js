/* Keep the 1967 Taiwan film The Road separate from Two for the Road. */
(() => {
  const wid = "src-212567cf6648b055";
  const id = "film:" + wid;
  const source = "https://www.wikidata.org/wiki/Q22100282";
  const oldImdb = "https://www.imdb.com/title/tt0062407/mediaindex/";
  const imdb = "https://www.imdb.com/title/tt7176712/mediaindex/";
  const goldenHorse = "https://www.goldenhorse.org.tw/awards/nw/?ins=1&sc=8&search_regist_year=1968&serach_type=award";

  const previousSource = window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection = function (record) {
    if (previousSource) previousSource(record);
    if (!record || record.id !== id || !String(record.src || "").includes(source)) return record;
    record.src = record.src.replace(oldImdb, imdb);
    if (record.film && record.film.wid === wid && Array.isArray(record.film.sources)) {
      record.film.sources.forEach(item => {
        if (item.site === "IMDb" && item.url === oldImdb) item.url = imdb;
      });
      if (!record.film.sources.some(item => item.url === goldenHorse)) {
        record.film.sources.push({site: "金马奖第6届官方获奖页", url: goldenHorse});
      }
    }
    return record;
  };

  const previousWork = window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection = function (work) {
    if (previousWork) previousWork(work);
    if (work && work.wid === wid && String(work.src || "").includes(source)) {
      work.src = work.src.replace(oldImdb, imdb);
    }
    return work;
  };

  const previousCatalogue = window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection = function (work) {
    if (previousCatalogue) previousCatalogue(work);
    if (!work || work.id !== wid || !Array.isArray(work.sources) ||
        !work.sources.some(item => item.url === source)) return work;
    work.sources.forEach(item => {
      if (item.site === "IMDb" && item.url === oldImdb) item.url = imdb;
    });
    if (!work.sources.some(item => item.url === goldenHorse)) {
      work.sources.push({site: "金马奖第6届官方获奖页", url: goldenHorse});
    }
    return work;
  };

  window.JINTAI_FILM_ROAD_CORRECTION = Object.freeze({id, wid, source, imdb, goldenHorse,
    rejectedImage: "film-ai/src-212567cf6648b055.jpg"});
})();
