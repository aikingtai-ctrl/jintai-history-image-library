/* Five verified work identities; old IMDb mediaindex links retained. */
(()=>{
  const rows=[
    {
        "wid": "kanal-1957",
        "anchor": "https://www.imdb.com/title/tt0050585/mediaindex/",
        "officials": [
            {
                "site": "Criterion Collection 作品页",
                "url": "https://www.criterion.com/films/916-kanal"
            }
        ],
        "caution": "Criterion 作品页核《下水道》1957 条目年，戛纳另记 1956 制作年，两者年份口径不同；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "autumn-sonata-1978",
        "anchor": "https://www.imdb.com/title/tt0077711/mediaindex/",
        "officials": [
            {
                "site": "Criterion Collection 作品页",
                "url": "https://www.criterion.com/films/605-autumn-sonata"
            }
        ],
        "caution": "Criterion 作品页只核《秋日奏鸣曲》1978 同版电影身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "sailor-suit-and-machine-gun-1981",
        "anchor": "https://www.imdb.com/title/tt0083021/mediaindex/",
        "officials": [
            {
                "site": "KADOKAWA 1981 版权目录",
                "url": "https://globalcinema.kadokawa.co.jp/library/entry-3159.html"
            }
        ],
        "caution": "KADOKAWA 版权目录核 1981 年原片，同页另列 2016 年续作，不能混同；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "rosalia-malamente-2018",
        "anchor": "https://www.imdb.com/title/tt8925692/mediaindex/",
        "officials": [
            {
                "site": "CANADA 制作方自上传作品页",
                "url": "https://vimeo.com/272571561"
            },
            {
                "site": "Rosalía 官方音乐视频",
                "url": "https://www.youtube.com/watch?v=Rht7rBHuXW8"
            }
        ],
        "caution": "CANADA 制作页与 Rosalía 官方视频只核 2018 年《Malamente》作品身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "madonna-express-yourself-1989",
        "anchor": "https://www.imdb.com/title/tt2036364/mediaindex/",
        "officials": [
            {
                "site": "Madonna 官方作品目录",
                "url": "https://www.madonna.com/products/express-yourself"
            }
        ],
        "caution": "Madonna 官方目录核 1989 单曲条目和 David Fincher 音乐视频身份，视频首播日期未核；旧 JPEG 原帧归属与许可待核"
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
  window.JINTAI_FILM_BATCH28_V773=Object.freeze(rows);
})();
