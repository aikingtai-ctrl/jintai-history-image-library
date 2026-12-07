/* Seven batch-25 IMDb-mediaindex-only works: verified institutional/platform identity links. */
(()=>{
  const rows=[
    {wid:'cleo-from-5-to-7-1962',anchor:'https://www.imdb.com/title/tt0055852/mediaindex/',officials:[{site:'BFI《Cléo from 5 to 7》1962 片目',url:'https://www.bfi.org.uk/film/7463ef92-3d4f-5cba-a9a5-5bf971fd2238/cleo-from-5-to-7'}]},
    {wid:'eternal-love-2017',anchor:'https://www.imdb.com/title/tt6488862/mediaindex/',officials:[{site:'WeTV《三生三世十里桃花》2017 58 集剧页',url:'https://wetv.vip/zh-cn/play/f0033c1az0w'}],caution:'此处为杨幂、赵又廷主演的 2017 年 58 集剧集，勿与同名作品混用'},
    {wid:'force-majeure-2014',anchor:'https://www.imdb.com/title/tt2121382/mediaindex/',officials:[{site:'戛纳电影节《Turist / Force Majeure》2014 片页',url:'https://www.festival-cannes.com/en/f/turist/'}]},
    {wid:'i-love-my-family-1993',anchor:'https://www.imdb.com/title/tt1332701/mediaindex/',officials:[{site:'哔哩哔哩《我爱我家》1993 剧集页',url:'https://www.bilibili.com/bangumi/media/md26091305/'}],caution:'此处为 1993 年《我爱我家》剧集，平台标全 120 集'},
    {wid:'the-13-lords-of-the-shogun-2022',anchor:'https://www.imdb.com/title/tt16275756/mediaindex/',officials:[{site:'NHK OnDemand《鎌倉殿の13人》2022 第 1 集节目页',url:'https://www.nhk-ondemand.jp/goods/G2021117896SA000/index.html'}],caution:'NHK 原页为首集节目页，仅核该剧身份，不认证本站缓存图是该集画面'},
    {wid:'the-rebel-2021',anchor:'https://www.imdb.com/title/tt13795432/mediaindex/',officials:[{site:'爱奇艺《叛逆者》2021 剧集页',url:'https://www.iq.com/album/the-rebel-2021-259bcowwpx9?lang=en_us'}]},
    {wid:'fedex-fast-talker-1981',anchor:'https://www.imdb.com/title/tt0082020/mediaindex/',officials:[{site:'Paley Center《Federal Express: Fast-Paced World》广告馆藏',url:'https://www.paleycenter.org/collection/item?item=AT:22102.002'}],caution:'Paley 馆藏著录日期为 1980-11-30，与本站 1981 年口径冲突；暂保留目录年份待核，不据此认定单帧归属'}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='一手馆方或播出平台原页仅核作品身份与版本；不证明本站旧 JPEG 是原片单帧、首发图或已有使用权';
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
  window.JINTAI_FILM_BATCH25_SEVEN_V694=Object.freeze(rows);
})();
