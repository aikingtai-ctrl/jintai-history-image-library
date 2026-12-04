/* Reviewed Qing 0967–0972 source notes. Preserve frozen originals for audit. */
(()=>{
  const changes={
  "HF-20261020-0967": {
    "note": "史料校正：全祖望本传见《清史稿》卷481，非冻结所引卷480；本传记其归乡后主书院讲席，补辑黄宗羲《宋元学案》，又七校《水经注》。原提示把天一阁与鲒埼亭书斋并作同一现场，并把百卷手稿、体貌细节当作有实物依据。本图仅作全祖望私室治史的 AI 解释性复原；人物容貌、书斋和稿纸均非传世原貌。",
    "src": "史料：https://zh.wikisource.org/zh-hans/清史稿/卷481",
    "status": "generate_safe"
  },
  "HF-20261020-0968": {
    "note": "史料校正：《清史稿》卷485记章学诚官国子监典籍、著《文史通义》《校雠通义》并纂修多种地方志；不证明冻结提示所述武昌与归德书院合一的写作现场、可读手书格言、具体冠服与面容。本图只作清代史家研读写作的 AI 解释性复原，书室、稿页及人物形貌皆为推拟。",
    "src": "史料：https://zh.wikisource.org/zh-hans/清史稿/卷485；https://zh.wikisource.org/zh-hans/文史通義",
    "status": "generate_safe"
  },
  "HF-20261020-0969": {
    "note": "史料校正：崔述本传见《清史稿》卷482雷学淇附段，不是冻结所引卷481；本传记其曾任福建罗源知县，归后倾力著《考信录》并考辨古史。原提示中的东壁书屋陈设、青铜铭文拓本、七十岁面貌及三十六卷手稿同场均无可核图像依据。本图仅作崔述归乡后治学的 AI 解释性复原，书册与人物形貌非传世原物。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷482；https://zh.wikisource.org/zh-hans/考信錄",
    "status": "generate_safe"
  },
  "HF-20261020-0970": {
    "note": "史料校正：《清史稿》卷481记邵晋涵受征入四库馆编纂，辑《永乐大典》所存薛居正《五代史》，后擢侍讲学士；本传称字二云、左目眚，《邵二云先生年谱》又记字与桐。冻结题名‘四库馆总纂官’与当时职务不合，敬一亭特定书室、云雁补服及成稿实物亦无本传依据。本图仅作其四库馆辑佚工作的 AI 场景复原，人物容貌与稿页非传世原貌。",
    "src": "史料：https://zh.wikisource.org/zh-hans/清史稿/卷481；https://upload.wikimedia.org/wikipedia/commons/4/4b/Tianyige-330000-1705-0001678_邵二雲先生年譜_現代黃雲眉編_民國鉛印本.pdf",
    "status": "generate_safe"
  },
  "HF-20261020-0971": {
    "note": "史料校正：《清史稿》卷481记汪中年少时助书贾售书，因而遍读经史百家，后来研经并成《述学》内外篇六卷；本传不记冻结所称‘文渊阁检校学者’，也不支持把杭州文澜阁、扬州书斋与手持名篇合成同一场面。本图仅作扬州书肆读书的 AI 解释性复原，容貌、书册和店铺布局均为推拟。",
    "src": "史料：https://zh.wikisource.org/zh-hans/清史稿/卷481",
    "status": "generate_safe"
  },
  "HF-20261020-0972": {
    "note": "史料校正：凌廷堪本传见《清史稿》卷481，非冻结所引卷482；本传记其任宁国府学教授，著《礼经释例》十三卷并另撰《燕乐考原》六卷。冻结提示把礼学讲授、古琵琶、青铜礼器和八例挂图并为确切现场，又断言金顶冠帽及鸂鶒补服，均无本传图像依据。本图只作府学讲授礼学的 AI 解释性复原，人物容貌、书页与厅堂陈设为推拟。",
    "src": "史料：https://zh.wikisource.org/zh-hans/清史稿/卷481",
    "status": "generate_safe"
  }
};
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0967to0972CorrectionApplied';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record)return record;
    const change=changes[record.id];
    if(!change)return record;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenBrief'))record._frozenBrief=record.brief;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenAnchor'))record._frozenAnchor=record.anchor;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenSrc'))record._frozenSrc=record.src;
    record.anchor=change.note;
    record.brief=change.note;
    record.src=change.src;
    record.review_status=change.status==='hold_for_original_source'
      ?'传世原像待溯源与再托管核验；目前没有可标为原图的文件'
      :'已附史料校正；本图为AI解释性复原，冻结原词作为历史版本留存';
    record._sourceWarning=change.note;
    for(const view of record.variants||[]){
      if(typeof view.prompt!=='string')continue;
      if(view[flag])continue;
      const markerAt=view.prompt.indexOf(marker);
      if(markerAt>=0){
        if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt.slice(markerAt+marker.length);
        view[flag]=true;
        continue;
      }
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt;
      view.prompt=change.note+'\n\n'+marker+view._frozenPrompt;
      view[flag]=true;
    }
    return record;
  };
})();
