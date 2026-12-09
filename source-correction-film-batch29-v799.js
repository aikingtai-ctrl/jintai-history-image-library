/* Twelve verified work identities; old IMDb mediaindex links retained. */
(()=>{
  const rows=[
    {
        "wid": "daft-punk-around-the-world-1997",
        "anchor": "https://www.imdb.com/title/tt6692892/mediaindex/",
        "officials": [
            {
                "site": "Daft Punk 官方《Homework》及视频目录",
                "url": "https://www.daftpunk.com/homework/"
            }
        ],
        "caution": "艺人官网核《Homework》1997 与《Around the World》视频目录；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "franz-ferdinand-take-me-out-2004",
        "anchor": "https://www.imdb.com/title/tt6789472/mediaindex/",
        "officials": [
            {
                "site": "Nexus Studios 原视频制作页",
                "url": "https://nexusstudios.com/work/take-me-out/"
            },
            {
                "site": "Nexus Studios 2004 年回溯",
                "url": "https://nexusstudios.com/work/right-action/"
            }
        ],
        "caution": "Nexus 原视频页核 Jonas Odell 导演，回溯页称 2004 年作品；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "hunt-2022",
        "anchor": "https://www.imdb.com/title/tt6931658/mediaindex/",
        "officials": [
            {
                "site": "Film Fest Gent 2022 节目页",
                "url": "https://www.filmfestival.be/en/film/hunt"
            }
        ],
        "caution": "电影节页核李政宰执导的韩国电影《Hunt》2022 身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "blue-gate-crossing-2002",
        "anchor": "https://www.imdb.com/title/tt0333764/mediaindex/",
        "officials": [
            {
                "site": "戛纳导演双周 2002 节目页",
                "url": "https://www.quinzaine-cineastes.fr/en/film/blue-gate-crossing"
            },
            {
                "site": "Pyramide 发行公司作品页",
                "url": "https://pyramide-productions.com/en/node/104"
            }
        ],
        "caution": "导演双周记 2002 放映，发行公司另记 2001 制作年及 2003 法国上映；年份口径不同，旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "chanel-no5-the-film-2004",
        "anchor": "https://www.imdb.com/title/tt4399550/mediaindex/",
        "officials": [
            {
                "site": "CHANEL 官方发布原广告",
                "url": "https://www.youtube.com/watch?v=0hcaaKhGL00"
            }
        ],
        "caution": "CHANEL 官方视频描述称 2004 广告，由 Baz Luhrmann 执导、Nicole Kidman 出演；2012 是上传年，旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "hovis-boy-on-bike-1973",
        "anchor": "https://www.imdb.com/title/tt11588548/mediaindex/",
        "officials": [
            {
                "site": "Hovis 品牌历史",
                "url": "https://www.hovis.co.uk/our-story"
            },
            {
                "site": "BFI 馆藏修复页",
                "url": "https://replay.bfi.org.uk/video/b993f873-b7c2-5191-a0f1-6918500ad209"
            }
        ],
        "caution": "Hovis 品牌史称 1973 首播，BFI 馆藏页标 1974-02-01，日期口径有差异；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "empresses-in-the-palace-2011",
        "anchor": "https://www.imdb.com/title/tt2374683/mediaindex/",
        "officials": [
            {
                "site": "爱奇艺《後宮甄嬛傳》官方专辑",
                "url": "https://www.iq.com/album/%E5%BE%8C%E5%AE%AE%E7%94%84%E5%AC%9B%E5%82%B3-2011-19rrhbemy9?lang=zh_cn"
            }
        ],
        "caution": "播出平台专辑页核 2011 年、76 集原剧身份；不混同国际剪辑版，旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "daft-punk-one-more-time-2000",
        "anchor": "https://www.imdb.com/title/tt7431810/mediaindex/",
        "officials": [
            {
                "site": "Daft Punk 官方《Discovery》及视频目录",
                "url": "https://www.daftpunk.com/discovery/"
            },
            {
                "site": "Official Charts 2000 年单曲榜",
                "url": "https://www.officialcharts.com/charts/dance-singles-chart/20001119/104/"
            }
        ],
        "caution": "单曲榜核《One More Time》2000 年上榜，艺人官网《Discovery》专辑为 2001 年；视频首发日未核，旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "bmw-the-hire-ambush-2001",
        "anchor": "https://www.imdb.com/title/tt0283875/mediaindex/",
        "officials": [
            {
                "site": "BMW Group 原厂《The Hire》回顾",
                "url": "https://newsroom.bmwgroup.com/americas/bmw-na-50th-anniversary--50-stories-for-50-years--chapter-27-the-hire-bmws-revolutionary-brand-campaign/"
            }
        ],
        "caution": "BMW 原厂称《Ambush》2001-04-26 首次上线，由 John Frankenheimer 执导；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "life-2009",
        "anchor": "https://www.imdb.com/title/tt1533395/mediaindex/",
        "officials": [
            {
                "site": "BBC 2009/10 官方年度评估",
                "url": "https://downloads.bbc.co.uk/annualreport/pdf/bbc_executive_2009_10.pdf"
            }
        ],
        "caution": "BBC 2009/10 年报核自然纪录剧集《Life》，此页未核单集首播日；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "life-is-beautiful-1997",
        "anchor": "https://www.imdb.com/title/tt0118799/mediaindex/",
        "officials": [
            {
                "site": "Miramax 官方影片页",
                "url": "https://www.miramax.com/movie/life-is-beautiful-la-vita-e-bella/"
            },
            {
                "site": "戛纳电影节 1998 参赛页",
                "url": "https://www.festival-cannes.com/en/f/la-vita-e-bella/"
            }
        ],
        "caution": "Miramax 核 Benigni 电影《美丽人生》1997 作品身份；旧 JPEG 存在明显画面错配风险，不可视为正片帧，须独立隔离验收"
    },
    {
        "wid": "johnnie-walker-the-man-who-walked-around-the-world-2009",
        "anchor": "https://www.imdb.com/title/tt13283460/mediaindex/",
        "officials": [
            {
                "site": "Diageo 品牌持有人回顾",
                "url": "https://www.diageo.com/en/news-and-media/stories/2024/making-strides-reflecting-on-25-years-of-keep-walking-and-its-future"
            }
        ],
        "caution": "Diageo 核 2009 年 Robert Carlyle 主演广告身份；旧 JPEG 原帧归属与许可待核"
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
  window.JINTAI_FILM_BATCH29_V799=Object.freeze(rows);
})();
