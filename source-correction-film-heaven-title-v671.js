/* Correct the English title of TVB's 天與地; retain its stable ID and image archive. */
(()=>{
  const fix=Object.freeze({
    wid:'sweetness-in-the-salt-2011',
    title:'天与地',
    wrong:'Sweetness in the Salt',
    correct:'When Heaven Burns',
    imdb:'https://www.imdb.com/title/tt2165489/mediaindex/',
    official:'https://tvbanywherena.com/series/1752-When-Heaven-Burns',
    site:'TVB Anywhere《天與地 / When Heaven Burns》官方剧集页'
  });
  const scope='仅核 2011 年 TVB《天與地》的作品身份；原英文名误串另一部《碧血鹽梟》，原 WID 与归档 JPEG 保留；单帧出处、首发及图权未证';
  const append=(value,url)=>{const s=String(value||'');return s.includes(url)?s:s+(s?'；':'')+url;};
  const clearWrongAlias=work=>{
    if(Array.isArray(work.aliases))work.aliases=work.aliases.filter(name=>name!==fix.wrong);
    if(Object.prototype.hasOwnProperty.call(work,'_q'))delete work._q;
  };
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    if(!work||work.wid!==fix.wid||work.t!==fix.title||!String(work.src||'').includes(fix.imdb))return work;
    work.te=fix.correct;
    clearWrongAlias(work);
    work.src=append(work.src,fix.official);
    work.official_page=fix.official;
    work.work_source_scope=scope;
    work.source_caution='旧英文名误串《碧血鹽梟》；请以 TVB 官方英文名 When Heaven Burns 为准';
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    if(!work||work.id!==fix.wid||work.title!==fix.title||!Array.isArray(work.sources)||!work.sources.some(source=>source.url===fix.imdb||source.url===fix.official))return work;
    work.title_en=fix.correct;
    clearWrongAlias(work);
    if(!work.sources.some(source=>source.url===fix.official))work.sources.push({site:fix.site,url:fix.official,identity:true,scope:'work_identity_only'});
    work.official_page=fix.official;
    work.work_source_scope=scope;
    work.source_caution='旧英文名误串《碧血鹽梟》；请以 TVB 官方英文名 When Heaven Burns 为准';
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    if(!record||record.id!=='film:'+fix.wid||!String(record.src||'').includes(fix.imdb))return record;
    if(typeof record.title==='string')record.title=record.title.replaceAll(fix.wrong,fix.correct);
    record.src=append(record.src,fix.official);
    record.work_source_scope=scope;
    record.source_caution='旧英文名误串《碧血鹽梟》；请以 TVB 官方英文名 When Heaven Burns 为准';
    if(record.film?.wid===fix.wid){
      if(Object.prototype.hasOwnProperty.call(record.film,'te'))record.film.te=fix.correct;
      if(Object.prototype.hasOwnProperty.call(record.film,'title_en'))record.film.title_en=fix.correct;
      clearWrongAlias(record.film);
    }
    if(Object.prototype.hasOwnProperty.call(record,'_q'))delete record._q;
    return record;
  };
  window.JINTAI_FILM_HEAVEN_TITLE_V671=fix;
})();
