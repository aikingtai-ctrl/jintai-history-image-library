/* Nine IMDb-only batch-18 works gain verified official work pages; image sources remain untouched. */
(()=>{
  const rows=[
    {wid:'dp-2021',imdb:'https://www.imdb.com/title/tt13024974/mediaindex/',official:'https://www.netflix.com/title/81280917',site:'Netflix 官方剧集页'},
    {wid:'jallikattu-2019',imdb:'https://www.imdb.com/title/tt8721556/mediaindex/',official:'https://www.biff.kr/eng/html/archive/arc_history_view.asp?kind=history&m_idx=44481&pyear=2019',site:'釜山国际电影节 2019 官方片目'},
    {wid:'psy-gangnam-style-2012',imdb:'https://www.imdb.com/title/tt4437138/mediaindex/',official:'https://www.youtube.com/watch?v=9bZkp7q19f0',site:'PSY 官方艺人频道 MV'},
    {wid:'robert-palmer-addicted-to-love-1986',imdb:'https://www.imdb.com/title/tt4645566/mediaindex/',official:'https://www.youtube.com/watch?v=XcATvu5f9vE',site:'Robert Palmer 官方 VEVO MV'},
    {wid:'jesus-of-montreal-1989',imdb:'https://www.imdb.com/title/tt0097635/mediaindex/',official:'https://www.maxfilms.ca/films/jesus-de-montreal',site:'Max Films 制作公司作品页'},
    {wid:'miracle-in-cell-no-7-2013',imdb:'https://www.imdb.com/title/tt2659414/mediaindex/',official:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20127593',site:'KOFIC 韩国电影振兴委员会片目'},
    {wid:'bjork-human-behaviour-1993',imdb:'https://www.imdb.com/title/tt6688244/mediaindex/',official:'https://www.youtube.com/watch?v=36Srr08PN_Y',site:'Björk 官方艺人频道 MV'},
    {wid:'kaseifu-no-mita-2011',imdb:'https://www.imdb.com/title/tt2021319/mediaindex/',official:'https://www.ntv.co.jp/kaseifu/',site:'日本电视台官方剧集页'},
    {wid:'il-mare-2000',imdb:'https://www.imdb.com/title/tt0282599/mediaindex/',official:'https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20000005',site:'KOFIC 韩国电影振兴委员会片目'}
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
  window.JINTAI_FILM_BATCH18_OFFICIAL_V504=Object.freeze(rows);
})();
