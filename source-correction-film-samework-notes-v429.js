/* Two Swiss films, four catalog IDs: 94 unsourced cinematography exercises. Raw d4 and linked visuals retained. */
(()=>{
  const config=new Map([["src-d203b17df42be52b",{"title":"Lux Carne","peer":"src-5d31fe2ce3e95a93","url":"https://www.swissfilms.ch/en/movie/lux-carne/0646C0381E61491C89BC4F8EBAA71C69","director":"Gabriel Grosclaude","dp":"Rafael Graf","unsourced":2,"genre":"剧情短片","genreEn":"fiction short"}],["src-5d31fe2ce3e95a93",{"title":"Lux Carne","peer":"src-d203b17df42be52b","url":"https://www.swissfilms.ch/en/movie/lux-carne/0646C0381E61491C89BC4F8EBAA71C69","director":"Gabriel Grosclaude","dp":"Rafael Graf","unsourced":33,"genre":"剧情短片","genreEn":"fiction short"}],["src-c492ad8149f82d0c",{"title":"Wir Erben","peer":"src-74cecfe23298708b","url":"https://www.swissfilms.ch/en/movie/wir-erben/E22DD6355FCD47978582E8AA6596E068","director":"Simon Baumann","dp":"Simon Baumann、Andreas Pfiffner","unsourced":4,"genre":"纪录片","genreEn":"documentary"}],["src-74cecfe23298708b",{"title":"Wir Erben","peer":"src-c492ad8149f82d0c","url":"https://www.swissfilms.ch/en/movie/wir-erben/E22DD6355FCD47978582E8AA6596E068","director":"Simon Baumann","dp":"Simon Baumann、Andreas Pfiffner","unsourced":55,"genre":"纪录片","genreEn":"documentary"}]]);
  const topics=new Map([["YS-20261029-CAT5-src-d203b17df42be52b-04",["src-d203b17df42be52b","光学浅景深特写·眼神光与微表情捕捉"]],["YS-20261029-CAT5-src-d203b17df42be52b-05",["src-d203b17df42be52b","黄昏魔幻时刻·低角度逆光轮廓与天际剪影"]],["YS-20261029-AW5-src-5d31fe2ce3e95a93-04",["src-5d31fe2ce3e95a93","光学浅景深特写·眼神光与微表情捕捉"]],["YS-20261029-AW5-src-5d31fe2ce3e95a93-05",["src-5d31fe2ce3e95a93","黄昏魔幻时刻·低角度逆光轮廓与天际剪影"]],["YS-20261029-AW10-src-5d31fe2ce3e95a93-06",["src-5d31fe2ce3e95a93","实景光源夜戏·钨丝台灯与烛火暗部宽容度"]],["YS-20261029-AW10-src-5d31fe2ce3e95a93-07",["src-5d31fe2ce3e95a93","运动长镜头跟拍·走廊与街巷空间穿行"]],["YS-20261029-AW10-src-5d31fe2ce3e95a93-08",["src-5d31fe2ce3e95a93","百叶窗与格栅光影·表现主义明暗切割"]],["YS-20261029-AW10-src-5d31fe2ce3e95a93-09",["src-5d31fe2ce3e95a93","过肩正反打张力·轴线压迫与视线交锋"]],["YS-20261029-AW10-src-5d31fe2ce3e95a93-10",["src-5d31fe2ce3e95a93","雨雾天气质感·体积光束与湿滑地面反光"]],["YS-20261029-AW13-src-5d31fe2ce3e95a93-11",["src-5d31fe2ce3e95a93","镜像与玻璃叠印·双重空间心理外化"]],["YS-20261029-AW13-src-5d31fe2ce3e95a93-12",["src-5d31fe2ce3e95a93","低角度威压仰拍·穹顶天花板与权力构图"]],["YS-20261029-AW13-src-5d31fe2ce3e95a93-13",["src-5d31fe2ce3e95a93","高潮动态捕捉·快门张力与光影爆发"]],["YS-20261029-AW15-src-5d31fe2ce3e95a93-14",["src-5d31fe2ce3e95a93","极微距道具细节·器物肌理与叙事隐喻"]],["YS-20261029-AW15-src-5d31fe2ce3e95a93-15",["src-5d31fe2ce3e95a93","终章余韵定格·负空间留白与光比消隐"]],["YS-20261030-AW18-src-5d31fe2ce3e95a93-16",["src-5d31fe2ce3e95a93","环境光比平衡·室内窗光与日景曝光控制"]],["YS-20261030-AW18-src-5d31fe2ce3e95a93-17",["src-5d31fe2ce3e95a93","斜角动势构图·心理失衡与空间挤压"]],["YS-20261030-AW18-src-5d31fe2ce3e95a93-18",["src-5d31fe2ce3e95a93","高调散射柔光·阴天漫射光肤质还原"]],["YS-20261030-AW20-src-5d31fe2ce3e95a93-19",["src-5d31fe2ce3e95a93","几何建筑对称·库布里克式单点透视"]],["YS-20261030-AW20-src-5d31fe2ce3e95a93-20",["src-5d31fe2ce3e95a93","长焦空间压缩·人群层叠与都市疏离"]],["YS-20261030-AW23-src-5d31fe2ce3e95a93-21",["src-5d31fe2ce3e95a93","顶光戏剧舞台感·聚光圈与暗部吞噬"]],["YS-20261030-AW23-src-5d31fe2ce3e95a93-22",["src-5d31fe2ce3e95a93","黄金分割双人调度·视线错位与情感张力"]],["YS-20261030-AW23-src-5d31fe2ce3e95a93-23",["src-5d31fe2ce3e95a93","晨雾或暮霭丁达尔光束·空气透视层次"]],["YS-20261030-AW24-src-5d31fe2ce3e95a93-24",["src-5d31fe2ce3e95a93","胶片暗部银盐颗粒·低照度轮廓微光"]],["YS-20261030-AW27-src-5d31fe2ce3e95a93-25",["src-5d31fe2ce3e95a93","变形宽银幕椭圆散景·水平拉丝眩光美学"]],["YS-20261030-AW27-src-5d31fe2ce3e95a93-26",["src-5d31fe2ce3e95a93","斯坦尼康呼吸感长镜头·单镜空间穿梭跟拍"]],["YS-20261030-AW27-src-5d31fe2ce3e95a93-27",["src-5d31fe2ce3e95a93","烛火纯实景低照度·超大光圈（T0.7-T1.3）暗部层次"]],["YS-20261031-AW30-src-5d31fe2ce3e95a93-28",["src-5d31fe2ce3e95a93","镜面与水面双重空间反射·虚实心理对位"]],["YS-20261031-AW30-src-5d31fe2ce3e95a93-29",["src-5d31fe2ce3e95a93","过肩轴线压迫反打·前景虚化心理博弈"]],["YS-20261031-AW30-src-5d31fe2ce3e95a93-30",["src-5d31fe2ce3e95a93","胶片漂白跳过（Bleach Bypass）·冷峻高反差银盐金属感"]],["YS-20261101-AW33-src-5d31fe2ce3e95a93-31",["src-5d31fe2ce3e95a93","IMAX 65mm 15齿孔巨幕原生画幅·极高解析度天地纵深"]],["YS-20261101-AW33-src-5d31fe2ce3e95a93-32",["src-5d31fe2ce3e95a93","双焦面分水镜（Split-Diopter）·极近特写与远景同框锐利对位"]],["YS-20261101-AW33-src-5d31fe2ce3e95a93-33",["src-5d31fe2ce3e95a93","日拍夜（Day-for-Night）蓝调欠曝滤光·月色清冷银盐影调"]],["YS-20261102-AW36-src-5d31fe2ce3e95a93-34",["src-5d31fe2ce3e95a93","高速升格凝时摄影（High-Speed Phantom）·流体微粒与光影爆发"]],["YS-20261102-AW36-src-5d31fe2ce3e95a93-35",["src-5d31fe2ce3e95a93","超长焦热浪空气透视（300mm-600mm）·多层空间叠压孤立构图"]],["YS-20261102-AW36-src-5d31fe2ce3e95a93-36",["src-5d31fe2ce3e95a93","特种红外与交叉冲洗感光乳剂（Infrared / Cross-Process）·超现实色阶分离"]],["YS-20261029-CAT5-src-c492ad8149f82d0c-02",["src-c492ad8149f82d0c","主光方向塑形·伦勃朗侧主光人物肖像"]],["YS-20261029-CAT5-src-c492ad8149f82d0c-03",["src-c492ad8149f82d0c","纵深场面调度·前景遮挡与三层空间透视"]],["YS-20261029-CAT5-src-c492ad8149f82d0c-04",["src-c492ad8149f82d0c","光学浅景深特写·眼神光与微表情捕捉"]],["YS-20261029-CAT5-src-c492ad8149f82d0c-05",["src-c492ad8149f82d0c","黄昏魔幻时刻·低角度逆光轮廓与天际剪影"]],["YS-20261028-GP2000-src-74cecfe23298708b-02",["src-74cecfe23298708b","主光方向塑形·伦勃朗侧主光人物肖像"]],["YS-20261028-GP2000-src-74cecfe23298708b-03",["src-74cecfe23298708b","纵深场面调度·前景遮挡与三层空间透视"]],["YS-20261028-GP2000-src-74cecfe23298708b-04",["src-74cecfe23298708b","光学浅景深特写·眼神光与微表情捕捉"]],["YS-20261028-GP2000-src-74cecfe23298708b-05",["src-74cecfe23298708b","黄昏魔幻时刻·低角度逆光轮廓与天际剪影"]],["YS-20261029-GP12-src-74cecfe23298708b-06",["src-74cecfe23298708b","实景光源夜戏·钨丝台灯与烛火暗部宽容度"]],["YS-20261029-GP12-src-74cecfe23298708b-07",["src-74cecfe23298708b","运动长镜头跟拍·走廊与街巷空间穿行"]],["YS-20261029-GP12-src-74cecfe23298708b-08",["src-74cecfe23298708b","百叶窗与格栅光影·表现主义明暗切割"]],["YS-20261029-GP12-src-74cecfe23298708b-09",["src-74cecfe23298708b","过肩正反打张力·轴线压迫与视线交锋"]],["YS-20261029-GP12-src-74cecfe23298708b-10",["src-74cecfe23298708b","雨雾天气质感·体积光束与湿滑地面反光"]],["YS-20261029-GP12-src-74cecfe23298708b-11",["src-74cecfe23298708b","镜像与玻璃叠印·双重空间心理外化"]],["YS-20261029-GP12-src-74cecfe23298708b-12",["src-74cecfe23298708b","低角度威压仰拍·穹顶天花板与权力构图"]],["YS-20261029-GP18-src-74cecfe23298708b-13",["src-74cecfe23298708b","高潮动态捕捉·快门张力与光影爆发"]],["YS-20261029-GP18-src-74cecfe23298708b-14",["src-74cecfe23298708b","极微距道具细节·器物肌理与叙事隐喻"]],["YS-20261029-GP18-src-74cecfe23298708b-15",["src-74cecfe23298708b","终章余韵定格·负空间留白与光比消隐"]],["YS-20261029-GP18-src-74cecfe23298708b-16",["src-74cecfe23298708b","环境光比平衡·室内窗光与日景曝光控制"]],["YS-20261029-GP18-src-74cecfe23298708b-17",["src-74cecfe23298708b","斜角动势构图·心理失衡与空间挤压"]],["YS-20261029-GP18-src-74cecfe23298708b-18",["src-74cecfe23298708b","高调散射柔光·阴天漫射光肤质还原"]],["YS-20261029-GP20-src-74cecfe23298708b-19",["src-74cecfe23298708b","几何建筑对称·库布里克式单点透视"]],["YS-20261029-GP20-src-74cecfe23298708b-20",["src-74cecfe23298708b","长焦空间压缩·人群层叠与都市疏离"]],["YS-20261030-GP25-src-74cecfe23298708b-21",["src-74cecfe23298708b","顶光戏剧舞台感·聚光圈与暗部吞噬"]],["YS-20261030-GP25-src-74cecfe23298708b-22",["src-74cecfe23298708b","黄金分割双人调度·视线错位与情感张力"]],["YS-20261030-GP25-src-74cecfe23298708b-23",["src-74cecfe23298708b","晨雾或暮霭丁达尔光束·空气透视层次"]],["YS-20261030-GP25-src-74cecfe23298708b-24",["src-74cecfe23298708b","胶片暗部银盐颗粒·低照度轮廓微光"]],["YS-20261030-GP25-src-74cecfe23298708b-25",["src-74cecfe23298708b","变形宽银幕椭圆散景·水平拉丝眩光美学"]],["YS-20261030-GP28-src-74cecfe23298708b-26",["src-74cecfe23298708b","斯坦尼康呼吸感长镜头·单镜空间穿梭跟拍"]],["YS-20261030-GP28-src-74cecfe23298708b-27",["src-74cecfe23298708b","烛火纯实景低照度·超大光圈（T0.7-T1.3）暗部层次"]],["YS-20261030-GP28-src-74cecfe23298708b-28",["src-74cecfe23298708b","镜面与水面双重空间反射·虚实心理对位"]],["YS-20261030-GP30-src-74cecfe23298708b-29",["src-74cecfe23298708b","过肩轴线压迫反打·前景虚化心理博弈"]],["YS-20261030-GP30-src-74cecfe23298708b-30",["src-74cecfe23298708b","胶片漂白跳过（Bleach Bypass）·冷峻高反差银盐金属感"]],["YS-20261030-GP34-src-74cecfe23298708b-31",["src-74cecfe23298708b","IMAX 65mm 15齿孔巨幕原生画幅·极高解析度天地纵深"]],["YS-20261030-GP34-src-74cecfe23298708b-32",["src-74cecfe23298708b","双焦面分水镜（Split-Diopter）·极近特写与远景同框锐利对位"]],["YS-20261030-GP34-src-74cecfe23298708b-33",["src-74cecfe23298708b","日拍夜（Day-for-Night）蓝调欠曝滤光·月色清冷银盐影调"]],["YS-20261030-GP34-src-74cecfe23298708b-34",["src-74cecfe23298708b","高速升格凝时摄影（High-Speed Phantom）·流体微粒与光影爆发"]],["YS-20261030-GP36-src-74cecfe23298708b-35",["src-74cecfe23298708b","超长焦热浪空气透视（300mm-600mm）·多层空间叠压孤立构图"]],["YS-20261030-GP36-src-74cecfe23298708b-36",["src-74cecfe23298708b","特种红外与交叉冲洗感光乳剂（Infrared / Cross-Process）·超现实色阶分离"]],["YS-20261030-GP40-src-74cecfe23298708b-37",["src-74cecfe23298708b","移轴斜交焦面（Tilt-Shift Scheimpflug）·选择性微缩清晰带心理孤立"]],["YS-20261030-GP40-src-74cecfe23298708b-38",["src-74cecfe23298708b","复古无镀膜镜头与黑柔滤镜（Uncoated Vintage & Black Pro-Mist）·高光胶片晕轮"]],["YS-20261030-GP40-src-74cecfe23298708b-39",["src-74cecfe23298708b","静水倒影颠倒对称（Inverted Mirror-Water Tableau）·虚实颠倒诗学空间"]],["YS-20261030-GP40-src-74cecfe23298708b-40",["src-74cecfe23298708b","90度垂直天顶上帝视角（Overhead God's-Eye Plumb Shot）·几何宿命秩序构图"]],["YS-20261031-GP44-src-74cecfe23298708b-41",["src-74cecfe23298708b","探针微距潜望镜头（Periscope Probe Macro）·贴地穿行微观巨物透视"]],["YS-20261031-GP44-src-74cecfe23298708b-42",["src-74cecfe23298708b","360度环形轨道围绕旋转（360° Circular Dolly Orbit）·眩晕情绪风暴中心"]],["YS-20261031-GP44-src-74cecfe23298708b-43",["src-74cecfe23298708b","钨丝暖光与窗外冷蓝日光双色温对冲（Mixed 3200K/5600K）·心理撕裂空间"]],["YS-20261031-GP44-src-74cecfe23298708b-44",["src-74cecfe23298708b","车窗雨滴失焦折射与街灯霓虹散景（Rain-Beaded Glass Bokeh）·都市夜行疏离"]],["YS-20261101-GP48-src-74cecfe23298708b-45",["src-74cecfe23298708b","镜后丝绸薄纱柔焦漫射（Rear-Element Silk Net Diffusion）·古典银盐柔润高光"]],["YS-20261101-GP48-src-74cecfe23298708b-46",["src-74cecfe23298708b","多机位长焦交叉纪实抓拍（Multi-Cam Telephoto Cross-Coverage）·临场呼吸真实"]],["YS-20261101-GP48-src-74cecfe23298708b-47",["src-74cecfe23298708b","暗室门框逆光穿堂剪影（Threshold Doorway Silhouette）·史诗宿命出入画"]],["YS-20261101-GP48-src-74cecfe23298708b-48",["src-74cecfe23298708b","天际线极简留白微缩孤影（Extreme Negative-Space Horizon）·天地苍茫哲思终章"]],["YS-20261102-GP52-src-74cecfe23298708b-49",["src-74cecfe23298708b","变形宽银幕近摄呼吸与边缘桶形张力（Anamorphic Close-Focus Tension）·压迫性心理肖像"]],["YS-20261102-GP52-src-74cecfe23298708b-50",["src-74cecfe23298708b","胶片强拉迫冲两档（Push-Processed +2 Stops Silver Grain）·极限暗夜颗粒呼吸"]],["YS-20261102-GP52-src-74cecfe23298708b-51",["src-74cecfe23298708b","摇臂俯冲接车载滑轨一镜到底（Crane-to-Tracking Seamless Handoff）·宏观转微观史诗调度"]],["YS-20261102-GP52-src-74cecfe23298708b-52",["src-74cecfe23298708b","单点顶置束光筒舞台孤岛光（Single Overhead Snoot Pool）·戏剧宿命明暗雕刻"]],["YS-20261103R2-GP54-src-74cecfe23298708b-053",["src-74cecfe23298708b","16毫米反转片高饱和颗粒与手持贴身呼吸（16mm Ektachrome Reversal Grain）·粗粝体温纪实"]],["YS-20261103R2-GP54-src-74cecfe23298708b-054",["src-74cecfe23298708b","水下折射焦散光斑与失重悬浮凝视（Submerged Caustics & Weightless Gaze）·梦境潜意识"]],["YS-20261103R3-GP56-src-74cecfe23298708b-055",["src-74cecfe23298708b","双焦点分距镜前景极微距与远景同焦（Split-Field Diopter Psychological Duel）·双层空间心理博弈"]],["YS-20261103R3-GP56-src-74cecfe23298708b-056",["src-74cecfe23298708b","红外高反差滤镜暗空雕塑云团（Infrared Red-Filter Dark-Sky Monumentalism）·菲格罗亚古典大地诗学"]]]);
  const verification='创作练习｜无单帧来源｜片中镜头待核';
  function correct(record){
    const target=record&&topics.get(record.id);
    if(!target||record.verification===verification)return record;
    const [wid,topic]=target, film=config.get(wid);
    if(!film||record.source_url||record.frame_id)return record;
    const sourceWid=record.source_work_id||record.work_id;
    if(sourceWid&&sourceWid!==wid)return record;
    if(record.source_page&&record.source_page!==film.url)return record;
    const tags=record.tags||{size:record.size,angle:record.angle,lens_type:record.lens_type,
      dof:record.dof,move:record.move,light:record.light,comp:record.comp,time:record.time};
    const brief=[tags.size,tags.angle,tags.lens_type,tags.dof,
      ...(Array.isArray(tags.move)?tags.move:[]),...(Array.isArray(tags.light)?tags.light:[]),
      ...(Array.isArray(tags.comp)?tags.comp:[])].filter(Boolean).join('、');
    record.scene='摄影技法创作练习·'+topic+'（《'+film.title+'》主题关联；非原片已验镜头）';
    record.place='原创'+film.genre+'题材场景（非《'+film.title+'》原片）';
    record.when=(tags.time||'时间自定')+'（创作练习）';
    record.analysis='【创作练习，非影片逐镜分析】以“'+topic+'”练习画面设计。'+
      (brief?'可尝试：'+brief+'。':'镜位、光线及构图由创作者自行设计。')+
      '这些视觉选择未经《'+film.title+'》逐帧核对，不代表该片使用的器材或拍法。';
    record.prompt='原创'+film.genre+'题材视觉练习：'+topic+'。'+
      (brief?'可采用'+brief+'；':'自行设计镜位、用光与构图；')+
      '构思独立画面。本条为创作设想，非《'+film.title+'》（2024）的原片截图或实际镜头。';
    record.keywords_en='original cinematography exercise; independent '+film.genreEn+
      ' scene concept; no authenticated frame from '+film.title+' (2024)';
    record.source_page='';
    record.source_note='本条无单帧图像或时间码来源，仅为创作练习。Swiss Films 官方片页列《'+film.title+
      '》（2024）导演 '+film.director+'、摄影 '+film.dp+'：'+film.url+
      '。该片级资料不认证本条为原片镜头，不证明具体器材、拍法、图片首发或使用权；旧归因已撤。';
    if(Object.prototype.hasOwnProperty.call(record,'sc')){
      record.sc=record.scene;record.pl=record.place;record.wh=record.when;
      record.note=record.analysis;record.pr=record.prompt;record.en=record.keywords_en;
      record.search_text=[record.sc,record.note,record.pr,record.en,record.source_note].filter(Boolean).join(' ');
    }
    record.verification=verification;
    return record;
  }
  function correctWork(work){
    const wid=work&&(work.wid||work.id),film=config.get(wid);
    if(!film||!work)return work;
    if((work.t||work.title)&&((work.t||work.title)!==film.title))return work;
    if(work.y&&Number(work.y)!==2024)return work;
    if(!work.dir)work.dir=film.director;
    if(!work.dp)work.dp=film.dp;
    const note='同片目录别名：'+film.peer+'；本 ID 的 '+film.unsourced+
      ' 条无单帧来源笔记按创作练习显示。Swiss Films 仅核作品及主创，不认证单张图片或实际镜头。';
    if(!String(work.look||'').includes('同片目录别名：'))
      work.look=(work.look?work.look+' ':'')+note;
    return work;
  }
  const previousQuarantine=window.isJintaiFilmPromptQuarantined;
  window.isJintaiFilmPromptQuarantined=record=>{
    const blocked=!!(previousQuarantine&&previousQuarantine(record));
    if(!blocked)correct(record);
    return blocked;
  };
  const previousFilter=window.filterJintaiFilmPrompts;
  window.filterJintaiFilmPrompts=(workId,records)=>{
    const prior=previousFilter?previousFilter(workId,records):records;
    if(config.has(workId)&&Array.isArray(prior))prior.forEach(correct);
    return prior;
  };
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=work=>{
    if(previousWork)previousWork(work);
    return correctWork(work);
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=work=>{
    if(previousCatalogue)previousCatalogue(work);
    return correctWork(work);
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=record=>{
    if(previousIndex)previousIndex(record);
    if(record?.id?.startsWith('film:')&&config.has(record.id.slice(5))){
      const film=config.get(record.id.slice(5));
      if(record.film)correctWork(record.film);
      if(!String(record.brief||'').includes('同片目录别名：'))
        record.brief=(record.brief?record.brief+' ':'')+
          '同片目录别名：'+film.peer+'；'+film.unsourced+' 条无单帧来源笔记为创作练习。';
    }
    return record;
  };
  window.JINTAI_SAMEWORK_NOTES_V429=Object.freeze({workIds:[...config.keys()],count:topics.size,verification});
})();
