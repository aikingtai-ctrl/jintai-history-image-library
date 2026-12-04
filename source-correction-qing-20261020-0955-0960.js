/* Source corrections 0955–0960; authentic portrait sources are held. */
(()=>{
  const changes={
  "HF-20261020-0955": {
    "note": "史料校正：《清史稿》卷327记明瑞乾隆二十四年平霍集占有功、二十七年任伊犁将军、三十年参与乌什之役；一等诚嘉毅勇公、黄带、宝石顶、四团龙补服是三十二年征缅战功后的赏赐。原提示把西域骑兵雪山冲锋与后期赐服合成一场，缺少本传依据。中国国家博物馆官方展览明列馆藏《明瑞像》，原记录‘柏林藏明瑞像’待修正；此条优先核验馆藏原像及使用条件，任何 GPT 图仅可标注为独立影视示意，不得冒充原作。",
    "src": "《清史稿》卷327与中国国家博物馆《明瑞像》：https://zh.wikisource.org/wiki/清史稿/卷327；https://www.chnmuseum.cn/portals/0/web/zt/202204rydq/；https://www.chnmuseum.cn/shxg/bqsm/201901/t20190102_37015.shtml"
  },
  "HF-20261020-0956": {
    "note": "史料校正：《清史稿》卷313记阿里衮为尹德第四子、讷亲之弟；乾隆二十三年选马三千、驼七百援兆惠，次年在呼尔璊夜分两翼破阵，双眼孔雀翎为胜后赏赐。原提示的阿兰泰之孙、十力重弓、‘三千铁骑与百峰驼载火炮’及金秋胡杨林无本传依据。柏林国家博物馆官方列有金廷标《兵部尚书阿里衮像》手卷残片；本条优先核验馆藏原图与使用条件，任何 GPT 画面只可称解释性战役示意。",
    "src": "《清史稿》卷313与柏林国家博物馆《阿里衮像》残片：https://zh.wikisource.org/wiki/清史稿/卷313；https://www.smb.museum/en/museums-institutions/museum-fuer-asiatische-kunst/exhibitions/detail/the-ziguangge-hall-of-purple-splendor/"
  },
  "HF-20261020-0957": {
    "note": "史料校正：德楞泰本传见《清史稿》卷344，非原引卷345；嘉庆五年与勒保在嘉陵江口夹击，随后潼河两岸肃清。‘继勇’原为巴图鲁号，晋三等公要到嘉庆十四年，原提示把后期爵服、御赐金刀、潼河与嘉陵江抢渡叠作一图，缺少本传依据。本图仅解释性呈现嘉庆五年四川江岸军中指挥；具体甲胄、地形和容貌为推拟。",
    "src": "《清史稿》卷344：https://zh.wikisource.org/wiki/清史稿/卷344"
  },
  "HF-20261020-0958": {
    "note": "史料校正：《清史稿》卷344记额勒登保为满洲正黄旗瓜尔佳氏，嘉庆七年晋一等威勇侯、十年晋三等公，原题‘一等威勇公’混合两次授爵。本传又记他不识汉文，军中章奏文牍由胡时显办理。原提示中的三眼花翎、两朝御赐刀、金印、五省沙盘和终南山高台未获本传支持。本图只呈现川陕山地军中听取侦报的解释性场景，人物容貌、衣甲与帐营为推拟。",
    "src": "《清史稿》卷344：https://zh.wikisource.org/wiki/清史稿/卷344"
  },
  "HF-20261020-0959": {
    "note": "史料校正：《清史稿》卷347记杨遇春道光七年在浑河遇大风霾，坚持乘晦雾渡河进军，随后复喀什噶尔；一等昭勇侯是道光十五年归休时才晋。本传记仁宗称美其长髯，却不支持‘胡须齐腹、数百战毫发未伤’，也未载万里云神驹、虎头金枪或特定昆仑背景。本图仅复原浑河风霾渡河的战役片段，脸貌、甲胄、坐骑和山景为推拟。",
    "src": "《清史稿》卷347：https://zh.wikisource.org/wiki/清史稿/卷347"
  },
  "HF-20261020-0960": {
    "note": "史料校正：《清史稿》卷410记彭玉麟咸丰、同治间领湘军水师，常乘小船督战，自述‘久居战舰，草衣短笠’；光绪七年辞署两江总督，九年擢兵部尚书后亦辞。原提示把湖口石钟山、虎门炮台、后期文职官衔、梅画卷轴合成同一瞬，与本传时地不合。所称故宫及湖南博物馆特定《墨梅图》尚待馆藏号核验。本图仅作早期长江水师现场的影视复原，不是彭氏画像或馆藏画作。",
    "src": "《清史稿》卷410：https://zh.wikisource.org/wiki/清史稿/卷410"
  }
};
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0955to0960CorrectionApplied';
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
    record.review_status='已附史料校正；原冻结提示词作为历史版本留存';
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
