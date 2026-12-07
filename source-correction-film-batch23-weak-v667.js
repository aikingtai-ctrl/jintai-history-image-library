/* Batch-23 weak work sources: verified producer, distributor and platform pages. */
(()=>{
  const rows=[
    {wid:'src-0cdfac7e5076e6aa',anchor:'https://en.wikipedia.org/wiki/After_Yang',officials:[{site:'A24《After Yang》作品页',url:'https://a24films.com/films/after-yang'}],caution:'A24 页面为 2022 年院线日期，不以此改写目录中可能采用的影展年份'},
    {wid:'src-14a1d2da03019972',anchor:'https://en.wikipedia.org/wiki/Tusk_(2014_film)',officials:[{site:'A24《Tusk》作品页',url:'https://a24films.com/films/tusk'}]},
    {wid:'src-a58b07a6f39a4be8',anchor:'https://en.wikipedia.org/wiki/The_Lodge_(film)',officials:[{site:'NEON《The Lodge》作品页',url:'https://www.neonrated.com/film/the-lodge'}]},
    {wid:'src-93c70bcba44c5cc1',anchor:'https://en.wikipedia.org/wiki/Insidious_(film)',officials:[{site:'Sony Pictures《Insidious》作品页',url:'https://www.sonypictures.com/movies/insidious'}],caution:'Sony 页面含 2010 年首映与 2011 年美国发行口径，保留目录既有年份'},
    {wid:'src-6b810c1ad201fb18',anchor:'https://en.wikipedia.org/wiki/Life_Is_Ruff',officials:[{site:'Disney+《Life Is Ruff》正版作品页',url:'https://www.disneyplus.com/en-au/browse/entity-552008cc-6d3b-48c8-b1bf-c861f6345ef1'}]},
    {wid:'src-462f54aa6856a51f',anchor:'https://en.wikipedia.org/wiki/Bad_Hair_(2020_film)',officials:[{site:'Hulu Original《Bad Hair》作品页',url:'https://www.hulu.com/movie/bad-hair-eb67f592-fd7a-4d0b-aa82-6fef5ee0dd6b'}]},
    {wid:'asia-2020',anchor:'https://en.wikipedia.org/wiki/Asia_(film)',officials:[{site:'Gum Films《Asia》2020 年制作方作品页',url:'https://www.gumfilms.com/projects/asia'}]}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份与原页；不证明本站 JPEG 是原片单帧、首发图或已有使用权';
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
  window.JINTAI_FILM_BATCH23_WEAK_V667=Object.freeze(rows);
})();
