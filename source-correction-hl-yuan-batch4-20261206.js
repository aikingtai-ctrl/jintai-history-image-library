/* Display-only provenance corrections for nine frozen HL-YUAN records. */
(()=>{
  const YS74='https://zh.wikisource.org/wiki/元史/卷074';
  const YS78='https://zh.wikisource.org/wiki/元史/卷078';
  const YS85='https://zh.wikisource.org/wiki/元史/卷085';
  const YS88='https://zh.wikisource.org/wiki/元史/卷088';
  const YS99='https://zh.wikisource.org/wiki/元史/卷099';
  const YS203='https://zh.wikisource.org/wiki/元史/卷203';
  const SECRET='https://zh.wikisource.org/wiki/元朝秘史/卷04';
  const WOMEN='https://zh.wikisource.org/wiki/蒙韃備錄';
  const QZ='https://whc.unesco.org/zh/list/1561/';
  const QINGLOU='https://zh.wikisource.org/wiki/青樓集_(夏庭芝)';
  const corrections={
    'HL-YUAN-CO-0029':{
      title:'元代蒙古巫祝行祭礼（衣饰待考）',
      brief:'《元史》载蒙古巫祝在祭礼中以蒙古语致辞。画面取一位无名巫祝在祭牲与马湩旁致辞的一刻，衣饰作克制的艺术复原。',
      src:'《元史》卷七十四“祭祀”：'+YS74,
      warning:'原提示把满缀铜镜、铜铃、彩带的皮袍和手鼓组合写成元代萨满定式；所引《蒙古秘史》不提供这套形制。后世民族志服饰不可直接倒推元代。'
    },
    'HL-YUAN-CO-0044':{
      title:'元代钦察卫士整备（个体艺术复原）',
      brief:'《元史》载至元二十三年立钦察卫，后分左右两卫。画面取一位无名卫士在卫所整备长矛与盾牌的时刻。',
      src:'《元史》卷九十九“宿卫·钦察卫”：'+YS99,
      warning:'原提示把高鼻深目、络腮须、铁札甲和圆盾组合成钦察卫士的统一考证装束；原传只证卫制，不能据此确定全卫面相和兵甲样式。'
    },
    'HL-YUAN-CO-0048':{
      title:'元代怯薛长检点轮值宿卫',
      brief:'《元史》载四怯薛分番宿卫，每三日一更，怯薛长掌环卫。画面取一位无名怯薛长在轮值交接时检点卫士。',
      src:'《元史》卷九十九“四怯薛”：'+YS99+'；《蒙鞑备录》“官制”：'+WOMEN,
      warning:'原提示将金牌、织金袍、铁札甲、带缨皮盔写成怯薛长固定行装；《元史》只证职掌和轮值，《蒙鞑备录》所述金牌属特定等级，不可据官名一律佩戴。'
    },
    'HL-YUAN-CO-0051':{
      title:'蒙古角力者（服装待考）',
      brief:'《元朝秘史》记蒙古角力场景。画面取两位无名角力者抓臂、试探重心的一瞬，作为元代蒙古生活的谨慎艺术复原。',
      src:'《元朝秘史》卷四“别勒古台与不里孛阔”：'+SECRET,
      warning:'原提示引《马可·波罗行纪》及现代摔跤传统，却未给出元代男子钉铜皮坎肩、皮裤的直接图像证据；不可把后世比赛服倒作元代定式。'
    },
    'HL-YUAN-CO-0054':{
      title:'元代色目籍钱粮官员（个体艺术复原）',
      brief:'《元史》记户部掌户口、钱粮、田土，并设回回令史。画面取一位无名官员在署中核对账册，不冒认具体人物或品秩。',
      src:'《元史》卷八十五“户部”：'+YS85+'；卷七十八“百官公服”：'+YS78,
      warning:'“色目”不是单一面相或服装族群；原提示将高鼻深目、白缠头、锦袍和玉带一并当成色目理财官定式，又以《奸臣传》代表整类官员。玉带仅见正从一品公服规定，不可给无名官员直接套用。'
    },
    'HL-YUAN-CO-0055':{
      title:'元代回回砲匠调试抛石机',
      brief:'《元史》记阿老瓦丁、亦思马因造砲，亦思马因于襄阳城东南隅置砲。画面取一位无名工匠在木制砲机旁调试绳索。',
      src:'《元史》卷二百三“阿老瓦丁、亦思马因”：'+YS203,
      warning:'此处“砲”指投石攻城器械，不能画成后世火药身管炮；原传不载工匠统一的高鼻深目、缠头，也不证羊皮技术图样。'
    },
    'HL-YUAN-CO-0056':{
      title:'元代泉州回回商妇（身份艺术设定）',
      brief:'宋元泉州的清净寺、伊斯兰墓葬和码头遗存可证海港贸易与穆斯林社群。画面取一位虚构商妇在港口验看丝织品。',
      src:'联合国教科文组织“泉州：宋元中国的世界海洋商贸中心”：'+QZ,
      warning:'泉州伊斯兰石刻不能证明某位商妇的身份、面相或白头巾、翻领锦袍的固定穿法；原提示所列形象应标为艺术设定，不得称实物直证。'
    },
    'HL-YUAN-CO-0057':{
      title:'元代广惠司医官调制回回药物',
      brief:'《元史》明载广惠司修制御用回回药物及和剂，诊疗宿卫士和在京孤寒者。画面取无名医官检点药材、配制和剂的一刻。',
      src:'《元史》卷八十八“太医院·广惠司”：'+YS88,
      warning:'“回回药物”说明药物体系，不等于广惠司所有医官的族属；原提示的高鼻深目、白缠头、玻璃药瓶和阿拉伯文医书均非该职官统一形制。'
    },
    'HL-YUAN-CO-0063':{
      title:'元代大都女伶献唱（户籍未定）',
      brief:'元人《青楼集》记多位女伶的演唱与表演。画面取一位无名女伶在小型宴席中持拍板引唱的一刻，衣饰参照元代图像另证。',
      src:'夏庭芝《青楼集》：'+QINGLOU,
      warning:'《青楼集》记女伶，并未给此虚构人物“乐户”户籍；高髻簪花、窄袖袄裙和拍板也不能由该书推定为所有歌女定装。'
    }
  };
  const previous=window.applyJintaiSourceCorrection;
  const marker='以下为冻结原提示词（含待校正细节，仅供追溯）：\n';
  window.applyJintaiSourceCorrection=function(record){
    if(previous)record=previous(record)||record;
    if(!record||!Object.prototype.hasOwnProperty.call(corrections,record.id))return record;
    const change=corrections[record.id];
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenTitle'))record._frozenTitle=record.title;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenBrief'))record._frozenBrief=record.brief;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenSrc'))record._frozenSrc=record.src;
    record.title=change.title;
    record.brief=change.brief+' 史料警示：'+change.warning;
    record.anchor=record.brief;
    record.src=change.src;
    record.correction_note=change.warning;
    record._sourceWarning=change.warning;
    record.review_status='史料核对后展示校正；人物及场景为艺术复原，冻结原提示词留存';
    for(const view of record.variants||[]){
      if(view._hlYuanBatch4Applied||typeof view.prompt!=='string')continue;
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt;
      view.prompt='史料警示：'+change.warning+'\n\n'+marker+view._frozenPrompt;
      view._hlYuanBatch4Applied=true;
    }
    return record;
  };
})();
