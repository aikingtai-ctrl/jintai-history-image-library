/* Reviewed Qing historical corrections 0973–0978; frozen source text is preserved. */
(()=>{
  const changes={
  "HF-20261020-0973": {
    "note": "史料校正：《清史稿》卷481记孔广森任翰林检讨、治公羊学、著《春秋公羊通义》与《诗声类》，乾隆五十一年卒，年三十五。冻结提示所称孔府特定书房、汉代鲁壁古简、玉佩及可确证的清俊面貌均无本传图像依据。本图仅作青年学者研经的 AI 解释性复原；人物容貌、室内陈设与稿页非传世原貌。",
    "src": "史料：https://zh.wikisource.org/zh-hans/清史稿/卷481",
    "status": "generate_safe"
  },
  "HF-20261020-0974": {
    "note": "史料校正：《清史稿》卷482张惠言传附段记郝懿行居处简朴，长期著述《尔雅义疏》；其自述在田居遇不识草木虫鱼会询名、察形、考古书。冻结提示把特定晒书堂、草木标本、《尔雅义疏》定稿与《山海经笺疏》置于同一现场，并断定白砗磲冠服和面貌，本传均未给图像依据。本图只作其观察植物与校书的 AI 解释性复原，标本和稿纸非真实馆藏原件。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷482",
    "status": "generate_safe"
  },
  "HF-20261020-0975": {
    "note": "史料校正：《清史稿》卷482记刘逢禄散馆后任礼部主事，在礼部十二年，著《公羊春秋何氏释例》；本传列其弟子为潘准、庄绶树、赵振祈。冻结题名的‘礼部郎中’及龚自珍、魏源同场受教、礼部公署与讲席混合场景和白鹇补服，均不能由本传落实。本图仅作其研读《公羊》经义的 AI 解释性复原，面貌、服饰细节及稿页为推拟。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷482",
    "status": "generate_safe"
  },
  "HF-20261020-0976": {
    "note": "史料校正：《清史稿》卷482记陈澧长期任学海堂学长，晚年主讲菊坡精舍，二者不能并作同一讲席。广州报道记《陈东塾先生像》为1930年据家藏画像摹刻，后移广州博物馆碑廊；原像与馆方可用图像及再托管条件仍待核。此条暂不把 AI 生图标为传世原像，‘查看原图’仅可指向经溯源核准的实际图像；冻结提示中的具体容貌、书页及陈设不能径作事实。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷482；https://huacheng.gz-cmc.com/pages/2025/04/18/SF13700919938bab6d96814557ae1225.html",
    "status": "hold_for_original_source"
  },
  "HF-20261020-0977": {
    "note": "史料校正：《清史稿》卷484记朱彝尊任翰林检讨、著《经义考》《日下旧闻》《曝书亭集》。故宫博物院官方藏品号新00065445《朱彝尊暴书亭著书砚》明确记砚背阴刻本人像、1707年自铭；冻结所称单独故宫藏《竹垞小像》尚未核实。此条应优先溯源著书砚背小像的馆方图像和再托管条件，不能把 GPT Image 画像称为传世原像；本传也不证明具体曝书亭写作画面及服饰细节。",
    "src": "史料：https://zh.wikisource.org/zh-hant/清史稿/卷484；https://www.dpm.org.cn/collection/studie/230709.html",
    "status": "hold_for_original_source"
  },
  "HF-20261020-0978": {
    "note": "史料校正：《清史稿》卷484记陈维崧‘清臞多鬚’，世称陈髯，不支持冻结所称魁梧、面紫或长髯至腹。北京大学讲座明确释大汕1678年《迦陵填词图》原作已佚；北京大学图书馆藏1845年石刻拓本，另有缩绘、摹本。此条先核这些传世版本的实际图像与使用条件，不能把拓本或 GPT Image 说成失佚原作；宜兴与如皋场景也不可同画。",
    "src": "史料：https://zh.wikisource.org/zh-hant/清史稿/卷484；https://caae.pku.edu.cn/xwhd/xw/20caae1387222.htm",
    "status": "hold_for_original_source"
  }
};
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0973to0978CorrectionApplied';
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
      ?'传世原像或版本待溯源与再托管核验；目前没有可标为原图的文件'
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
