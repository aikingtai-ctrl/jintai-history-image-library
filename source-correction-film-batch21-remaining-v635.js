/* Batch-21 remaining work-identity sources; historical image provenance is still unverified. */
(()=>{
  const rows=[
    {wid:'attack-on-titan-s1-2013',anchor:'https://www.imdb.com/title/tt2560140/mediaindex/',officials:[{site:'《进击的巨人》官方门户：第一季 2013 年放送档案',url:'https://aot-portal.com/en/animation/tv-series-season1/'}]},
    {wid:'battles-without-honor-and-humanity-1973',anchor:'https://www.imdb.com/title/tt0070246/mediaindex/',officials:[{site:'东映影像《仁义なき戦い》1973 年原作资料',url:'https://shop.toei-video.co.jp/products/dutd02026'}]},
    {wid:'bruce-springsteen-dancing-in-the-dark-1984',anchor:'https://www.imdb.com/title/tt4664524/mediaindex/',officials:[{site:'Bruce Springsteen 官方频道《Dancing in the Dark》MV',url:'https://www.youtube.com/watch?v=129kuDCQtHs'},{site:'Bruce Springsteen 官网歌曲档案（1984）',url:'https://brucespringsteen.net/track/dancing-in-the-dark/'}],caution:'官网歌曲页的 1984 年属于歌曲发行口径；官方视频现有上传日期不等于 MV 首发日期。目录 MV 的 1984 年仍依赖原 IMDb 片目，须另核原始发行证据'},
    {wid:'eros-plus-massacre-1969',anchor:'https://www.imdb.com/title/tt0064296/mediaindex/',officials:[{site:'日本国际交流基金会纽约《Eros + Massacre》1969 年回顾展说明',url:'https://ny.jpf.go.jp/event/the-radical-cinema-of-kiju-yoshida/'},{site:'日本国际交流基金会澳洲《Eros + Massacre》1970 年放映片目',url:'https://jffau.jpf.go.jp/film/classics-eros-massacre/'}],caution:'日本国际交流基金会纽约页面标 1969 年，澳洲片目标 1970 年；应按地区与版本分别复核，不能把一页年份直接用于另一版本；本站代表图仍未核属于原片'},
    {wid:'i-love-lucy-1951',anchor:'https://www.imdb.com/title/tt0043208/mediaindex/',officials:[{site:'Lucille Ball Desi Arnaz Museum《I Love Lucy》1951 年首播史料',url:'https://lucy-desi.com/i-love-lucy-history/'}]},
    {wid:'russian-ark-2002',anchor:'https://www.imdb.com/title/tt0318034/mediaindex/',officials:[{site:'戛纳电影节《Russian Ark》2002 年入围作品页',url:'https://www.festival-cannes.com/en/f/russian-ark/'}]}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份及注明的年份口径；不证明本站 JPEG 是原片单帧、首发图或已有使用权';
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
  window.JINTAI_FILM_BATCH21_REMAINING_V635=Object.freeze(rows);
})();
