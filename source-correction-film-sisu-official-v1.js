/* One verified work-page link. The film source and concept-image records remain unchanged. */
(() => {
  const wid = "src-wd-q125020375";
  const source = "https://en.wikipedia.org/wiki/Sisu%3A_Road_to_Revenge";
  const official = "https://www.sonypictures.com/movies/sisuroadtorevenge";
  const previous = window.applyJintaiFilmWorkCorrection;

  window.applyJintaiFilmWorkCorrection = function (work) {
    if (previous) previous(work);
    if (work?.wid === wid && work.src === source && !work.official_page) {
      work.official_page = official;
    }
    return work;
  };
})();
