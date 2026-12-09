/* 22 verified work identity updates; preserve legacy IMDb media links. */
(()=>{
  const rows=[
  {
    "wid": "dove-real-beauty-sketches-2013",
    "anchor": "https://www.imdb.com/title/tt5168788/mediaindex/",
    "officials": [
      {
        "site": "Unilever 2013 Annual Report",
        "url": "https://www.unilever.com/files/origin/57d96b7700473ad2f70167a24fdfd425ee960b92.pdf/unilever-ar13.pdf"
      },
      {
        "site": "Unilever corporate site",
        "url": "https://hive-beta.unilever.com/news/press-and-media/press-releases/2024/cannes-lions-announces-unilever-as-creative-marketer-of-the-year/"
      }
    ],
    "caution": "联合利华年报证2013年4月广告活动；不据此推断旧图原帧、许可或首次播出日。"
  },
  {
    "wid": "stromae-papaoutai-2013",
    "anchor": "https://www.imdb.com/title/tt3992794/mediaindex/",
    "officials": [
      {
        "site": "Universal Music",
        "url": "https://www.universal-music.de/stromae/news/stromae-hat-sein-neues-video-zur-single-papaoutai-veroeffentlicht-223595"
      }
    ],
    "caution": "环球音乐2013年8月5日新闻证作品已发布；新闻日期不等于MV首次上线日期。"
  },
  {
    "wid": "angels-in-america-2003",
    "anchor": "https://www.imdb.com/title/tt0318997/mediaindex/",
    "officials": [
      {
        "site": "HBO Max / WBD",
        "url": "https://www.hbomax.com/show/87610546-a048-48d9-a1a9-b2bfc9185c49"
      }
    ],
    "caution": "HBO Max原页证2003年影像剧集版本；勿混同同名舞台剧。"
  },
  {
    "wid": "michael-jackson-bad-1987",
    "anchor": "https://www.imdb.com/title/tt0124288/mediaindex/",
    "officials": [
      {
        "site": "Michael Jackson official estate site",
        "url": "https://www.michaeljackson.com/watch/bad/"
      },
      {
        "site": "BFI Sight and Sound",
        "url": "https://www.bfi.org.uk/sight-and-sound/videos/scorsese-new-york-city"
      }
    ],
    "caution": "官方视频页证作品身份，BFI证1987年；不把专辑发行日期当成MV首播日。"
  },
  {
    "wid": "passionate-years-2001",
    "anchor": "https://www.imdb.com/title/tt1373286/mediaindex/",
    "officials": [
      {
        "site": "CNTV / CCTV program archive",
        "url": "https://www.cntv.cn/baidu/special/junlv/01/index.shtml"
      },
      {
        "site": "Beijing Entertainment News via Sina",
        "url": "https://ent.sina.com.cn/v/2001-10-19/60627.html"
      }
    ],
    "caution": "央视剧集页证身份，2001年10月19日报道证当时已播；报道日期不等于首播日。"
  },
  {
    "wid": "cairo-station-1958",
    "anchor": "https://www.imdb.com/title/tt0051390/mediaindex/",
    "officials": [
      {
        "site": "BFI Player",
        "url": "https://player.bfi.org.uk/subscription/film/watch-cairo-station-1958-online"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "hansan-rising-dragon-2022",
    "anchor": "https://www.imdb.com/title/tt21109538/mediaindex/",
    "officials": [
      {
        "site": "KOFIC Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20209343&strMenuId=010301"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "after-the-storm-2016",
    "anchor": "https://www.imdb.com/title/tt5294966/mediaindex/",
    "officials": [
      {
        "site": "Festival de Cannes",
        "url": "https://www.festival-cannes.com/en/f/umi-yorimo-mada-fukaku/"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "creation-of-the-gods-ii-demon-force-2025",
    "anchor": "https://www.imdb.com/title/tt32843325/mediaindex/",
    "officials": [
      {
        "site": "1905 / China Movie Channel film database",
        "url": "https://www.1905.com/mdb/film/2256837/"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "the-attorney-2013",
    "anchor": "https://www.imdb.com/title/tt3404140/mediaindex/",
    "officials": [
      {
        "site": "KOFIC Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20134803&strMenuId=010301"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "a-writers-odyssey-2021",
    "anchor": "https://www.imdb.com/title/tt9685342/mediaindex/",
    "officials": [
      {
        "site": "1905 / China Movie Channel film database",
        "url": "https://www.1905.com/mdb/film/2239512/"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "jay-chou-mojito-2020",
    "anchor": "https://www.imdb.com/title/tt11867906/mediaindex/",
    "officials": [
      {
        "site": "JVR Music / artist label",
        "url": "https://www.jvrmusic.com/artist/news/detail/1271014306351288320?lang=zh_CN"
      }
    ],
    "caution": "杰威尔唱片公司2020年原页证作品、艺人及MV；现展示GPT Image原创概念图，非MV原帧；导演字段仍待独立核实。"
  },
  {
    "wid": "national-gallery-2014",
    "anchor": "https://www.imdb.com/title/tt3720794/mediaindex/",
    "officials": [
      {
        "site": "IDFA documentary festival archive",
        "url": "https://www.idfa.nl/en/film/3e77cd00-ca3a-42d7-90ac-aca042f83438/national-gallery/"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "channel-4-meet-the-superhumans-2012",
    "anchor": "https://www.imdb.com/title/tt44861919/mediaindex/",
    "officials": [
      {
        "site": "Channel 4 press office",
        "url": "https://www.channel4.com/press/news/meet-superhumans"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "patrick-melrose-2018",
    "anchor": "https://www.imdb.com/title/tt6586318/mediaindex/",
    "officials": [
      {
        "site": "Sky series catalogue",
        "url": "https://www.sky.com/watch/series/9daa403f-ae7c-4b4e-9787-da0fcd4efa2e/season-1"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "golden-marriage-2007",
    "anchor": "https://www.imdb.com/title/tt1503418/mediaindex/",
    "officials": [
      {
        "site": "CCTV archive, contemporaneous newspaper interview",
        "url": "https://news.cctv.com/performance/20071008/101294.shtml"
      }
    ],
    "caution": "央视保存2007年10月报道证当时已播；报道日期不等于首播日。"
  },
  {
    "wid": "dior-lady-blue-shanghai-2010",
    "anchor": "https://www.imdb.com/title/tt1712185/mediaindex/",
    "officials": [],
    "caution": "CLM BBDO创作参与者作品集证作品身份及2010年活动口径；并非Dior自有页面，未证首次放映日期。",
    "replacement": [
      {
        "site": "CLM BBDO campaign contributor portfolio on Vimeo",
        "url": "https://vimeo.com/21688645"
      }
    ],
    "contributor_page": "https://vimeo.com/21688645"
  },
  {
    "wid": "perry-mason-2020",
    "anchor": "https://www.imdb.com/title/tt2077823/mediaindex/",
    "officials": [
      {
        "site": "HBO Max / Warner Bros Discovery series catalogue",
        "url": "https://www.hbomax.com/show/8ccb1cc2-4a3f-4929-8a90-900b1ed9d44d"
      }
    ],
    "caution": "HBO Max页面核马修·瑞斯主演的2020年剧集版本；不能混同1957年版。"
  },
  {
    "wid": "moving-1993",
    "anchor": "https://www.imdb.com/title/tt0107736/mediaindex/",
    "officials": [
      {
        "site": "Yomiuri Television, film producer",
        "url": "https://www.ytv.co.jp/corp/updata/file_x85lkz2ugpjygus7dwycg71m6nmcfn.pdf"
      }
    ],
    "caution": "出品方读卖电视台资料区分1993年原片与2023年4K修复。"
  },
  {
    "wid": "successor-2024",
    "anchor": "https://www.imdb.com/title/tt32613601/mediaindex/",
    "officials": [
      {
        "site": "1905 / China Movie Channel film database",
        "url": "https://www.1905.com/mdb/film/2257907/"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "the-man-standing-next-2020",
    "anchor": "https://www.imdb.com/title/tt11358398/mediaindex/",
    "officials": [
      {
        "site": "KOFIC Korean Film Council",
        "url": "https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20180939&strMenuId=010301"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  },
  {
    "wid": "the-english-2022",
    "anchor": "https://www.imdb.com/title/tt11771270/mediaindex/",
    "officials": [
      {
        "site": "British Council UK Films Database",
        "url": "https://filmsandfestivals.britishcouncil.org/projects/the-english"
      }
    ],
    "caution": "作品原页仅核身份及年份；旧JPEG原帧归属与使用许可待核。"
  }
];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='机构、播出平台或创作参与方原页仅核作品身份与版本；本站旧 JPEG 原帧出处和使用许可另待核';
  const allNew=row=>[...(row.replacement||[]),...row.officials];
  const hasAnchor=(urls,row)=>urls.includes(row.anchor)||allNew(row).some(source=>urls.includes(source.url));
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
  window.JINTAI_FILM_BATCH31_V860=Object.freeze(rows);
})();
