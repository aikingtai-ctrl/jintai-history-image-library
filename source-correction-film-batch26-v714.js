/* 15 verified institution/platform work pages; two wrong IMDb-media links removed. */
(()=>{
  const rows=[
    {
        "wid": "src-1fbfc09790979e77",
        "anchor": "https://www.imdb.com/title/tt0232500/mediaindex/",
        "officials": [
            {
                "site": "Apple TV 作品身份页",
                "url": "https://tv.apple.com/us/movie/the-fast-and-the-furious/umc.cmc.1qz0cnzbx8vru9v0tvywnwuka"
            }
        ],
        "caution": "2001 赛车片；Universal 原页本轮 HTTP 502，采用平台独立作品页；不借 1954 同名片或系列其他集"
    },
    {
        "wid": "src-d9a195a07703b8fe",
        "anchor": "https://www.imdb.com/title/tt0338094/mediaindex/",
        "officials": [
            {
                "site": "Disney+ 作品身份页",
                "url": "https://www.disneyplus.com/whats-on/entity-36dd0a60-fe80-4978-9789-ce8d5d9c5646"
            }
        ],
        "caution": "2003 Rob Minkoff 版；排除 2023 Justin Simien 版"
    },
    {
        "wid": "src-863f87ffc0557f1e",
        "anchor": "https://www.imdb.com/title/tt1758810/mediaindex/",
        "officials": [
            {
                "site": "Universal Pictures At Home 作品身份页",
                "url": "https://www.universalpicturesathome.com/movies/the-snowman"
            }
        ],
        "caution": "2017 Tomas Alfredson 犯罪片；不是动画同名作品"
    },
    {
        "wid": "src-0040f44ee2778a36",
        "anchor": "https://www.imdb.com/title/tt15255288/mediaindex/",
        "officials": [
            {
                "site": "Netflix 作品身份页",
                "url": "https://www.netflix.com/title/81212842"
            }
        ],
        "caution": "2023 续集；排除 2019 原片"
    },
    {
        "wid": "src-2a6581b67189de5e",
        "anchor": "https://www.imdb.com/title/tt14923260/mediaindex/",
        "officials": [
            {
                "site": "Netflix Media Center 作品身份页",
                "url": "https://media.netflix.com/en/only-on-netflix/80992263"
            }
        ],
        "caution": "2023 电影；导演与主演作身份锚"
    },
    {
        "wid": "src-4d5b1ca2248cbcb4",
        "anchor": "https://www.imdb.com/title/tt4463894/mediaindex/",
        "officials": [
            {
                "site": "Netflix 作品身份页",
                "url": "https://www.netflix.com/st/title/80232655"
            }
        ],
        "caution": "2019 代际续作；排除 1971 与 2000 同名版本"
    },
    {
        "wid": "src-0f676810db7b6656",
        "anchor": "https://www.imdb.com/title/tt0087985/mediaindex/",
        "officials": [
            {
                "site": "ICAA Spanish film register 作品身份页",
                "url": "https://sede.mcu.gob.es/CatalogoICAA/en-us/Peliculas/Detalle?Pelicula=254284"
            }
        ],
        "caution": "1984 John Milius 版；原西语国家电影登记含英文原名及 Swayze 演员；排除 2012 重拍"
    },
    {
        "wid": "src-a393b3c3c24026be",
        "anchor": "https://www.imdb.com/title/tt1226837/mediaindex/",
        "officials": [
            {
                "site": "Apple TV / Amazon Studios 作品身份页",
                "url": "https://tv.apple.com/us/movie/beautiful-boy/umc.cmc.3465vxu8olcehkhric2v1vzk4"
            }
        ],
        "caution": "2018 David/Nic Sheff 故事；排除其他同名影片"
    },
    {
        "wid": "src-d561342c98a2de13",
        "anchor": "https://www.imdb.com/title/tt14031218/mediaindex/",
        "officials": [
            {
                "site": "Sundance Institute 作品身份页",
                "url": "https://www.sundance.org/blogs/2020-sundance-film-festival-118-feature-films-announced-3/"
            }
        ],
        "caution": "旧 IMDb tt14031218 为 2021 电视单集，已从有效来源剔除；Sundance 按 2020 影展，目录 2021 为公映口径；旧 JPEG 原帧归属待核",
        "invalid": [
            {
                "url": "https://www.imdb.com/title/tt14031218/mediaindex/",
                "reason": "2021 TV Episode，非本作品"
            }
        ],
        "replacement": [
            {
                "site": "IMDb 正确电影条目",
                "url": "https://www.imdb.com/title/tt10633456/"
            }
        ]
    },
    {
        "wid": "src-be089ab03fe3b55c",
        "anchor": "https://www.imdb.com/title/tt0398017/mediaindex/",
        "officials": [
            {
                "site": "Netflix 作品身份页",
                "url": "https://www.netflix.com/title/70038937"
            }
        ],
        "caution": "2005 Clive Owen 影片；排除 2002 Jean-Claude Van Damme 同名片"
    },
    {
        "wid": "once-upon-a-time-in-america-1984",
        "anchor": "https://www.imdb.com/title/tt0087843/mediaindex/",
        "officials": [
            {
                "site": "ACMI moving-image museum 作品身份页",
                "url": "https://www.acmi.net.au/works/83686--once-upon-a-time-in-america/"
            }
        ],
        "caution": "意大利/美国电影；1984 公映口径，馆方/制作可能有 1983 口径"
    },
    {
        "wid": "new-world-2013",
        "anchor": "https://www.imdb.com/title/tt2625030/mediaindex/",
        "officials": [
            {
                "site": "ICAA Spanish film register 作品身份页",
                "url": "https://sede.mcu.gob.es/CatalogoICAA/en-us/Peliculas/Detalle?Pelicula=93214"
            }
        ],
        "caution": "韩国电影《新世界》；非其他同名作品"
    },
    {
        "wid": "mount-hakkoda-1977",
        "anchor": "https://www.imdb.com/title/tt0203549/mediaindex/",
        "officials": [
            {
                "site": "National Film Archive of Japan 作品身份页",
                "url": "https://nfad.nfaj.go.jp/det.php?data_id=1693"
            }
        ],
        "caution": "日本电影《八甲田山》"
    },
    {
        "wid": "never-say-never-2023",
        "anchor": "https://www.imdb.com/title/tt31998035/mediaindex/",
        "officials": [
            {
                "site": "Shanghai International Film Festival official news 作品身份页",
                "url": "https://www.siff.com/content?aid=101230706140946446640463034716165205"
            }
        ],
        "caution": "旧 IMDb tt31998035 为 MLW 摔角电视特别节目，已从有效来源剔除；旧 JPEG 原帧归属待核",
        "invalid": [
            {
                "url": "https://www.imdb.com/title/tt31998035/mediaindex/",
                "reason": "2023 TV Special，非本作品"
            }
        ],
        "replacement": [
            {
                "site": "IMDb 正确电影条目",
                "url": "https://www.imdb.com/title/tt20865116/"
            }
        ]
    },
    {
        "wid": "hovis-go-on-lad-2008",
        "anchor": "https://www.imdb.com/title/tt11588526/mediaindex/",
        "officials": [
            {
                "site": "Liverpool Film Office 作品身份页",
                "url": "https://liverpoolfilmoffice.tv/industry-endorsements/go-on-lad-hovis-commercial/"
            }
        ],
        "caution": "英国 Hovis 广告；网页日期不等于首播日"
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
  window.JINTAI_FILM_BATCH26_V714=Object.freeze(rows);
})();
