/* Seven fixed work identities; Schmigadoon! series year corrected from 2024 to 2021. */
(()=>{
  const rows=[
  {
    "wid": "src-wd-q104018236",
    "anchor": "https://en.wikipedia.org/wiki/Schmigadoon!",
    "officials": [
      {
        "site": "Apple TV Press",
        "url": "https://www.apple.com/tv-pr/news/2021/06/apples-widely-anticipated-musical-comedy-series-schmigadoon-from-executive-producer-lorne-michaels-breaks-into-song-with-new-trailer-ahead-of-global-premiere-on-friday-july-16-2021/"
      },
      {
        "site": "Apple TV Press",
        "url": "https://www.apple.com/tv-pr/news/2023/01/apples-acclaimed-award-winning-musical-comedy-schmigadoon-takes-the-stage-for-season-two-global-premiere-on-friday-april-7-2023/"
      }
    ],
    "caution": "Apple TV原播出方证剧集2021年7月16日首季上线、2023年4月7日第二季上线；旧2024作品年已校正为2021。原说明中的2024年美国电影摄影师协会奖提名仍作为奖项年份保留。旧JPEG原帧归属与许可待核。",
    "year_from": 2024,
    "year_to": 2021
  },
  {
    "wid": "src-wd-q99239109",
    "anchor": "https://de.wikipedia.org/wiki/Hochwald_(Film)",
    "officials": [
      {
        "site": "Austrian Films",
        "url": "https://www.austrianfilms.com/film/hochwald"
      },
      {
        "site": "Austrian Film Institute",
        "url": "https://filminstitut.at/en/movies/why-not-you"
      }
    ],
    "caution": "Austrian Films与奥地利电影学院证《Hochwald/Why Not You》2020作品年；奥地利院线发行可为2021，勿混同。旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "the-little-foxes-1941",
    "anchor": "https://en.wikipedia.org/wiki/The_Little_Foxes_(film)",
    "anchors": ["https://www.imdb.com/title/tt0033836/mediaindex/"],
    "officials": [
      {
        "site": "BFI film catalogue",
        "url": "https://www.bfi.org.uk/film/de43e6b6-2ee9-5656-a736-e8771894acff/the-little-foxes"
      }
    ],
    "caution": "BFI目录核1941年电影和William Wyler；该页不证具体首映日期或旧JPEG原帧。"
  },
  {
    "wid": "a-balance-2020",
    "anchor": "https://en.wikipedia.org/wiki/A_Balance",
    "anchors": ["https://www.biff.kr/ENG/html/archive/arc_history_view.asp?kind=history&m_idx=48807&page=13&pyear=2020"],
    "officials": [
      {
        "site": "Japanese Film Database",
        "url": "https://jfdb.jp/en/title/9516"
      }
    ],
    "caution": "JFDB核《由宇子的天秤》2020作品年；日本院线日期为2021年9月17日，勿混同。旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "cesium-fallout-2024",
    "anchor": "https://zh.wikipedia.org/wiki/%E7%84%9A%E5%9F%8E",
    "officials": [
      {
        "site": "1905 / China Movie Channel",
        "url": "https://www.1905.com/mdb/film/2257911/"
      },
      {
        "site": "Hong Kong Film Development Council official data",
        "url": "https://www.fdc.gov.hk/en/publication/Hong%20Kong%20Film%20Industry%20Data%202024_EN.pdf"
      }
    ],
    "caution": "1905作品页与香港电影发展局2024年统计报告分别核影片身份与香港上映记录；各地上映日期不等于全球首映。旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "src-wd-q123900127",
    "anchor": "https://en.wikipedia.org/wiki/Saturn_Return_%282024_film%29",
    "officials": [
      {
        "site": "La Terraza Films producer",
        "url": "https://laterrazafilms.com/en/proyectos/saturn-return"
      },
      {
        "site": "Seattle International Film Festival",
        "url": "https://www.siff.net/festival/archives/festival-2024/saturn-return"
      }
    ],
    "caution": "出品方La Terraza Films及SIFF核2024电影和双导演；剧情中的1990年代非作品年。旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "gilda-1946",
    "anchor": "https://en.wikipedia.org/wiki/Gilda",
    "anchors": ["https://www.imdb.com/title/tt0038559/mediaindex/"],
    "officials": [
      {
        "site": "BBFC classification archive",
        "url": "https://www.bbfc.co.uk/release/gilda-q29sbgvjdglvbjpwwc0zmzi0otm"
      },
      {
        "site": "Sony Pictures / Columbia",
        "url": "https://www.sonypictures.com/movies/gilda"
      }
    ],
    "caution": "BBFC及索尼/哥伦比亚核1946电影；后续修复与分级日期非作品年。旧JPEG原帧归属与许可待核。"
  }
];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='机构、出品方或播出平台原页仅核作品身份与版本；本站旧 JPEG 原帧出处和使用许可另待核';
  const allNew=row=>[...(row.replacement||[]),...row.officials];
  const hasAnchor=(urls,row)=>[row.anchor,...(row.anchors||[])].some(anchor=>urls.includes(anchor))||allNew(row).some(source=>urls.includes(source.url));
  function appendText(value,row){
    const blocked=new Set((row.invalid||[]).map(item=>item.url));
    const parts=String(value||'').split('；').map(item=>item.trim()).filter(item=>item&&!blocked.has(item));
    for(const source of allNew(row))if(!parts.includes(source.url))parts.push(source.url);
    return parts.join('；');
  }
  function addFields(work,row){
    if(row.officials.length)work.official_page=row.officials[0].url;
    if(row.contributor_page)work.source_contributor_page=row.contributor_page;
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
    if(row.year_to&&work.y===row.year_from){work.y=row.year_to;work.year_correction_from=row.year_from;}
    addFields(work,row);
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=function(work){
    if(previousCatalogue)previousCatalogue(work);
    const row=work&&byWid[work.id];
    if(row){addCatalogueSources(work,row);if(row.year_to&&work.year===row.year_from){work.year=row.year_to;work.year_correction_from=row.year_from;}}
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previousIndex)previousIndex(record);
    const row=record&&byWid[String(record.id||'').replace(/^film:/,'')];
    if(!row||record.id!=='film:'+row.wid||!hasAnchor(String(record.src||''),row))return record;
    record.src=appendText(record.src,row);
    if(row.year_to){
      if(record.dyn===String(row.year_from)+'年')record.dyn=String(row.year_to)+'年';
      record.brief=String(record.brief||'').replace(/^2024 年 ·/,'2021 年 ·');
      for(const key of ['_search','_subdynText'])if(typeof record[key]==='string')record[key]=record[key].replaceAll('2024年','2021年').replaceAll('2024 年 ·','2021 年 ·');
      record.year_correction_from=row.year_from;
    }
    if(record.film?.wid===row.wid)addCatalogueSources(record.film,row);
    addFields(record,row);
    return record;
  };
  window.JINTAI_FILM_BATCH31_REMAINING_V880=Object.freeze(rows);
})();
