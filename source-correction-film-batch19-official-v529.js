/* Ten batch-19 work identities; archived images, galleries and their rights are untouched. */
(()=>{
  const rows=[
    {wid:'a-dream-of-splendor-2022',imdb:'https://www.imdb.com/title/tt20770974/mediaindex/',official:'https://wetv.vip/en/play/o5fcepqss9muv1v-A_Dream_of_Splendor',site:'WeTV 官方剧集页'},
    {wid:'all-of-us-are-dead-2022',imdb:'https://www.imdb.com/title/tt32173941/mediaindex/',verified_imdb:'https://www.imdb.com/title/tt14169960/',official:'https://about.netflix.com/en/news/help-is-not-coming-all-of-us-are-dead-released-new-teaser-trailer-and-stills',site:'Netflix 官方发行稿',caution:'旧 IMDb 编号身份未证，已停用；Netflix 发行稿仅核剧集身份'},
    {wid:'berlin-symphony-of-a-metropolis-1927',imdb:'https://www.imdb.com/title/tt0017668/mediaindex/',official:'https://www.filmportal.de/film/berlin-die-sinfonie-der-grossstadt_f27ae4b393a74d05aeb5d4cef1225e94',site:'filmportal 德国电影档案片目'},
    {wid:'calabash-brothers-1986',imdb:'https://www.imdb.com/title/tt7046962/mediaindex/',official:'https://credit.sfj.sh.gov.cn/sites/12348/news/judgement-detail.jsp?entityid=d6eedfec8b244a2ea2ab77accdc06f33',site:'上海法网判决原文中的美影厂函（1986–1987 年制作）',caution:'1986–1987 年制作的 13 集系列；未据此确认全剧 1986 年首播'},
    {wid:'coca-cola-northern-lights-1993',imdb:'https://www.imdb.com/title/tt36680773/mediaindex/',official:'https://www.coca-colacompany.com/about-us/history/coca-colas-polar-bears',site:'可口可乐公司广告史',caution:'旧 IMDb 编号未单独核实；品牌史只核广告身份'},
    {wid:'cock-and-bull-2016',imdb:'https://www.imdb.com/title/tt6067462/mediaindex/',official:'https://www.goldenhorse.org.tw/film/programme/films/detail/1568?r=en',site:'金马影展官方单片页'},
    {wid:'hotel-del-luna-2019',imdb:'https://www.imdb.com/title/tt10220588/mediaindex/',official:'https://tvn.cjenm.com/ko/hoteldelluna/',site:'tvN 官方剧集页'},
    {wid:'killing-eve-2018',imdb:'https://www.imdb.com/title/tt7016936/mediaindex/',official:'https://ce.amc.com/series/killing-eve',site:'AMC 官方剧集页'},
    {wid:'tears-of-the-black-tiger-2000',imdb:'https://www.imdb.com/title/tt0269217/mediaindex/',official:'https://fapot.or.th/main/heritage/view/75',site:'泰国国家电影档案馆原片目'},
    {wid:'the-age-of-shadows-2016',imdb:'https://www.imdb.com/title/tt4914580/mediaindex/',official:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20159646',site:'KOFIC 韩国电影振兴委员会单片页'}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份；不作为站内 JPEG、单帧截图、首发年份或图片使用权的证据';
  const activeImdb=row=>row.verified_imdb||row.imdb;
  const scopeFor=row=>scope+(row.caution?'；'+row.caution:'');
  function addCaution(work,row){
    if(!row.caution)return;
    work.source_caution=row.caution;
  }
  function addSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(item=>item.url===row.imdb||item.url===activeImdb(row)))return;
    if(row.wid==='coca-cola-northern-lights-1993')for(const item of sources)if(item.url===row.imdb)item.site='IMDb（编号未单独核实）';
    if(row.verified_imdb){
      work.legacy_unverified_source_url=row.imdb;
      for(let i=sources.length-1;i>=0;i--)if(sources[i].url===row.imdb)sources.splice(i,1);
      if(!sources.some(item=>item.url===row.verified_imdb))sources.push({site:'IMDb 已核实剧集页',url:row.verified_imdb,identity:true,scope:'work_identity_only'});
    }
    if(!sources.some(item=>item.url===row.official))sources.push({site:row.site,url:row.official,identity:true,scope:'work_identity_only'});
    work.work_source_scope=scopeFor(row);
    if(row.caution)work.source_caution=row.caution;
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||work.src!==row.imdb&&!String(work.src||'').includes(row.official))return work;
    work.src=row.official+'；'+activeImdb(row)+(row.caution?'；'+row.caution:'');
    work.official_page=row.official;
    work.work_source_scope=scopeFor(row);
    if(row.verified_imdb)work.legacy_unverified_source_url=row.imdb;
    addCaution(work,row);
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    const row=work&&byWid[work.id];
    if(row)addSources(work,row);
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    const row=record&&byWid[String(record.id||'').replace(/^film:/,'')];
    if(!row||record.id!=='film:'+row.wid||!String(record.src||'').includes(row.imdb)&&!String(record.src||'').includes(row.official))return record;
    if(row.verified_imdb){
      record.legacy_unverified_source_url=row.imdb;
      record.src=record.src.replaceAll(row.imdb,row.verified_imdb);
    }
    if(!record.src.includes(row.official))record.src+='；官方作品页（仅作品身份）：'+row.official;
    if(row.caution&&!record.src.includes(row.caution))record.src+='；'+row.caution;
    if(record.film?.wid===row.wid)addSources(record.film,row);
    record.work_source_scope=scopeFor(row);
    if(row.caution)record.source_caution=row.caution;
    return record;
  };
  window.JINTAI_FILM_BATCH19_OFFICIAL_V529=Object.freeze(rows);
})();
