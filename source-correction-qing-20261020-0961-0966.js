/* Reviewed source corrections 0961–0966; 0962 authentic photo remains held. */
(()=>{
  const changes={
  "HF-20261020-0961": {
    "note": "史料校正：《清史稿》卷460记左宝贵先获黄马褂、双眼花翎，甲午平壤战时扼守玄武门、登城指挥，遭日军炮击身亡；并未记其殉国当天穿赐服、亲自点燃克虏伯炮或拔剑。原提示把先前赏赐与战场一瞬相合，并加入具体旗文、炮型及牡丹台同框，超出本传证据。本图仅为守城指挥的 AI 解释性复原；脸貌、军服、城墙与硝烟为推拟。",
    "src": "《清史稿》卷460：https://zh.wikisource.org/wiki/清史稿/卷460；https://www.dpm.org.cn/historical/talk/203780.html",
    "status": "generate_safe"
  },
  "HF-20261020-0962": {
    "note": "史料校正：《清史稿》卷136及威海市政府资料可证萨镇冰曾统理清末海军、兼海圻舰管带。福州市长乐区政府公开刊有萨镇冰本人历史照片，中国国家博物馆另藏巡洋舰队照片册；原条目‘传世档案照片’应先核实具体照片、原始文件和公开再托管条件。当前暂缓生成或映射 AI 像为‘原图’，不得将虚构人脸冒充历史照片。冻结提示里的舰体颜色、炮型、帽徽、勋章及同场海面细节均待实证。",
    "src": "《清史稿》卷136、福州旧照与国博舰队照片册：https://zh.wikisource.org/wiki/清史稿/卷136；https://www.fzcl.gov.cn/xjwz/ztzl/clly/jdjs/202403/t20240325_4797538.htm；https://www.chnmuseum.cn/zp/zpml/gmww/202112/t20211209_252831.shtml；https://www.weihai.gov.cn/art/2021/1/22/art_58901_3536310.html",
    "status": "hold_for_original_source"
  },
  "HF-20261020-0963": {
    "note": "史料校正：《清史稿》卷480记颜元在肥乡漳南书院授教，院有文事、武备、经史、艺能等科，亦记后遭漳水涨溢。原提示把文事斋、武备斋、六艺道具、佩剑、硬弓和几部著作并置一堂，具体物品与布局无本传依据。本图只表现书院实践教学的代表性情景，课堂、教具、服饰和脸貌为 AI 推拟。",
    "src": "《清史稿》卷480：https://zh.wikisource.org/wiki/清史稿/卷480",
    "status": "generate_safe"
  },
  "HF-20261020-0964": {
    "note": "史料校正：冻结所引《清史稿》卷480并无顾祖禹本传；卷481胡渭传仅提到他参与《一统志》分纂。顾氏《读史方舆纪要》一百三十卷见魏禧原序，中科院地理所资料记其长期调查与著述。原提示将无锡宛溪书房、昆山徐氏藏书楼、传世手稿和山川总图拼作一处，缺少史证。本图只作顾祖禹在无锡一带研读舆地图书的 AI 解释性复原，人物相貌、书房及纸本图均非原作。",
    "src": "《读史方舆纪要》魏禧序、中科院地理所及《清史稿》卷481：https://zh.wikisource.org/wiki/讀史方輿紀要/寧都魏禧敍；https://www.igsnrr.cas.cn/cbkx/kpyd/dlxj/202009/t20200910_5692684.html；https://zh.wikisource.org/wiki/清史稿/卷481",
    "status": "generate_safe"
  },
  "HF-20261020-0965": {
    "note": "史料校正：胡渭本传见《清史稿》卷481，非冻结所引卷480；卷481记《禹贡锥指》二十卷、图四十七篇及《易图明辨》十卷，康熙四十三年献书后获御书‘耆年笃学’。原提示把后来的御书匾额与此前的著书现场并置，且将原书图版具体画面和‘东樵山房’陈设当作已证实形貌。本图只作研究水道的 AI 场景复原，容貌、书房与纸上河图均非传世原物。",
    "src": "《清史稿》卷481：https://zh.wikisource.org/wiki/清史稿/卷481",
    "status": "generate_safe"
  },
  "HF-20261020-0966": {
    "note": "史料校正：毛奇龄本传见《清史稿》卷481，非卷480；本传记其曾任翰林院检讨、归田后寓杭州著《仲氏易》，另著乐律之书，但不记‘西河书院’讲堂、九孔古笛与麈尾同一现场。原题‘《西河合集》四百九十八卷’也非本传所载总数，需按版本书目另核；北大《儒藏》编纂中心确认其中的文集部分为二百三十四卷。本图仅作归田后杭州私宅讲学的 AI 解释性复原，容貌、学生和陈设为推拟。",
    "src": "《清史稿》卷481与北大《儒藏》：https://zh.wikisource.org/wiki/清史稿/卷481；https://ruzang.pku.edu.cn/info/1053/2163.htm",
    "status": "generate_safe"
  }
};
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0961to0966CorrectionApplied';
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
      ?'传世原照待溯源与再托管核验；目前没有可标为原图的文件'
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
