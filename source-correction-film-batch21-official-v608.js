/* Batch-21 official work-identity sources. Existing image and source archives stay intact. */
(()=>{
  const rows=[
    {
      wid:'godland-2022',
      anchor:'https://www.imdb.com/title/tt19623228/mediaindex/',
      officials:[{site:'Janus Films《Godland》发行作品页',url:'https://www.janusfilms.com/films/2099'}]
    },
    {
      wid:'winter-light-1963',
      anchor:'https://www.imdb.com/title/tt0057358/mediaindex/',
      officials:[{site:'英格玛·伯格曼基金会《Winter Light》作品档案',url:'https://www.ingmarbergman.se/en/production/winter-light'}]
    },
    {
      wid:'the-battle-of-chile-1975',
      anchor:'https://www.imdb.com/title/tt0072685/mediaindex/',
      officials:[{site:'Icarus Films《The Battle of Chile》发行资料包第 7 页（Part 1）',url:'https://misc.icarusfilms.com/press/pdfs/boc_pk.pdf#page=7'}],
      caution:'IMDb tt0072685 指《智利之战》第一部；发行资料包将第一部列为 1975 年，第二、三部另列年份。目录宽名与 1975 年须按第一部理解；现有标题图未核属于该篇或具使用授权'
    },
    {
      wid:'station-eleven-2021',
      anchor:'https://www.imdb.com/title/tt10574236/mediaindex/',
      officials:[{site:'Warner Bros. Discovery Pressroom《Station Eleven》2021 年 HBO Max 上线公告',url:'https://press.wbd.com/us/media-release/hbo-max/matrix-resurrections-and-just-station-eleven-finding-magic-mike-gossip-girl-season-1'}]
    }
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份和相应年份口径；不证明站内 JPEG 或其他图为原片单帧、首发图或已获使用权';
  const scopeFor=row=>scope+(row.caution?'；'+row.caution:'');
  function appendText(value,row){
    let text=String(value||'');
    for(const source of row.officials)if(!text.includes(source.url))text+=(text?'；':'')+source.url;
    if(row.caution&&!text.includes(row.caution))text+='；'+row.caution;
    return text;
  }
  function addCatalogueSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(item=>item.url===row.anchor||row.officials.some(source=>source.url===item.url)))return;
    for(const source of row.officials)if(!sources.some(item=>item.url===source.url))sources.push({...source,identity:true,scope:'work_identity_only'});
    work.official_page=row.officials[0].url;
    work.work_source_scope=scopeFor(row);
    if(row.caution)work.source_caution=row.caution;
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||!String(work.src||'').includes(row.anchor)&&!String(work.src||'').includes(row.officials[0].url))return work;
    work.src=appendText(work.src,row);
    work.official_page=row.officials[0].url;
    work.work_source_scope=scopeFor(row);
    if(row.caution)work.source_caution=row.caution;
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    const row=work&&byWid[work.id];
    if(row)addCatalogueSources(work,row);
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    const row=record&&byWid[String(record.id||'').replace(/^film:/,'')];
    if(!row||record.id!=='film:'+row.wid||!String(record.src||'').includes(row.anchor)&&!String(record.src||'').includes(row.officials[0].url))return record;
    record.src=appendText(record.src,row);
    if(record.film?.wid===row.wid)addCatalogueSources(record.film,row);
    record.work_source_scope=scopeFor(row);
    if(row.caution)record.source_caution=row.caution;
    return record;
  };
  window.JINTAI_FILM_BATCH21_OFFICIAL_V608=Object.freeze(rows);
})();
