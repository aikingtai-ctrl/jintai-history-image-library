/* Afang front-hall site: separate the excavated platform from imagined completed halls. */
(()=>{
  const titles=[
    '阿房宫前殿遗址·夯土台基考古事实',
    '阿房宫前殿遗址·未建成（旧“新建落成态”校正）',
    '阿房宫前殿遗址·遗迹与复原界线',
    '阿房宫前殿遗址·夯筑工程示意边界',
    '阿房宫前殿遗址·殿堂内景无遗址直证',
    '阿房宫前殿遗址·春景概念图边界',
    '阿房宫前殿遗址·夏景概念图边界',
    '阿房宫前殿遗址·秋景概念图边界',
    '阿房宫前殿遗址·冬景概念图边界',
    '阿房宫前殿遗址·盛典仪仗无遗址直证',
    '阿房宫前殿遗址·夜景灯火无遗址直证'
  ];
  const prefix='AR-20261020-';
  const first=841;
  const ids=titles.map((_,i)=>prefix+String(first+i).padStart(4,'0'));
  const sourceUrl='https://wwj.xa.gov.cn/xwzx/wbzx/2005535230505029634.html';
  const chronicleUrl='https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7006';
  const sourceShardSha256='a0c6a075c91eff0e323c0dbc353fc440fcbc7d4a38252fb950fcef71307776e3';
  const verified='2002—2004 年考古确认前殿遗址为东西约 1270 米、南北约 426 米的夯土台基；西安市文物局刊载的 2025 年考古消息明确记载阿房宫未建成、未经火烧。《史记·秦始皇本纪》也写“阿房宮未成”。';
  const boundary='台基尺度属于考古证据；旧卡所画已落成殿堂、青砖包砌、朱漆斗拱、殿堂内景、盛典仪仗和灯火夜景，不能标为“遗址直证”。若用于影视概念设计，必须明确标为想象复原，不得当作秦代原貌或遗址照片。';
  const sourceDocuments=[
    {label:'西安市文物局·2025 年阿房宫遗址考古消息',url:sourceUrl,http_status:200,source_full_sha256:'b5c17ba85e95f1f64e51fd4dcc0fbf44ee388d803d63aa3887c54926baabb090',source_scope:'前殿夯土台基尺寸、未建成与未经火烧的考古陈述'},
    {label:'《史记·秦始皇本纪》卷六',url:chronicleUrl,http_status:200,source_full_sha256:'bc008acd854c6c8a1b83c233f4229edc0c7bfd825a1d7dfee704a1a93021ab5c',source_scope:'“阿房宮未成”原文；不证明殿堂外观'}
  ];
  const holds=window.JINTAI_GPT_2000_CORRECTIONS||(window.JINTAI_GPT_2000_CORRECTIONS=Object.create(null));
  for(const id of ids){
    holds[id]={action:'metadata_hold',sourceUrls:[sourceUrl,chronicleUrl],reason:'completed_afang_front_hall_image_not_archaeological_evidence'};
  }
  const previous=window.applyJintaiSourceCorrection;
  window.JINTAI_AFANG_FRONT_HALL_V460_IDS=ids;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record)return record;
    const i=ids.indexOf(record.id);
    if(i<0)return record;
    if(!record._afangFrontHallFrozenV460){
      record._afangFrontHallOriginal={title:record.title,src:record.src,brief:record.brief,level:record.level};
      record._afangFrontHallFrozenV460=true;
    }
    record.title=titles[i];
    record.sub='前殿遗址·台基已证·已建成殿堂图待证';
    record.src='西安市文物局阿房宫遗址考古消息 '+sourceUrl+'；《史记·秦始皇本纪》 '+chronicleUrl;
    record.hold='原始分片与旧图文件保留；旧具象预览暂缓展示；完成殿堂仅可作明确标注的想象复原';
    record.level='B（台基遗址有据；殿堂图无直证）';
    record.brief=verified+' '+boundary;
    record.anchor=record.brief;
    record.text=record.id+' 阿房宫前殿遗址 夯土台基 未建成 史源校勘 '+verified+' '+boundary;
    record.evidence={
      source_kind:'archaeological_report_and_chronicle',
      source_url:sourceUrl,source_urls:[sourceUrl,chronicleUrl],source_documents:sourceDocuments,
      source_shard:'d1/nightly_20261020_009.js',source_shard_sha256:sourceShardSha256,
      old_source_claim:record._afangFrontHallOriginal.src,
      old_level:record._afangFrontHallOriginal.level,
      old_title:record._afangFrontHallOriginal.title,
      verified_claims:verified,old_claim_correction:boundary,
      source_scope:'只核前殿遗址台基尺寸、未建成与未火烧；不推定整座宫苑所有建筑状态，也不核定旧图中的材料、构件、时令或仪仗。',
      old_image_status:'旧图资产未删除或改写；因旧图以已建成殿堂充当遗址直证，现暂缓预览。'
    };
    record.review_status='遗址事实与已建成图像之间的证据边界已核；具体复原形制待核';
    record.qualification='遗址事实可引用；旧殿堂图只可作为明确标注的想象设定';
    record.variants=[{
      label:'前殿遗址·史源对读板',ratio:'3:2',
      prompt:'【图板性质】阿房宫前殿遗址史源对读板，横幅 3:2。仅以文字和简洁平面示意标出已核的夯土台基范围；不得绘成已落成的宫殿、屋顶、斗拱或室内，也不得把概念图当遗址照片。\n【已核事实】'+verified+'\n【证据边界】'+boundary+'\n【原始出处】'+sourceUrl+'；'+chronicleUrl+'。'
    }];
    record.n=1;
    return record;
  };
})();
