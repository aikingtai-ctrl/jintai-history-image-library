/* Six IMDb-only work entries gain verified official work pages; frame sources are untouched. */
(()=>{
  const rows=[
    {wid:'the-admiral-roaring-currents-2014',imdb:'https://www.imdb.com/title/tt3541262/mediaindex/',official:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20129370',site:'KOFIC 韩国电影振兴委员会片目'},
    {wid:'city-of-god-2002',imdb:'https://www.imdb.com/title/tt0317248/mediaindex/',official:'https://www.festival-cannes.com/en/f/cidade-de-deus/',site:'戛纳电影节官方片目'},
    {wid:'descendants-of-the-sun-2016',imdb:'https://www.imdb.com/title/tt4925000/mediaindex/',official:'https://kbsworld.kbs.co.kr/program/view.php?pg_seq=990',site:'KBS WORLD 官方剧集页'},
    {wid:'olive-kitteridge-2014',imdb:'https://www.imdb.com/title/tt3012698/mediaindex/',official:'https://www.hbomax.com/vu/en/show/7cee6b67-6e2e-41e2-96c9-baf522a6ee1f',site:'HBO Max 官方剧集页'},
    {wid:'our-friends-in-the-north-1996',imdb:'https://www.imdb.com/title/tt0115305/mediaindex/',official:'https://www.bbc.co.uk/programmes/m001c1mj',site:'BBC Two 官方剧集页'},
    {wid:'a-r-rahman-vande-mataram-1997',imdb:'https://www.imdb.com/title/tt16432442/mediaindex/',official:'https://www.youtube.com/watch?v=jDn2bn7_YSM',site:'Sony Music India 官方 MV 页面'}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份；不作为站内 JPEG、单帧截图、首发年份或图片使用权的证据';
  function addSource(sources,row){
    if(!Array.isArray(sources)||!sources.some(item=>item.url===row.imdb))return;
    if(!sources.some(item=>item.url===row.official)){
      sources.push({site:row.site,url:row.official,identity:true,scope:'work_identity_only'});
    }
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||work.src!==row.imdb&&work.src!==row.official+'；'+row.imdb)return work;
    work.src=row.official+'；'+row.imdb;
    if(!work.official_page)work.official_page=row.official;
    work.work_source_scope=scope;
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    const row=work&&byWid[work.id];
    if(!row)return work;
    addSource(work.sources,row);
    if(Array.isArray(work.sources)&&work.sources.some(item=>item.url===row.official))work.work_source_scope=scope;
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    const row=record&&byWid[String(record.id||'').replace(/^film:/,'')];
    if(!row||record.id!=='film:'+row.wid||!String(record.src||'').includes(row.imdb))return record;
    if(!record.src.includes(row.official))record.src+='；官方作品页（仅作品身份）：'+row.official;
    if(record.film?.wid===row.wid)addSource(record.film.sources,row);
    record.work_source_scope=scope;
    return record;
  };
  window.JINTAI_FILM_OFFICIAL_SIX_V480=Object.freeze(rows);
})();
