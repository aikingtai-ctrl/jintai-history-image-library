/* Demain: 33 original cinematography exercises, no authenticated shot source. Raw d4 retained. */
(()=>{
  const wid='src-wd-q21855700';
  const topics=new Map([["YS-20261029-AW5-src-wd-q21855700-04","光学浅景深特写·眼神光与微表情捕捉"],["YS-20261029-AW5-src-wd-q21855700-05","黄昏魔幻时刻·低角度逆光轮廓与天际剪影"],["YS-20261029-AW10-src-wd-q21855700-06","实景光源夜戏·钨丝台灯与烛火暗部宽容度"],["YS-20261029-AW10-src-wd-q21855700-07","运动长镜头跟拍·走廊与街巷空间穿行"],["YS-20261029-AW10-src-wd-q21855700-08","百叶窗与格栅光影·表现主义明暗切割"],["YS-20261029-AW10-src-wd-q21855700-09","过肩正反打张力·轴线压迫与视线交锋"],["YS-20261029-AW10-src-wd-q21855700-10","雨雾天气质感·体积光束与湿滑地面反光"],["YS-20261029-AW13-src-wd-q21855700-11","镜像与玻璃叠印·双重空间心理外化"],["YS-20261029-AW13-src-wd-q21855700-12","低角度威压仰拍·穹顶天花板与权力构图"],["YS-20261029-AW13-src-wd-q21855700-13","高潮动态捕捉·快门张力与光影爆发"],["YS-20261029-AW15-src-wd-q21855700-14","极微距道具细节·器物肌理与叙事隐喻"],["YS-20261029-AW15-src-wd-q21855700-15","终章余韵定格·负空间留白与光比消隐"],["YS-20261030-AW18-src-wd-q21855700-16","环境光比平衡·室内窗光与日景曝光控制"],["YS-20261030-AW18-src-wd-q21855700-17","斜角动势构图·心理失衡与空间挤压"],["YS-20261030-AW18-src-wd-q21855700-18","高调散射柔光·阴天漫射光肤质还原"],["YS-20261030-AW20-src-wd-q21855700-19","几何建筑对称·库布里克式单点透视"],["YS-20261030-AW20-src-wd-q21855700-20","长焦空间压缩·人群层叠与都市疏离"],["YS-20261030-AW23-src-wd-q21855700-21","顶光戏剧舞台感·聚光圈与暗部吞噬"],["YS-20261030-AW23-src-wd-q21855700-22","黄金分割双人调度·视线错位与情感张力"],["YS-20261030-AW23-src-wd-q21855700-23","晨雾或暮霭丁达尔光束·空气透视层次"],["YS-20261030-AW24-src-wd-q21855700-24","胶片暗部银盐颗粒·低照度轮廓微光"],["YS-20261030-AW27-src-wd-q21855700-25","变形宽银幕椭圆散景·水平拉丝眩光美学"],["YS-20261030-AW27-src-wd-q21855700-26","斯坦尼康呼吸感长镜头·单镜空间穿梭跟拍"],["YS-20261030-AW27-src-wd-q21855700-27","烛火纯实景低照度·超大光圈（T0.7-T1.3）暗部层次"],["YS-20261031-AW30-src-wd-q21855700-28","镜面与水面双重空间反射·虚实心理对位"],["YS-20261031-AW30-src-wd-q21855700-29","过肩轴线压迫反打·前景虚化心理博弈"],["YS-20261031-AW30-src-wd-q21855700-30","胶片漂白跳过（Bleach Bypass）·冷峻高反差银盐金属感"],["YS-20261101-AW33-src-wd-q21855700-31","IMAX 65mm 15齿孔巨幕原生画幅·极高解析度天地纵深"],["YS-20261101-AW33-src-wd-q21855700-32","双焦面分水镜（Split-Diopter）·极近特写与远景同框锐利对位"],["YS-20261101-AW33-src-wd-q21855700-33","日拍夜（Day-for-Night）蓝调欠曝滤光·月色清冷银盐影调"],["YS-20261102-AW36-src-wd-q21855700-34","高速升格凝时摄影（High-Speed Phantom）·流体微粒与光影爆发"],["YS-20261102-AW36-src-wd-q21855700-35","超长焦热浪空气透视（300mm-600mm）·多层空间叠压孤立构图"],["YS-20261102-AW36-src-wd-q21855700-36","特种红外与交叉冲洗感光乳剂（Infrared / Cross-Process）·超现实色阶分离"]]);
  const verification='创作练习｜无单帧来源｜片中镜头待核';
  const cesar='https://www.academie-cinema.org/films/demain-38524/';
  const unifrance='https://www.unifrance.org/film/39638/demain';
  const arri='https://www.arri.com/en/company/press/press-releases-2019/new-alexa-mini-lf-expands-arri-s-large-format-camera-system';
  function addFilmFallback(sources){
    if(Array.isArray(sources)&&!sources.some(s=>s?.url===cesar))
      sources.push({site:'法国凯撒官方单片页（片级身份与摄影署名；非单镜图证）',url:cesar,identity:true});
  }
  function switchBrokenOfficialPage(work){
    if(work?.official_page===unifrance){
      work.official_page_original=unifrance;
      work.official_page=cesar;
    }
  }
  function correct(record){
    if(!record||!topics.has(record.id)||record.verification===verification)return record;
    if(record.source_url||record.frame_id)return record; // A future genuine frame source takes precedence.
    if(record.source_page&&record.source_page!=='https://www.wikidata.org/wiki/Q21855700')return record;
    const topic=topics.get(record.id), tags=record.tags||{};
    const brief=[tags.size,tags.angle,tags.lens_type,tags.dof,
      ...(Array.isArray(tags.move)?tags.move:[]),...(Array.isArray(tags.light)?tags.light:[]),
      ...(Array.isArray(tags.comp)?tags.comp:[])].filter(Boolean).join('、');
    record.scene='摄影技法创作练习·'+topic+'（《明天》主题关联；非原片已验镜头）';
    record.place='原创纪录片题材场景（非《明天》原片）';
    record.when=(tags.time||'时间自定')+'（创作练习）';
    record.analysis='【创作练习，非影片逐镜分析】以“'+topic+'”练习画面设计。'+
      (brief?'可尝试：'+brief+'。':'镜位、光线及构图由创作者自行设计。')+
      '这些视觉选择没有与《明天》原片逐帧核对，也不代表片中器材或拍法。';
    record.prompt='原创纪录片题材视觉练习：'+topic+'。'+
      (brief?'可采用'+brief+'；':'自行设计镜位、用光与构图；')+
      '构思独立画面，保留真实人物与环境的纪录感。本条为创作设想，非《明天》（2015）的原片截图或实际镜头。';
    record.keywords_en='original documentary-style cinematography exercise; '+
      'independent scene concept; no authenticated frame from Demain (2015)';
    record.source_page='';
    record.source_note='本条无单帧图像或时间码来源，仅为创作练习。凯撒官方片页列出2015年影片、两位导演与摄影 Alexandre Léglise：'+cesar+
      '；ARRI 官方公告显示 ALEXA Mini LF 于2019年推出：'+arri+
      '。旧器材与双导演摄影指导归因已撤；片级资料不能认证这条练习为原片镜头。';
    record.verification=verification;
    return record;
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
    if(workId===wid&&Array.isArray(prior))prior.forEach(correct);
    return prior;
  };
  const previousWork=window.applyJintaiFilmWorkCorrection;
  window.applyJintaiFilmWorkCorrection=work=>{
    if(previousWork)previousWork(work);
    if(work?.wid===wid) switchBrokenOfficialPage(work);
    return work;
  };
  const previousCatalogue=window.applyJintaiFilmCatalogueCorrection;
  window.applyJintaiFilmCatalogueCorrection=work=>{
    if(previousCatalogue)previousCatalogue(work);
    if(work?.id===wid){switchBrokenOfficialPage(work);addFilmFallback(work.sources);}
    return work;
  };
  const previousIndex=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=record=>{
    if(previousIndex)previousIndex(record);
    if(record?.id==='film:'+wid&&record.film?.wid===wid){
      switchBrokenOfficialPage(record.film);
      addFilmFallback(record.film.sources);
    }
    return record;
  };
  window.JINTAI_DEMAIN_NOTES_V406=Object.freeze({wid,count:topics.size,verification});
})();
