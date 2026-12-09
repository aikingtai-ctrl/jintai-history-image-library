/* Six verified work identities added; two wrong IMDb IDs removed and image cards held. */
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
    },
    {
        "wid": "baby-reindeer-2024",
        "anchor": "https://www.imdb.com/title/tt13649112/mediaindex/",
        "officials": [
            {
                "site": "Netflix 企业新闻（作品身份辅助）",
                "url": "https://about.netflix.com/en/news/andrew-scott-and-will-ferrell-and-harper-steele-queue-issue-17"
            }
        ],
        "caution": "Netflix 企业新闻为多作品编辑文章，仅辅助核对《Baby Reindeer》剧集身份；文章日期不作首播年；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "exhuma-2024",
        "anchor": "https://www.imdb.com/title/tt27802490/mediaindex/",
        "officials": [
            {
                "site": "柏林电影节 2024 作品页",
                "url": "https://www.berlinale.de/en/2024/programme/202409500.html"
            }
        ],
        "caution": "柏林电影节作品页只核《Exhuma》2024 同版电影身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "purple-butterfly-2003",
        "anchor": "https://www.imdb.com/title/tt0363290/mediaindex/",
        "officials": [
            {
                "site": "戛纳电影节 2003 作品页",
                "url": "https://www.festival-cannes.com/en/f/purple-butterfly/"
            }
        ],
        "caution": "戛纳电影节作品页只核《紫蝴蝶》2003 同版电影身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "dae-jang-geum-2003",
        "anchor": "https://www.imdb.com/title/tt0409546/mediaindex/",
        "officials": [
            {
                "site": "MBC 官方剧集页",
                "url": "https://content.mbc.co.kr/program/drama/2604956_64284.html"
            }
        ],
        "caution": "MBC 官方剧集页只核《大长今》2003 电视剧身份；旧 JPEG 原帧归属与许可待核"
    },
    {
        "wid": "levis-drugstore-1995",
        "anchor": "https://www.imdb.com/title/tt0384700/mediaindex/",
        "officials": [
            {
                "site": "British Arrows 1995 获奖作品页",
                "url": "https://www.britisharrows.com/films/british-arrows/1995/drugstore-levi-strauss-co-europe-s-a"
            },
            {
                "site": "British Arrows 回顾文章",
                "url": "https://www.britisharrows.com/news/the-art-of-the-great-british-ad"
            }
        ],
        "invalid": [
            {
                "url": "https://www.imdb.com/title/tt0384700/mediaindex/",
                "reason": "2003 年 Gondry 导演作品合辑，非 1995 年 Levi's Drugstore 广告"
            }
        ],
        "caution": "旧 IMDb tt0384700 为 2003 年 Gondry 导演作品合辑，非《Drugstore》广告，已从有效来源移除；British Arrows 记录 1995 获奖，首播年份仍待核；旧 JPEG 乐高人物画面同帧依据缺失，已隔离，原帧归属与许可待核"
    },
    {
        "wid": "loteria-de-navidad-justino-2015",
        "anchor": "https://www.imdb.com/title/tt7632816/mediaindex/",
        "officials": [
            {
                "site": "RTVE 2015 发布报道",
                "url": "https://www.rtve.es/rtve/20151116/emotivo-cortometraje-animacion-protagoniza-por-primera-vez-campana-loteria-navidad/1255100.shtml"
            },
            {
                "site": "The One Club 获奖作品记录",
                "url": "https://www.oneclub.org/awards/theoneshow/-award/23955/justino/"
            }
        ],
        "invalid": [
            {
                "url": "https://www.imdb.com/title/tt7632816/mediaindex/",
                "reason": "2017 年 Danielle 广告，非 2015 年 Justino 动画广告"
            }
        ],
        "caution": "旧 IMDb tt7632816 为 2017 年《Danielle》，非 2015 年《Justino》，已从有效来源移除；旧 JPEG 画面写明 DANIELLE，已隔离；The One Club 的 2016 年为获奖年，旧图原帧归属与许可待核"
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
