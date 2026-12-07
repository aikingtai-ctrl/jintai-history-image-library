/* Batch-22 work-identity sources; REC 2's unrelated image is quarantined separately. */
(()=>{
  const rows=[
    {wid:'prison-break-2005',anchor:'https://www.imdb.com/title/tt0455275/mediaindex/',official:'https://www.disneyplus.com/browse/entity-d1d023da-ebb7-474c-b858-c4890e2d5757',site:'Disney+《Prison Break》官方剧集页'},
    {wid:'mr-robot-2015',anchor:'https://www.imdb.com/title/tt4158110/mediaindex/',official:'https://corporate.comcast.com/news-information/news-feed/usa-unveils-2015-summer-slate',site:'Comcast / USA Network 2015 年官方节目公告'},
    {wid:'holding-hands-1999',anchor:'https://www.imdb.com/title/tt4051646/mediaindex/',official:'https://www.iqiyi.com/a_19rrhel84l.html',site:'爱奇艺《牵手》正版剧集页'},
    {wid:'sex-and-the-city-1998',anchor:'https://www.imdb.com/title/tt0159206/mediaindex/',official:'https://www.hbomax.com/show/2641fd06-387f-4d92-a322-accb8e180713',site:'HBO Max《Sex and the City》官方剧集页'},
    {wid:'my-memories-of-old-beijing-1983',anchor:'https://www.imdb.com/title/tt0085326/mediaindex/',official:'https://www.filmarchive.gov.hk/en/web/hkfa/pe-event-2021-sh-fs-film08.html',site:'香港电影资料馆《城南旧事》放映片目'},
    {wid:'liu-lao-gen-2002',anchor:'https://www.imdb.com/title/tt3803326/mediaindex/',official:'https://news.cctv.com/lm/150/33/20369.html',site:'央视《刘老根》2002 年原栏目页'},
    {wid:'src-0e3b742ee32ab984',anchor:'https://www.imdb.com/title/tt1319743/mediaindex/',official:'https://www.sonypictures.com/movies/rec2',site:'Sony Pictures《REC 2》官方作品页',correctImdb:'https://www.imdb.com/title/tt1245112/mediaindex/',caution:'旧 IMDb tt1319743 实为《Smokin’ Aces 2》；目录 2010 年口径待核，西班牙首映为 2009 年；旧萨克斯手 JPEG 已隔离，不能作为《REC 2》单帧或授权图片'}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份与来源链接；目录图片的单帧归属、首发及使用权均未据此确认';
  function textSource(value,row){
    const parts=String(value||'').split('；').filter(Boolean);
    if(!parts.includes(row.anchor)&&!parts.includes(row.official))return null;
    if(row.correctImdb){for(let i=parts.length-1;i>=0;i--)if(parts[i]===row.anchor)parts.splice(i,1);}
    if(!parts.includes(row.official))parts.push(row.official);
    if(row.correctImdb&&!parts.includes(row.correctImdb))parts.push(row.correctImdb);
    if(row.caution&&!parts.includes(row.caution))parts.push(row.caution);
    return parts.join('；');
  }
  function fixCatalogue(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(x=>x?.url===row.anchor||x?.url===row.official))return;
    if(row.correctImdb){for(let i=sources.length-1;i>=0;i--)if(sources[i]?.url===row.anchor)sources.splice(i,1);}
    if(!sources.some(x=>x?.url===row.official))sources.push({site:row.site,url:row.official,identity:true,scope:'work_identity_only'});
    if(row.correctImdb&&!sources.some(x=>x?.url===row.correctImdb))sources.push({site:'IMDb 正确作品 ID',url:row.correctImdb,identity:true,scope:'work_identity_only'});
    work.official_page=row.official;
    work.work_source_scope=scope;
    if(row.caution){work.legacy_unverified_source_url=row.anchor;work.source_caution=row.caution;}
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row)return work;
    const updated=textSource(work.src,row);
    if(updated===null)return work;
    work.src=updated;
    work.official_page=row.official;
    work.work_source_scope=scope;
    if(row.caution){work.legacy_unverified_source_url=row.anchor;work.source_caution=row.caution;}
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    const row=work&&byWid[work.id];
    if(row)fixCatalogue(work,row);
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    const wid=String(record?.id||'').replace(/^film:/,'');
    const row=byWid[wid];
    if(!row||record.id!=='film:'+wid)return record;
    const updated=textSource(record.src,row);
    if(updated===null)return record;
    record.src=updated;
    if(record.film?.wid===wid)fixCatalogue(record.film,row);
    record.work_source_scope=scope;
    if(row.caution){record.legacy_unverified_source_url=row.anchor;record.source_caution=row.caution;}
    return record;
  };
  window.JINTAI_FILM_BATCH22_OFFICIAL_V623=Object.freeze(rows);
})();
