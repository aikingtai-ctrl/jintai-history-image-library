/* Separate namesake film identities, evidence, prompts and images. Raw shards stay archived. */
(() => {
  const sing = Object.freeze({
    wid: "src-13d58c17d37785e6", identity: "https://en.wikipedia.org/wiki/Sing_(2016_American_film)",
    wrongQ: "https://www.wikidata.org/wiki/Q28528118", q: "https://www.wikidata.org/wiki/Q20762698",
    imdb: "https://www.imdb.com/title/tt3470600/mediaindex/",
    official: "https://www.illumination.com/movie/sing/",
    officialSite: "Illumination 官方作品页（仅核作品，非单图出处与许可）",
    globes: "https://goldenglobes.com/film/sing/"
  });
  const tomorrow = Object.freeze({
    wid: "src-wd-q21855700", q: "https://www.wikidata.org/wiki/Q21855700",
    oldImdb: "https://www.imdb.com/title/tt1964418/mediaindex/",
    imdb: "https://www.imdb.com/title/tt4449576/mediaindex/",
    official: "https://www.unifrance.org/film/39638/demain",
    officialSite: "Unifrance 官方作品页（仅核作品，非单图出处与许可）"
  });
  const badTomorrowPrompts = new Set([
    "VP-src-wd-q21855700-01", "VP-src-wd-q21855700-02", "VP-src-wd-q21855700-03"
  ]);
  const badTomorrowFrames = new Set([
    "IM-src-wd-q21855700-rm3201512448-01",
    "IM-src-wd-q21855700-rm2776168192-02",
    "IM-src-wd-q21855700-rm2759390976-03"
  ]);
  const singBrief = "2016 年 · 美国动画音乐喜剧 · 导演 Garth Jennings；3 条同片来源视觉提示词；65 条错绑匈牙利短片的旧提示词已隔离。代表 AI 参考图非原片帧，图权待核。";
  const tomorrowBrief = "2015 年 · 法国纪录片 · 导演 梅拉妮·洛朗、西里爾·迪翁；3 条错绑《Tomorrowland》的来源画面及代表图已隔离；33 条既有创作笔记无逐帧来源，待核。";

  function caseFor(wid) { return wid === sing.wid ? sing : wid === tomorrow.wid ? tomorrow : null; }
  function matchesText(value, c) {
    const text = String(value || "");
    return c === sing ? text.includes(sing.identity) && text.includes(sing.imdb)
      : text.includes(tomorrow.q) && (text.includes(tomorrow.oldImdb) || text.includes(tomorrow.imdb));
  }
  function matchesIndexSource(value, c) {
    return value === (c === sing ? sing.identity : tomorrow.q);
  }
  function correctText(value, c) {
    const parts = String(value || "").split("；").filter(Boolean)
      .filter(url => c !== sing || !url.startsWith(sing.wrongQ + "#"))
      .map(url => c === sing && url === sing.wrongQ ? sing.q
        : c === tomorrow && url === tomorrow.oldImdb ? tomorrow.imdb : url);
    if (c === sing && !parts.includes(sing.q)) parts.push(sing.q);
    if (!parts.includes(c.official)) parts.push(c.official);
    return parts.join("；");
  }
  function matchesSources(sources, c) {
    if (!Array.isArray(sources)) return false;
    return c === sing
      ? sources.some(item => item?.url === sing.identity) && sources.some(item => item?.url === sing.imdb)
      : sources.some(item => item?.url === tomorrow.q) &&
        sources.some(item => item?.url === tomorrow.oldImdb || item?.url === tomorrow.imdb);
  }
  function correctSources(sources, c) {
    for (let i = sources.length - 1; i >= 0; i--) {
      const item = sources[i];
      if (typeof item?.url !== "string") continue;
      if (c === sing && item.url.startsWith(sing.wrongQ + "#")) sources.splice(i, 1);
      else if (c === sing && item.url === sing.wrongQ) {
        item.url = sing.q; item.site = "Wikidata"; item.identity = true;
      } else if (c === tomorrow && item.url === tomorrow.oldImdb) item.url = tomorrow.imdb;
    }
    if (c === sing && !sources.some(item => item?.url === sing.q))
      sources.push({site: "Wikidata", url: sing.q, identity: true});
    if (!sources.some(item => item?.url === c.official))
      sources.push({site: c.officialSite, url: c.official, identity: true});
  }
  function correctAwards(awards, c) {
    if (c !== sing || !Array.isArray(awards)) return;
    awards.splice(0, awards.length,
      {festival: "金球奖最佳动画长片", award: "金球奖最佳动画长片（提名）", year: 2017,
       url: sing.globes, recipient_scope: "film",
       evidence: {type: "Golden Globes 官方单片提名页", winner: false, reference_url: sing.globes}},
      {festival: "金球奖最佳原创歌曲", award: "金球奖最佳原创歌曲（《Faith》提名）", year: 2017,
       url: sing.globes, recipient_scope: "film",
       evidence: {type: "Golden Globes 官方单片提名页", winner: false, reference_url: sing.globes}}
    );
  }
  function badPrompt(record) {
    const id = String(record?.id || "");
    return badTomorrowPrompts.has(id) ||
      (id.startsWith("YS-") && id.includes("-" + sing.wid + "-"));
  }

  const previousSource = window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection = function (record) {
    if (previousSource) previousSource(record);
    const c = caseFor(record?.film?.wid || String(record?.id || "").replace(/^film:/, ""));
    if (!c || record?.id !== "film:" + c.wid || !matchesIndexSource(record.src, c)) return record;
    record.brief = c === sing ? singBrief : tomorrowBrief;
    if (Object.prototype.hasOwnProperty.call(record, "anchor")) record.anchor = record.brief;
    if (c === sing) record.sub = "美国";
    if (record.film?.wid === c.wid) {
      if (c === sing) {
        record.film.region = "美国";
        record.film.director = "Garth Jennings";
        record.film.description_count = 0;
      } else record.film.description_count = 33;
      if (matchesSources(record.film.sources, c)) correctSources(record.film.sources, c);
      correctAwards(record.film.awards, c);
      if (!record.film.official_page) record.film.official_page = c.official;
    }
    return record;
  };

  const previousWork = window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection = function (work) {
    if (previousWork) previousWork(work);
    const c = caseFor(work?.wid);
    if (!c || !matchesText(work.src, c)) return work;
    work.src = correctText(work.src, c);
    if (!work.official_page) work.official_page = c.official;
    if (c === sing) {
      work.region = "美国"; work.dir = "Garth Jennings";
      work.genre = "Animated/Comedy/Musical"; work.kinds = []; work.n = 3;
      work.look = "3 条同片来源视觉提示词；65 条错绑匈牙利短片的旧提示词已隔离。代表 AI 图仅作概念参考，非原片帧，图权待核。";
      work._q = [work.t, work.te, work.dir, work.look].filter(Boolean).join(" ").toLowerCase();
    } else {
      work.n = 33;
      work.look = "3 条错绑《Tomorrowland》的来源画面及旧代表图已隔离；33 条既有创作笔记无逐帧来源，待核。";
    }
    return work;
  };

  const previousCatalogue = window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection = function (work) {
    if (previousCatalogue) previousCatalogue(work);
    const c = caseFor(work?.id);
    if (!c || !matchesSources(work.sources, c)) return work;
    correctSources(work.sources, c);
    correctAwards(work.awards, c);
    if (c === sing) {
      work.director = "Garth Jennings"; work.region = "美国";
      work.genres = ["Animated", "Comedy", "Musical"];
      work._gen = ["动画", "喜剧", "歌舞"]; work._reg = ["美国"];
      work.aliases = ["Sing"]; work.classics = [];
      work.description_count = 0; work.ref_count = 3;
      work.prompt_count = 3; work.visual_prompt_count = 3; work.legacy_prompt_count = 0;
      work.status = "3 条同片来源视觉提示词；65 条错绑匈牙利短片的旧提示词和 41 条无逐片证据的榜单已隔离。";
    } else {
      work.ref_count = 0; work.prompt_count = 33;
      work.visual_prompt_count = 0; work.legacy_prompt_count = 33;
      work.status = "3 条错绑《Tomorrowland》的来源画面及旧代表图已隔离；33 条既有创作笔记无逐帧来源，待核。";
    }
    return work;
  };

  const previousQuarantine = window.isJintaiFilmPromptQuarantined;
  window.isJintaiFilmPromptQuarantined = record =>
    !!(previousQuarantine && previousQuarantine(record)) || badPrompt(record);
  const previousPromptFilter = window.filterJintaiFilmPrompts;
  window.filterJintaiFilmPrompts = function (wid, records) {
    const prior = previousPromptFilter ? previousPromptFilter(wid, records) : records;
    return (wid === sing.wid || wid === tomorrow.wid) && Array.isArray(prior)
      ? prior.filter(record => !badPrompt(record)) : prior;
  };
  const previousFrameFilter = window.filterJintaiFilmFrames;
  window.filterJintaiFilmFrames = function (wid, records) {
    const prior = previousFrameFilter ? previousFrameFilter(wid, records) : records;
    return wid === tomorrow.wid && Array.isArray(prior)
      ? prior.filter(record => !badTomorrowFrames.has(record?.[0])) : prior;
  };
  if (window.FILM_AI_REFERENCE_LABELS)
    window.FILM_AI_REFERENCE_LABELS[sing.wid] = "AI 概念参考图 · 非原片帧 · 图权待核";
  window.JINTAI_FILM_SING_TOMORROW_CORRECTION = Object.freeze({sing, tomorrow});
})();
