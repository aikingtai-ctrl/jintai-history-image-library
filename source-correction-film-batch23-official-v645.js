/* Batch-23 IMDb-only work identities: official work pages, not image provenance. */
(()=>{
  const rows=[
    {wid:'coldplay-yellow-2000',anchor:'https://www.imdb.com/title/tt6773170/mediaindex/',officials:[{site:'Coldplay 官网《Yellow》视频页',url:'https://www.coldplay.com/video/yellow/'}],caution:'官网视频页标 2000 年；页面日期不单独证明 MV 首发日，本站 JPEG 亦未核为视频截图'},
    {wid:'moon-lovers-scarlet-heart-ryeo-2016',anchor:'https://www.imdb.com/title/tt5320412/mediaindex/',officials:[{site:'SBS《달의 연인-보보경심 려》官方剧集页',url:'https://programs.sbs.co.kr/drama/scarletheart/main'},{site:'SBS《달의 연인-보보경심 려》2016 年播出清单',url:'https://programs.sbs.co.kr/drama/scarletheart/vods/52264?order=old'}]},
    {wid:'no-16-barkhor-south-street-1996',anchor:'https://www.imdb.com/title/tt3569600/mediaindex/',officials:[{site:'山形国际纪录片电影节《16, Barkhor South Street》1996 年档案',url:'https://www.yidff.jp/97/cat051/97c058-e.html'},{site:'台湾国际纪录片影展《No.16 Barkhor South Street》1996 年档案',url:'https://www.tidf.org.tw/en/films/41570'}],caution:'两电影节的英文冠词与标点略异，导演、1996 年与片长线索对应；不据此认定本站 JPEG 的单帧身份'},
    {wid:'shiri-1999',anchor:'https://www.imdb.com/title/tt0192657/mediaindex/',officials:[{site:'韩国电影资料馆《Shiri》1999 年作品档案',url:'https://eng.koreafilm.or.kr/movie/PM_010500'}]},
    {wid:'carnivale-2003',anchor:'https://www.imdb.com/title/tt0319969/mediaindex/',officials:[{site:'HBO Max《Carnivale》官方剧集页',url:'https://www.hbomax.com/show/170e5f1a-52be-4ef2-9ef6-c6e4ee4f3b49'}]},
    {wid:'anthropocene-the-human-epoch-2018',anchor:'https://www.imdb.com/title/tt8399690/mediaindex/',officials:[{site:'《Anthropocene: The Human Epoch》项目方电影页',url:'https://theanthropocene.org/film/'},{site:'Métropole Films《Anthropocene》2018 年发行页',url:'https://www.metropolefilms.com/index.php/filmlink?id=30638a26-6f1d-e811-9449-0ad9f5e1f797&lang=EN'}]},
    {wid:'ju-on-the-grudge-2002',anchor:'https://www.imdb.com/title/tt0364385/mediaindex/',officials:[{site:'Kadokawa Global Cinema《JU-ON THE GRUDGE》2002 年作品页',url:'https://globalcinema.kadokawa.co.jp/library/entry-3228.html'}]},
    {wid:'people-mountain-people-sea-2011',anchor:'https://www.imdb.com/title/tt2050604/mediaindex/',officials:[{site:'新西兰国际电影节《People Mountain People Sea》2011 年片目',url:'https://www.nziff.co.nz/2012/archive/people-mountain-people-sea/'}]},
    {wid:'ode-to-joy-2016',anchor:'https://www.imdb.com/title/tt5704228/mediaindex/',officials:[{site:'爱奇艺《欢乐颂》2016 年正版剧集页',url:'https://www.iqiyi.com/a_19rrhagj55.html'}]}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='仅核作品身份及注明的年份口径；不证明本站 JPEG 是原片单帧、首发图或已有使用权';
  const scopeFor=row=>scope+(row.caution?'；'+row.caution:'');
  function appendText(value,row){
    let text=String(value||'');
    for(const source of row.officials)if(!text.includes(source.url))text+=(text?'；':'')+source.url;
    if(row.caution&&!text.includes(row.caution))text+='；'+row.caution;
    return text;
  }
  function addCatalogueSources(work,row){
    const sources=work?.sources;
    if(!Array.isArray(sources)||!sources.some(item=>item.url===row.anchor||row.officials.some(source=>source.url===item.url)))return;
    for(const source of row.officials)if(!sources.some(item=>item.url===source.url))sources.push({...source,identity:true,scope:'work_identity_only'});
    work.official_page=row.officials[0].url;
    work.work_source_scope=scopeFor(row);
    if(row.caution)work.source_caution=row.caution;
  }
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=function(work){
    if(previousWork)previousWork(work);
    const row=work&&byWid[work.wid];
    if(!row||!String(work.src||'').includes(row.anchor)&&!String(work.src||'').includes(row.officials[0].url))return work;
    work.src=appendText(work.src,row);
    work.official_page=row.officials[0].url;
    work.work_source_scope=scopeFor(row);
    if(row.caution)work.source_caution=row.caution;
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
    if(!row||record.id!=='film:'+row.wid||!String(record.src||'').includes(row.anchor)&&!String(record.src||'').includes(row.officials[0].url))return record;
    record.src=appendText(record.src,row);
    if(record.film?.wid===row.wid)addCatalogueSources(record.film,row);
    record.work_source_scope=scopeFor(row);
    if(row.caution)record.source_caution=row.caution;
    return record;
  };
  window.JINTAI_FILM_BATCH23_OFFICIAL_V645=Object.freeze(rows);
})();
