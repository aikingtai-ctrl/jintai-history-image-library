/* Four batch-19 work-source corrections. Representative image identity remains unverified. */
(()=>{
  const rows=[
    {
      wid:'src-8cf283eb20eef0fc',
      anchor:'https://www.imdb.com/title/tt1787924/mediaindex/',
      verified:'https://www.imdb.com/title/tt0105830/',
      officials:[{site:'Gary Sinise 本人职业履历（影片与导演）',url:'https://www.garysinise.com/career'}],
      caution:'旧 IMDb tt1787924 属于《The Witness Goes Out!》（1992 录像），已撤出有效来源；本片 1992 为制作年，IMDb 记 1993 年美国上映；现有代表图未核为原片画面'
    },
    {
      wid:'src-wd-q83973488',
      anchor:'https://zh.wikipedia.org/wiki/%E9%80%90%E5%A4%A2%E6%8B%8D%E6%AA%94',
      officials:[
        {site:'Netflix 官方《逐夢拍檔》作品页',url:'https://www.netflix.com/tw/title/81058435'},
        {site:'Netflix 官方制作公告（Isi & Ossi、导演）',url:'https://about.netflix.com/zh_tw/news/betongold-isi-ossi-and-freaks-are-the-first-netflix-original-films-coming-from-germany'}
      ]
    },
    {
      wid:'src-981df5e96580389f',
      anchor:'https://en.wikipedia.org/wiki/A_Chiara',
      officials:[
        {site:'NEON 官方北美发行作品页（2022）',url:'https://www.neonrated.com/film/a-chiara'},
        {site:'戛纳导演双周官方作品页（2021）',url:'https://www.quinzaine-cineastes.fr/en/film/a-chiara'}
      ],
      caution:'本目录 2022 对应 NEON 北美发行口径；戛纳导演双周记录 2021 年影片，不能当作 2022 年首映片'
    },
    {
      wid:'src-c1a5443f56d7ad22',
      anchor:'https://en.wikipedia.org/wiki/Bitch_Ass',
      officials:[{site:'BBFC 英国电影分级官方片目（2022）',url:'https://www.bbfc.co.uk/release/bitch-ass-q29sbgvjdglvbjpwwc0xmda5mjg3'}]
    }
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份、相应发行年份与导演；不证明当前代表图为原片单帧、首发图或已获使用权';
  const scopeFor=row=>scope+(row.caution?'；'+row.caution:'');
  function addCatalogueSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(item=>item.url===row.anchor||item.url===row.verified||row.officials.some(s=>s.url===item.url)))return;
    if(row.verified){
      work.legacy_mismatched_source_url=row.anchor;
      for(let i=sources.length-1;i>=0;i--)if(sources[i].url===row.anchor)sources.splice(i,1);
      if(!sources.some(item=>item.url===row.verified))sources.push({site:'IMDb 已核实短片页（1993 美国上映）',url:row.verified,identity:true,scope:'work_identity_only'});
    }
    for(const item of row.officials)if(!sources.some(source=>source.url===item.url))sources.push({...item,identity:true,scope:'work_identity_only'});
    work.work_source_scope=scopeFor(row);
    if(row.caution)work.source_caution=row.caution;
  }
  function reviseText(text,row){
    let out=String(text||'');
    if(row.verified)out=out.replaceAll(row.anchor,row.verified);
    for(const item of row.officials)if(!out.includes(item.url))out+='；'+item.url;
    if(row.caution&&!out.includes(row.caution))out+='；'+row.caution;
    return out;
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||!String(work.src||'').includes(row.anchor)&&!String(work.src||'').includes(row.officials[0].url))return work;
    work.src=reviseText(work.src,row);
    work.official_page=row.officials[0].url;
    work.work_source_scope=scopeFor(row);
    if(row.verified)work.legacy_mismatched_source_url=row.anchor;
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
    record.src=reviseText(record.src,row);
    if(row.verified)record.legacy_mismatched_source_url=row.anchor;
    if(record.film?.wid===row.wid)addCatalogueSources(record.film,row);
    record.work_source_scope=scopeFor(row);
    if(row.caution)record.source_caution=row.caution;
    return record;
  };
  window.JINTAI_FILM_WEAK_RISK_V545=Object.freeze(rows);
})();
