/* Twelve fixed batch-32 work identities; two director corrections. */
(()=>{
  const rows=[
  {
    "wid": "feather-flies-to-the-sky-2017",
    "anchor": "https://www.imdb.com/title/tt8638252/mediaindex/",
    "officials": [
      {
        "site": "iQIYI official series guide",
        "url": "https://www.iq.com/wiki/zh_cn/album/%E9%B8%A1%E6%AF%9B%E9%A3%9E%E4%B8%8A%E5%A4%A9-2017-19rrh8z6bp"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。",
    "director_from": "余淳",
    "director_to": "余丁"
  },
  {
    "wid": "ripe-town-2023",
    "anchor": "https://www.imdb.com/title/tt28114772/mediaindex/",
    "officials": [
      {
        "site": "WeTV series page",
        "url": "https://wetv.vip/zh-cn/play/4p386ozh0sxpo2p-%E7%B9%81%E5%9F%8E%E4%B9%8B%E4%B8%8B"
      },
      {
        "site": "Beijing Youth Daily contemporary debut report",
        "url": "https://app.bjtitle.com/8816/newshow.php?did=867950049830928&mood=&newsid=6422915&typeid=3&uid=0"
      }
    ],
    "caution": "WeTV作品页标2022；北京青年报同期报道核2023年10月13日首播，本站保留首播年2023。机构原页仅核作品身份；旧JPEG原帧归属与许可待核。",
    "director_from": "曹盾",
    "director_to": "王铮"
  },
  {
    "wid": "crash-landing-on-you-2019",
    "anchor": "https://www.imdb.com/title/tt10850932/mediaindex/",
    "officials": [
      {
        "site": "Netflix launch announcement",
        "url": "https://about.netflix.com/en/news/netflix-to-launch-highly-anticipated-romantic-comedy-crash-landing-on-you-starring-hyun-bin-and-son-ye-jin"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "happy-as-lazzaro-2018",
    "anchor": "https://www.imdb.com/title/tt6752992/mediaindex/",
    "officials": [
      {
        "site": "Festival de Cannes film archive",
        "url": "https://www.festival-cannes.com/en/f/lazzaro-felice/"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "once-upon-a-time-in-anatolia-2011",
    "anchor": "https://www.imdb.com/title/tt1827487/mediaindex/",
    "officials": [
      {
        "site": "Festival de Cannes film archive",
        "url": "https://www.festival-cannes.com/en/f/bir-zamanlar-anadolu-da/"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "blue-eye-samurai-s1-2023",
    "anchor": "https://www.imdb.com/title/tt13309742/mediaindex/",
    "officials": [
      {
        "site": "Netflix season-one announcement",
        "url": "https://about.netflix.com/en/news/animated-series-blue-eye-samurai-renewed-for-second-season"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "1899-2022",
    "anchor": "https://www.imdb.com/title/tt9319668/mediaindex/",
    "officials": [
      {
        "site": "Netflix premiere announcement",
        "url": "https://about.netflix.com/en/news/1899-exclusive-premiere-of-the-mystery-series-highlight-of-the-year"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "inside-men-2015",
    "anchor": "https://www.imdb.com/title/tt3779028/mediaindex/",
    "officials": [
      {
        "site": "Korean Film Council film database",
        "url": "https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20149314"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "man-of-marble-1977",
    "anchor": "https://www.imdb.com/title/tt0075902/mediaindex/",
    "officials": [
      {
        "site": "Andrzej Wajda film archive",
        "url": "https://wajda.pl/film/czlowiek-z-marmuru/"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "one-cut-of-the-dead-2017",
    "anchor": "https://www.imdb.com/title/tt7914416/mediaindex/",
    "officials": [
      {
        "site": "Japanese Film Database",
        "url": "https://jfdb.jp/en/title/8059"
      }
    ],
    "caution": "机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "inu-oh-2021",
    "anchor": "https://www.imdb.com/title/tt10540510/mediaindex/",
    "officials": [
      {
        "site": "Venice Biennale film archive",
        "url": "https://asac.labiennale.org/attivita/cinema/495956"
      }
    ],
    "caution": "威尼斯双年展2021年展映，本站2021按电影节首映口径；日本院线上映年份另计。机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  },
  {
    "wid": "the-heike-story-2022",
    "anchor": "https://www.imdb.com/title/tt15353550/mediaindex/",
    "officials": [
      {
        "site": "Fuji TV original announcement hosted by PR TIMES",
        "url": "https://prtimes.jp/main/html/rd/p/000001124.000000084.html"
      }
    ],
    "caution": "富士电视台公告列2021年9月FOD先行配信、2022年1月电视播出；本站2022按电视播出年，非最早公开年份。机构原页仅核作品身份；旧JPEG原帧归属与许可待核。"
  }
];

  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='机构、出品方或播出平台原页仅核作品身份与版本；本站旧 JPEG 原帧出处和使用许可另待核';
  const hasAnchor=(urls,row)=>urls.includes(row.anchor)||row.officials.some(source=>urls.includes(source.url));
  function appendText(value,row){
    const parts=String(value||'').split('；').map(item=>item.trim()).filter(Boolean);
    for(const source of row.officials)if(!parts.includes(source.url))parts.push(source.url);
    return parts.join('；');
  }
  function addFields(work,row){
    work.official_page=row.officials[0].url;
    work.work_source_scope=scope;
    if(!String(work.source_caution||'').includes(row.caution))work.source_caution=(work.source_caution?work.source_caution+'；':'')+row.caution;
  }
  function addCatalogueSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!hasAnchor(sources.map(item=>item.url),row))return;
    for(const source of row.officials)if(!sources.some(item=>item.url===source.url))sources.push({...source,identity:true,scope:'work_identity_only'});
    if(row.director_to&&work.director===row.director_from)work.director=row.director_to;
    addFields(work,row);
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||!hasAnchor(String(work.src||''),row))return work;
    work.src=appendText(work.src,row);
    if(row.director_to&&work.dir===row.director_from)work.dir=row.director_to;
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
    if(row.director_to){
      for(const key of ['brief','_search','_subdynText'])if(typeof record[key]==='string')record[key]=record[key].replaceAll(row.director_from,row.director_to);
    }
    if(record.film?.wid===row.wid)addCatalogueSources(record.film,row);
    addFields(record,row);
    return record;
  };
  window.JINTAI_FILM_BATCH32_FIRSTPARTY_V890=Object.freeze(rows);
})();
