/* Batch-20 official sources plus two batch-21 risks; archived assets stay intact. */
(()=>{
  const rows=[
    {
      wid:'sony-bravia-play-doh-2007',
      anchor:'https://www.imdb.com/title/tt1279495/mediaindex/',
      officials:[{site:'Publicis Groupe 2007 年年报第 48 页（Fallon 原广告记录）',url:'https://www.publicisgroupe.com/sites/default/files/investors-document/2019-09/36-Annual-Reports-2007-EN.pdf#page=48'}],
      caution:'目录 2007 为广告公司 2007 年年报中的广告年份；IMDb tt1279495 标为 2008，不能用 IMDb 年份覆盖广告年份；现有代表图单帧身份未核'
    },
    {
      wid:'a-silent-voice-2016',
      anchor:'https://www.imdb.com/title/tt5323662/mediaindex/',
      officials:[{site:'京都动画官方《声之形》电影作品页',url:'https://www.kyotoanimation.co.jp/en/works/koe/'}]
    },
    {
      wid:'klaus-2019',
      anchor:'https://www.imdb.com/title/tt4729430/mediaindex/',
      officials:[
        {site:'Netflix Media Center《Klaus》作品页',url:'https://media.netflix.com/en/only-on-netflix/80183187'},
        {site:'Netflix 2019 年发布公告',url:'https://about.netflix.com/en/news/women-in-animation-honors-vp-melissa-cobbs-commitment-to-diversity'}
      ]
    },
    {
      wid:'we-married-as-a-job-2016',
      anchor:'https://www.imdb.com/title/tt5917100/mediaindex/',
      officials:[{site:'TBS 官方《逃げるは恥だが役に立つ》2016 年原剧介绍',url:'https://www.tbs.co.jp/NIGEHAJI_tbs/intro/'}]
    },
    {
      wid:'src-wd-q123179308',
      anchor:'https://en.wikipedia.org/wiki/There%27s_Still_Tomorrow',
      officials:[{site:'Filmitalia 意大利国家电影资料库《C’è ancora domani》片目',url:'https://filmitalia.org/en/film/173987/'}],
      caution:'与 src-f33f020df0d4f010 为同一影片的目录别名，共用该 ID 命名的图路径；图像字节可达不证明单帧来源或使用权'
    },
    {
      wid:'john-lewis-the-long-wait-2011',
      anchor:'https://www.imdb.com/title/tt0329864/mediaindex/',
      officials:[{site:'John Lewis 品牌历年圣诞广告官方原页',url:'https://www.johnlewis.com/content/gifts/every-john-lewis-christmas-advert-ever-aired'}],
      rejectAnchor:true,
      caution:'旧 IMDb tt0329864 实为 2002–2003 年菲律宾同名剧集；旧 JPEG 是 CATCH PHRASE 演播室画面，已撤出活动首图并保留档案；未核替代广告单帧'
    }
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份和相应年份口径；不证明站内 JPEG 或其他图为原片单帧、首发图或已获使用权';
  const scopeFor=row=>scope+(row.caution?'；'+row.caution:'');
  function appendText(value,row){
    let text=String(value||'');
    if(row.rejectAnchor)text=text.replaceAll(row.anchor,'').replace(/^；+|；+$/g,'');
    for(const source of row.officials)if(!text.includes(source.url))text+=(text?'；':'')+source.url;
    if(row.caution&&!text.includes(row.caution))text+='；'+row.caution;
    return text;
  }
  function addCatalogueSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(item=>item.url===row.anchor||row.officials.some(source=>source.url===item.url)))return;
    if(row.rejectAnchor){
      work.legacy_mismatched_source_url=row.anchor;
      for(let i=sources.length-1;i>=0;i--)if(sources[i].url===row.anchor)sources.splice(i,1);
    }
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
    if(row.rejectAnchor)work.legacy_mismatched_source_url=row.anchor;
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
    if(row.rejectAnchor)record.legacy_mismatched_source_url=row.anchor;
    if(row.caution)record.source_caution=row.caution;
    return record;
  };
  window.JINTAI_FILM_BATCH20_OFFICIAL_V580=Object.freeze(rows);
})();
