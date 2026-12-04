/* Reviewed Qing historical corrections 0979–0984; frozen source text is preserved. */
(()=>{
  const changes={
  "HF-20261020-0979": {
    "note": "史料校正：《清史稿》卷485记厉鹗字太鸿、钱塘人，客扬州马氏小玲珑山馆，著《宋诗纪事》一百卷。克利夫兰艺术博物馆 CC0 藏品1979.72《九日行庵文讌图》（1743）是真实群像长卷，画中厉鹗由其题记指认；它并非冻结提示中的个人书房与梅林写词场景。馆方 TIFF 已单独核验并保留作史料参考，未作为本条主图。本条采用独立 GPT Image 文人读书场景作 AI 解释性复原；查看原图只应指向该 AI 场景原生 PNG，馆藏原作须从馆方链接查看。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷485；https://www.clevelandart.org/art/1979.72；https://www.clevelandart.org/open-access；https://co-api-internal.clevelandart.org/api/artworks/1979.72；https://openaccess-cdn.clevelandart.org/1979.72/1979.72_full.tif",
    "status": "generate_safe"
  },
  "HF-20261020-0980": {
    "note": "史料校正：《清史稿》卷485记赵翼字耘松、乾隆二十六年探花，曾任贵西兵备道，退居后专著史书，晚年重宴鹿鸣。冻结提示把任官冠服、退居书斋、晚年荣典及题写名句合成一时一景，且面貌、匾额及案上物件没有本传图像依据。本图仅作退居后研史的 AI 解释性复原；容貌、私宅陈设与稿页为推拟，不得称馆藏原像。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷485",
    "status": "generate_safe"
  },
  "HF-20261020-0981": {
    "note": "史料校正：《清史稿》卷485记蒋士铨字心余、铅山人，任翰林编修，著《忠雅堂集》。故宫博物院论文著录华冠1763年《归舟安稳图》手卷，现藏南京博物院，画有蒋氏一家；其馆方数字原件和再托管条件另待溯源。该传世群像不等于冻结提示中混合南昌与绍兴的戏曲创作现场。本条采用独立 GPT Image 私人书斋场景作 AI 解释性复原；容貌、房间和稿页均为推拟，查看原图只应打开此 AI 场景原生 PNG。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷485；https://www.dpm.org.cn/Uploads/File/pdf/ca/90/99/ca9099fe385b802cff6ae371e4b36821.pdf",
    "status": "generate_safe"
  },
  "HF-20261020-0982": {
    "note": "史料校正：《清史稿》卷485记黄景仁字仲则、著《两当轩集》，并记朱筠主安徽时太白楼诗会：他穿白袷即席赋诗，与会者传抄。冻结提示的独自携酒登楼并非本传所载该场景，‘汉镛’作异文须另行核对。本图仅作多人诗会的 AI 解释性复原；人物面貌、建筑细节及纸上文字均为推拟。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷485",
    "status": "generate_safe"
  },
  "HF-20261020-0983": {
    "note": "史料校正：《清史稿》卷485明确张问陶是张鹏翮玄孙，并非冻结提示所写曾孙；本传记其能诗、善书画，后任莱州知府，病辞归苏州，著《船山集》。故宫博物院藏其1800年书法原件，但未证实冻结提示的《八骏图》或所述同一苏州画舫现场。本图仅作乾隆末文人作画的 AI 解释性复原；人物面貌、画作题材与环境为推拟。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷485；https://www.dpm.org.cn/collection/handwriting/229386.html",
    "status": "generate_safe"
  },
  "HF-20261020-0984": {
    "note": "史料校正：《清史稿》卷464记黄遵宪字公度，历任外交与湖南官职，晚年归嘉应；广东文史资料记人境庐于1884年建成。传世历史照片可见学术图版，其底片、权威数字文件与再托管条件另待核。冻结提示合并不同时期官服、晚年著述及可读宣言，不能当作实拍历史瞬间。本条采用独立 GPT Image 晚年书斋场景作 AI 解释性复原，虚构容貌不冒充旧照；查看原图只应打开该 AI 场景原生 PNG。",
    "src": "史料：https://zh.wikisource.org/wiki/清史稿/卷464；https://www.gdwsw.gov.cn/wsbl/content/post_42617.html；https://www.cuhk.edu.hk/rct/pdf/e_outputs/b2930/v29%2630P063.pdf",
    "status": "generate_safe"
  }
};
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0979to0984CorrectionApplied';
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
    record.review_status='已附史料校正；本条为 AI 解释性复原，“查看原图”仅指已接入场景的原生 PNG；馆藏原作另作史料线索';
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
