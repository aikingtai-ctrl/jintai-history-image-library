/* Batch-24 IMDb-only work identities: directly verified producer and archive pages. */
(()=>{
  const rows=[
    {wid:'one-hundred-years-of-solitude-2024',anchor:'https://www.imdb.com/title/tt9892936/mediaindex/',officials:[{site:'Netflix《One Hundred Years of Solitude》2024 官方预告与海报公告',url:'https://about.netflix.com/en/news/netflix-unveils-the-trailer-and-key-art-for-one-hundred-years-of-solitude'}],caution:'《Cien años de soledad》为西语原名，Netflix 公告使用英文译名；两者为同剧'},
    {wid:'first-love-2022',anchor:'https://www.imdb.com/title/tt15289042/mediaindex/',officials:[{site:'Netflix《First Love》2022 官方预告公告',url:'https://about.netflix.com/en/news/first-love-teaser-art-and-trailer-debut'}],caution:'《First Love Hatsukoi》与《First Love》为同剧标题写法'},
    {wid:'mindhunter-2017',anchor:'https://www.imdb.com/title/tt5290382/mediaindex/',officials:[{site:'Netflix《MINDHUNTER》官方续季公告',url:'https://about.netflix.com/en/news/the-critically-acclaimed-crime-drama-series-mindhunter-will-return-to-netflix-for-a-second-season'}],caution:'该公告为续季消息，仅核剧集身份与首季口径，不证明本站 JPEG 来源'},
    {wid:'wandavision-2021',anchor:'https://www.imdb.com/title/tt9140560/mediaindex/',officials:[{site:'The Walt Disney Company《WandaVision》制作专题',url:'https://thewaltdisneycompany.com/news/how-a-disney-legend-added-magic-to-marvel-studios-wandavision/'}],caution:'制作方专题仅核作品身份，非精确画面出处'},
    {wid:'nodame-cantabile-2006',anchor:'https://www.imdb.com/title/tt0965546/mediaindex/',officials:[{site:'富士电视台《のだめカンタービレ》官方剧集页',url:'https://www.fujitv.co.jp/b_hp/nodame/'}]},
    {wid:'lock-stock-and-two-smoking-barrels-1998',anchor:'https://www.imdb.com/title/tt0120735/mediaindex/',officials:[{site:'英国电影协会 BFI《Lock, Stock and Two Smoking Barrels》片目',url:'https://www.bfi.org.uk/film/fd9ccff3-7080-5231-8010-ae112a86d104/lock-stock-and-two-smoking-barrels'}]},
    {wid:'the-face-of-another-1966',anchor:'https://www.imdb.com/title/tt0061065/mediaindex/',officials:[{site:'Janus Films《The Face of Another》1966 年发行片页',url:'https://www.janusfilms.com/films/1221'}]},
    {wid:'prison-on-fire-1987',anchor:'https://www.imdb.com/title/tt0093304/mediaindex/',officials:[{site:'香港电影资料馆《监狱风云》馆方节目档案',url:'https://www.filmarchive.gov.hk/en/web/hkfa/pe-event-2016-9-1-8.html'}]},
    {wid:'primary-1960',anchor:'https://www.imdb.com/title/tt0054205/mediaindex/',officials:[{site:'Drew Associates《Primary》创作方电影档案',url:'https://drewassociates.com/films/primary/'}]},
    {wid:'little-forest-2018',anchor:'https://www.imdb.com/title/tt6083230/mediaindex/',officials:[{site:'韩国电影振兴委员会 KOFIC《Little Forest》2018 片目',url:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?mode=INDEX_FILMS_LIST&movieCd=20170841&pageIndex=1&peopleCd=&searchKeyword=&strMenuId=010401&userId='}]}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份及已注明的年份口径；不证明本站 JPEG 是原片单帧、首发图或已有使用权';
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
  window.JINTAI_FILM_BATCH24_OFFICIAL_V677=Object.freeze(rows);
})();
