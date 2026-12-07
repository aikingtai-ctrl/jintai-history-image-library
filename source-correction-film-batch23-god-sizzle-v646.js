/* Batch-23 work identity corrections. Neither work page authenticates a JPEG frame or rights. */
(()=>{
  const rows=[
    {wid:'src-010a2b950d5278bb',anchor:'https://www.imdb.com/title/tt0192897/mediaindex/',official:'https://vimeo.com/7501821',site:'导演 Richard Dailey《God didn’t give me a week’s notice》原视频',removeAnchor:true,caution:'旧 IMDb tt0192897 实为 BBC《Film ’72》而非本纪录片；旧拆楼场景男子 JPEG 未核属于导演的 Margaret Holloway 纪录片，已从首图撤映射并保留 Git 原字节'},
    {wid:'src-2a55b713a5dd08cd',anchor:'https://www.imdb.com/title/tt0072173/mediaindex/',official:'https://watch.troma.com/videos/sizzle-beach-usa',site:'Troma《Sizzle Beach USA / Malibu Hot Summer》官方同片别名页',removeAnchor:false,caution:'Troma 官方页确认《Sizzle Beach USA》与《Malibu Hot Summer》为同一作品别名；本站 JPEG 是否为原片单帧及使用权仍待核'}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份与原页链接；不证明 JPEG 的单帧归属、首发或使用权';
  function textSource(value,row){
    const parts=String(value||'').split('；').filter(Boolean);
    if(!parts.includes(row.anchor)&&!parts.includes(row.official))return null;
    if(row.removeAnchor)for(let i=parts.length-1;i>=0;i--)if(parts[i]===row.anchor)parts.splice(i,1);
    if(!parts.includes(row.official))parts.push(row.official);
    if(!parts.includes(row.caution))parts.push(row.caution);
    return parts.join('；');
  }
  function fixCatalogue(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(x=>x?.url===row.anchor||x?.url===row.official))return;
    if(row.removeAnchor)for(let i=sources.length-1;i>=0;i--)if(sources[i]?.url===row.anchor)sources.splice(i,1);
    if(!sources.some(x=>x?.url===row.official))sources.push({site:row.site,url:row.official,identity:true,scope:'work_identity_only'});
    work.official_page=row.official;
    work.work_source_scope=scope;
    work.source_caution=row.caution;
    if(row.removeAnchor)work.legacy_unverified_source_url=row.anchor;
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
    work.source_caution=row.caution;
    if(row.removeAnchor)work.legacy_unverified_source_url=row.anchor;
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
    record.source_caution=row.caution;
    if(row.removeAnchor)record.legacy_unverified_source_url=row.anchor;
    return record;
  };
  window.JINTAI_FILM_BATCH23_GOD_SIZZLE_V646=Object.freeze(rows);
})();
