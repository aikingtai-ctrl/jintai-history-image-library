/* Sixteen original work-identity sources; old IMDb links remain visible. */
(()=>{
  const rows=[
  {
    "wid": "amachan-2013",
    "anchor": "https://www.imdb.com/title/tt2188562/mediaindex/",
    "officials": [
      {
        "site": "NHK Archives 官方作品页",
        "url": "https://www2.nhk.or.jp/archives/movies/?id=D0009050069_00000"
      },
      {
        "site": "NHK On Demand 官方作品页",
        "url": "https://www.nhk-ondemand.jp/program/P201300106800000/"
      }
    ],
    "caution": "NHK 作品档案标明第88部晨间剧；页面结构化播出记录含2013年4月1日。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "bpm-2017",
    "anchor": "https://www.imdb.com/title/tt6135348/mediaindex/",
    "officials": [
      {
        "site": "戛纳电影节原参赛作品页",
        "url": "https://www.festival-cannes.com/f/120-battements-par-minute/"
      }
    ],
    "caution": "电影节作品页核 2017 长片与导演。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "hanzawa-naoki-2013",
    "anchor": "https://www.imdb.com/title/tt2930136/mediaindex/",
    "officials": [
      {
        "site": "TBS 官方作品页",
        "url": "https://www.tbs.co.jp/hanzawa_naoki/2013/"
      }
    ],
    "caution": "TBS 2013年版官方页写明日曜剧场及7月7日开播。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "homecoming-2018",
    "anchor": "https://www.imdb.com/title/tt7008682/mediaindex/",
    "officials": [
      {
        "site": "Prime Video 官方剧集页",
        "url": "https://www.primevideo.com/-/en/detail/0O911ZMTZ6SANCVJJF9CHS8KM4"
      }
    ],
    "caution": "发行平台剧集页核 2018 电视剧与主演。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "john-lewis-monty-the-penguin-2014",
    "anchor": "https://www.imdb.com/title/tt6424142/mediaindex/",
    "officials": [
      {
        "site": "John Lewis 官方频道原广告页",
        "url": "https://www.youtube.com/watch?v=iccscUFY860"
      }
    ],
    "caution": "品牌官方频道原广告标题核 2014 年与 Monty 身份；另有 John Lewis 历年广告页，完整 GET 偶发超时。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "kikujiro-1999",
    "anchor": "https://www.imdb.com/title/tt0199683/mediaindex/",
    "officials": [
      {
        "site": "Festival de Cannes 官方作品页",
        "url": "https://www.festival-cannes.com/en/f/kikujiro/"
      }
    ],
    "caution": "戛纳官方作品页列1999年竞赛长片、导演北野武。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "lana-del-rey-born-to-die-2011",
    "anchor": "https://www.imdb.com/title/tt7078332/mediaindex/",
    "officials": [
      {
        "site": "Universal Music 2011 官方 MV 发布页",
        "url": "https://www.universal-music.de/lana-del-rey/news/album-vorgeschmack-offizieller-born-to-die-clip-online-204474"
      }
    ],
    "caution": "唱片公司 2011-12-15 新闻明确官方 MV 上线；不混同 2012 专辑发行。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "living-forever-in-burning-flames-1965",
    "anchor": "https://www.imdb.com/title/tt0483922/mediaindex/",
    "officials": [
      {
        "site": "中国电影家协会展映片单",
        "url": "https://www.cfa.org.cn/cfa/ljwm/dt/2021071315335368591/index.html"
      }
    ],
    "caution": "行业协会展映页核 1965 年、出品厂与导演水华。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "luther-2010",
    "anchor": "https://www.imdb.com/title/tt1474684/mediaindex/",
    "officials": [
      {
        "site": "BBC 2010/11 官方年度评估，第27页",
        "url": "https://downloads.bbc.co.uk/annualreport/pdf/bbc_executive_2010_11.pdf#page=27"
      }
    ],
    "caution": "BBC 年度评估核剧集与主演，报告年份不冒称首播日。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "midnight-diner-2009",
    "anchor": "https://www.imdb.com/title/tt1882928/mediaindex/",
    "officials": [
      {
        "site": "MBS 動画イズム 官方作品页",
        "url": "https://dougaizm.mbs.jp/programs/b3bf7628-fdbb-4039-b8d8-bd31395a8677"
      }
    ],
    "caution": "MBS节目页明确2009年、10集、电视剧；与2014年电影及后续季区别。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "misaeng-2014",
    "anchor": "https://www.imdb.com/title/tt4240730/mediaindex/",
    "officials": [
      {
        "site": "tvN / CJ ENM 官方作品页",
        "url": "https://tvn.cjenm.com/ko/misaeng/"
      }
    ],
    "caution": "tvN官方节目页显示2014年10月17日至12月20日播出，栏目为电视剧。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "north-and-south-2004",
    "anchor": "https://www.imdb.com/title/tt0417349/mediaindex/",
    "officials": [
      {
        "site": "BBC 2004/05 官方年报，第18页",
        "url": "https://downloads.bbc.co.uk/annualreport/pdf/2004-05/bbc_2004_05.pdf#page=18"
      }
    ],
    "caution": "BBC 年报正文核 BBC One 改编与主演，2004/05 为报告年份口径；不当作首播日期。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "rogue-one-2016",
    "anchor": "https://www.imdb.com/title/tt3748528/mediaindex/",
    "officials": [
      {
        "site": "Lucasfilm 官方电影页",
        "url": "https://www.lucasfilm.com/productions/rogue-one/"
      }
    ],
    "caution": "Lucasfilm 作品页核电影年份与导演。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "samurai-champloo-2004",
    "anchor": "https://www.imdb.com/title/tt0423731/mediaindex/",
    "officials": [
      {
        "site": "富士电视台原播出页",
        "url": "https://www.fujitv.co.jp/b_hp/samuraichamploo/"
      }
    ],
    "caution": "原播出电视台节目页列 2004 年各集日期。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "seventeen-moments-of-spring-1973",
    "anchor": "https://www.imdb.com/title/tt0069628/mediaindex/",
    "officials": [
      {
        "site": "高尔基电影制片厂馆藏页",
        "url": "https://gorkyfilm.ru/catalog/zolotaya-kollekcziya/semnadczat-mgnovenij-vesny/"
      }
    ],
    "caution": "出品制片厂馆藏页核 1973 剧集作品身份。；旧 JPEG 原帧归属与许可待核"
  },
  {
    "wid": "the-36th-chamber-of-shaolin-1978",
    "anchor": "https://www.imdb.com/title/tt0078243/mediaindex/",
    "officials": [
      {
        "site": "香港电影资料馆 1975–79 电影年鉴，第9页",
        "url": "https://www.filmarchive.gov.hk/documents/6.-Research-and-Publication/06-05_Publications/01_Hong-Kong-Filmography-Series/Vol-VIII-1975-1979-/hkfilmographyseries_08_foreword.pdf#page=9"
      }
    ],
    "caution": "香港电影资料馆 1978 票房表列本片、邵氏、刘家良；另一馆方 2020 放映页标 1977，年份口径冲突保留待核。；旧 JPEG 原帧归属与许可待核"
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
  window.JINTAI_FILM_BATCH30_V832=Object.freeze(rows);
})();
