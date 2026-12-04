/* Source correction for Qing 0949–0954. Frozen text is retained for traceability. */
(()=>{
  const changes={
  "HF-20261020-0949": {
    "note": "史料校正：《清史稿》卷263记赵申乔任偏沅巡抚时针对湖南私征、加耗建上谕碑亭，并弹劾苛敛官员；左都御史及户部尚书是后来的京官阶段。原提示把湖南巡抚署、北京都察院、户部卷宗和‘永革私派铁碑’并成同一现场，碑文与材质无本传依据。本图仅复原其湖南巡抚时期督察钱粮的代表性情景；容貌、卷宗及厅堂细节为推拟。",
    "src": "《清史稿》卷263：https://zh.wikisource.org/wiki/清史稿/卷263"
  },
  "HF-20261020-0950": {
    "note": "史料校正：《清史稿》卷320记蔡新乾隆四十八年拜文华殿大学士，五十年参加千叟宴，并在国子监讲《易》；致仕时加太子太师，身后赠太傅、谥文端。原题名‘太师、文恭公’及提示中明黄团龙袍、双眼花翎、鸠杖、玉如意均无本传支持；宫苑、国子监与福建书院也不是同一现场。本图仅为乾隆五十年前后国子监讲学的解释性复原，容貌、服饰细节和书册非传世原件。",
    "src": "《清史稿》卷320：https://zh.wikisource.org/wiki/清史稿/卷320"
  },
  "HF-20261020-0951": {
    "note": "史料校正：《清史稿》卷255记赵良栋字擎宇；康熙十九年在白水坝水涨时披甲乘马渡江，随后进复成都，复成都后才擢云贵总督、加兵部尚书。原提示误写‘擎之’及‘白水江’，又把剑阁、成都城关、云贵总督授官叠入渡江一瞬。本图仅复原白水坝渡江这一有本传依据的战役片段；水岸、甲胄、坐骑和容貌为解释性推拟。",
    "src": "《清史稿》卷255：https://zh.wikisource.org/wiki/清史稿/卷255"
  },
  "HF-20261020-0952": {
    "note": "史料校正：《清史稿》卷255记王进宝康熙十八年夜攻武关，随后取鸡头关、汉中，十九年进取保宁；本传官衔为奋威将军、陕西提督并兼平凉诸军事，非‘固原提督’。原提示把数处关隘与战役、双锏大刀和虎符叠作同一现场，器物也无本传支持。本图仅复原夜攻武关前的军中指挥情景；人物容貌、甲胄与关楼形貌为推拟。",
    "src": "《清史稿》卷255：https://zh.wikisource.org/wiki/清史稿/卷255"
  },
  "HF-20261020-0953": {
    "note": "史料校正：《清史稿》卷255明确记孙思克康熙三十五年参加昭莫多之战，率绿旗兵居中与诸军并战；孔雀翎、四团龙补服等为捷后赏赐。原提示把战后御赐服饰及桦皮弓、特定山巅、鸟枪火炮指挥细节并入战斗，后几项缺本传依据；孙思克籍属汉军正白旗。本图复原昭莫多战时绿旗军中阵位，具体脸貌、甲胄、地形为推拟。",
    "src": "《清史稿》卷255：https://zh.wikisource.org/wiki/清史稿/卷255"
  },
  "HF-20261020-0954": {
    "note": "史料校正：周培公名昌、字培公、荆门人，事迹见《清史稿》卷251图海传附段，非冻结所引卷255。本传记其受图海遣使入平凉城谕降王辅臣，后假参议道赍诏再往；事平授山东登莱道、摄布政使，未记盛京提督或登莱总兵。‘独骑’、明黄诏书及所示印玺形制均无本传支持。本图只作平凉招抚使者在营中受命的解释性复原，容貌及文书形制皆为推拟。",
    "src": "《清史稿》卷251：https://zh.wikisource.org/wiki/清史稿/卷251"
  }
};
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0949to0954CorrectionApplied';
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
