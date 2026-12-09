/* Two verified official work pages added while retaining the IMDb media links. */
(()=>{
  const rows=[
    {
        "wid": "crime-crackdown-2021",
        "anchor": "https://www.imdb.com/title/tt15199554/mediaindex/",
        "officials": [
            {
                "site": "WeTV 平台剧集页",
                "url": "https://wetv.vip/zh-cn/play/hrukvob7yga62dk/x00407vmniy"
            }
        ],
        "caution": "WeTV 链接为定档预告页，其同页剧集信息只核《扫黑风暴》作品身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "normal-people-2020",
        "anchor": "https://www.imdb.com/title/tt9059760/mediaindex/",
        "officials": [
            {
                "site": "Screen Ireland 播出资讯",
                "url": "https://www.screenireland.ie/news/normal-people-will-receive-its-irish-broadcast-premiere-on-rte-on-tuesday-2"
            },
            {
                "site": "Hulu Press 官方作品页",
                "url": "https://press.hulu.com/shows/normal-people/"
            }
        ],
        "caution": "Screen Ireland 播出资讯与 Hulu 官方作品页只核 2020 年同版剧集身份；旧 JPEG 原帧归属与许可待核"
    }
];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='机构或播出平台原页仅核作品身份与版本；本站旧 JPEG 原帧出处和使用许可另待核';
  const allNew=row=>[...(row.replacement||[]),...row.officials];
  const hasAnchor=(urls,row)=>urls.includes(row.anchor)||allNew(row).some(source=>urls.includes(source.url));
  function appendText(value,row){
    const blocked=new Set((row.invalid||[]).map(item=>item.url));
    const parts=String(value||'').split('；').map(item=>item.trim()).filter(item=>item&&!blocked.has(item));
    for(const source of allNew(row))if(!parts.includes(source.url))parts.push(source.url);
    return parts.join('；');
  }
  function addFields(work,row){
    work.official_page=row.officials[0].url;
    work.work_source_scope=scope;
    if(row.caution&&!String(work.source_caution||'').includes(row.caution))work.source_caution=(work.source_caution?work.source_caution+'；':'')+row.caution;
    if(row.invalid)work.source_invalidated=row.invalid.map(item=>({...item}));
  }
  function addCatalogueSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!hasAnchor(sources.map(item=>item.url),row))return;
    const blocked=new Set((row.invalid||[]).map(item=>item.url));
    work.sources=sources.filter(item=>!blocked.has(item.url));
    for(const source of allNew(row))if(!work.sources.some(item=>item.url===source.url))work.sources.push({...source,identity:true,scope:'work_identity_only'});
    addFields(work,row);
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||!hasAnchor(String(work.src||''),row))return work;
    work.src=appendText(work.src,row);
    addFields(work,row);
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
    if(!row||record.id!=='film:'+row.wid||!hasAnchor(String(record.src||''),row))return record;
    record.src=appendText(record.src,row);
    if(record.film?.wid===row.wid)addCatalogueSources(record.film,row);
    addFields(record,row);
    return record;
  };
  window.JINTAI_FILM_BATCH27_V746=Object.freeze(rows);
})();
