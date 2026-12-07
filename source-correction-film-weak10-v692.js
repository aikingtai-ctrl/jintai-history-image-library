/* Ten verified first-party work identities; cached image-frame provenance remains open. */
(()=>{
  const rows=[
    {wid:'little-women-1994',anchor:'https://en.wikipedia.org/wiki/Little_Women_(1994_film)',officials:[{site:'Sony Pictures《Little Women》1994 作品页',url:'https://www.sonypictures.com/movies/littlewomen1994'}],caution:'1994 版，不能与 Sony 的 2019 同名版混用'},
    {wid:'src-wd-q112054756',anchor:'https://en.wikipedia.org/wiki/Here_%282024_film%29',officials:[{site:'Sony Pictures《Here》2024 作品页',url:'https://www.sonypictures.com/movies/here'}]},
    {wid:'src-22930a8d1e3486cf',anchor:'https://en.wikipedia.org/wiki/The_Craft:_Legacy',officials:[{site:'Sony Pictures《The Craft: Legacy》2020 作品页',url:'https://www.sonypictures.com/movies/blumhousesthecraftlegacy'}],caution:'2020 续作，不能与 Sony 的 1996《The Craft》原作混用'},
    {wid:'src-2bc59642c996db8a',anchor:'https://en.wikipedia.org/wiki/Sleuth_(2007_film)',officials:[{site:'Sony Pictures《Sleuth》2007 作品页',url:'https://www.sonypictures.com/movies/sleuth'}],caution:'此处为 2007 版，不外推 1972 同名版'},
    {wid:'src-2996bb48595cae9d',anchor:'https://en.wikipedia.org/wiki/D3:_The_Mighty_Ducks',officials:[{site:'Disney+《D3: The Mighty Ducks》1996 作品页',url:'https://www.disneyplus.com/en-hk/browse/entity-7f580318-82ad-46d3-a0a5-c8b9fdece37d'}]},
    {wid:'src-1a7de315063eb956',anchor:'https://en.wikipedia.org/wiki/Tetris_(film)',officials:[{site:'Apple TV《Tetris》2023 作品页',url:'https://tv.apple.com/us/movie/tetris/umc.cmc.4evmgcam356pzgxs2l7a18d7b'}]},
    {wid:'src-wd-q133525486',anchor:'https://en.wikipedia.org/wiki/Amrum_%28film%29',officials:[{site:'Festival de Cannes《Amrum》2025 作品页',url:'https://www.festival-cannes.com/en/f/amrum/'}]},
    {wid:'src-wd-q123939069',anchor:'https://en.wikipedia.org/wiki/Menus-Plaisirs_%E2%80%93_Les_Troisgros',officials:[{site:'La Biennale di Venezia《Menus plaisirs》2023 作品页',url:'https://www.labiennale.org/en/cinema/2023/out-competition/menus-plaisirs-les-troisgros'}]},
    {wid:'src-wd-q97959606',anchor:'https://en.wikipedia.org/wiki/Notturno_%28film%29',officials:[{site:'La Biennale di Venezia《Notturno》2020 作品页',url:'https://www.labiennale.org/en/cinema/2020/venezia-77-competition/notturno'}]},
    {wid:'src-wd-q124117129',anchor:'https://en.wikipedia.org/wiki/Unstoppable_%282024_film%29',officials:[{site:'Prime Video《Unstoppable》2024 作品页',url:'https://www.primevideo.com/detail/0PAQYJSN75G44HJAPGA07NDG4R'}],caution:'Anthony Robles 传记电影，不能与 Netflix 墨西哥同名剧集混用'}
  ];
  const byWid=Object.fromEntries(rows.map(row=>[row.wid,row]));
  const scope='一手原页仅核作品身份及所列版本；不证明本站旧 JPEG 是原片单帧、首发图或已有使用权';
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
  window.JINTAI_FILM_WEAK10_V692=Object.freeze(rows);
})();
