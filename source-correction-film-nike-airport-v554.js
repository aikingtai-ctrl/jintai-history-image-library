/* Nike Airport '98: correct the work source; quarantine the unrelated 1994-labelled JPEG separately. */
(()=>{
  const wid='nike-airport-1998';
  const old='https://www.imdb.com/title/tt0133966/mediaindex/';
  const nike='https://about.nike.com/en-GB/magazine/the-four-years-that-launched-nike-football';
  const agency='https://www.wk.com/work/nike-brasileiragem/';
  const caution='旧 IMDb tt0133966 实为《Alptraum im Airport》；旧 JPEG 标有“BRASIL 94”，已隔离；作品级页面不证明单帧来源或使用权';
  const scope='仅核 Nike Airport 1998 广告身份；未核单帧、首发图片或图权';
  function fixSources(work){
    const sources=work?.sources;
    if(!Array.isArray(sources))return;
    for(let i=sources.length-1;i>=0;i--)if(sources[i]?.url===old)sources.splice(i,1);
    if(!sources.some(x=>x?.url===nike))sources.push({site:'Nike 官方广告史',url:nike,identity:true,scope:'work_identity_only'});
    if(!sources.some(x=>x?.url===agency))sources.push({site:'Wieden+Kennedy 官方作品说明',url:agency,identity:true,scope:'work_identity_only'});
    work.legacy_unverified_source_url=old;
    work.official_page=nike;
    work.source_caution=caution;
    work.work_source_scope=scope;
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    if(!work||work.wid!==wid)return work;
    if(String(work.src||'').includes(old))work.src=String(work.src).replaceAll(old,nike+'；'+agency);
    if(String(work.src||'').includes(nike)){
      if(!work.src.includes(caution))work.src+='；'+caution;
      work.legacy_unverified_source_url=old;
      work.official_page=nike;
      work.source_caution=caution;
      work.work_source_scope=scope;
    }
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    if(work?.id===wid)fixSources(work);
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    if(!record||record.id!=='film:'+wid)return record;
    record.src=String(record.src||'').replaceAll(old,'');
    for(const url of [nike,agency])if(!record.src.includes(url))record.src+=(record.src?'；':'')+url;
    if(!record.src.includes(caution))record.src+='；'+caution;
    if(record.film?.wid===wid)fixSources(record.film);
    record.legacy_unverified_source_url=old;
    record.source_caution=caution;
    record.work_source_scope=scope;
    return record;
  };
  window.JINTAI_FILM_NIKE_AIRPORT_V554=Object.freeze({wid,nike,agency,old,rejectedImage:'film-ai/nike-airport-1998.jpg'});
})();
