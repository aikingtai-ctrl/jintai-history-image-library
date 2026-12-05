/* Display-only historical corrections for seven frozen HL-YUAN records. */
(()=>{
  const YS42='https://zh.wikisource.org/wiki/元史/卷042';
  const YS78='https://zh.wikisource.org/wiki/元史/卷078';
  const YS90='https://zh.wikisource.org/wiki/元史/卷090';
  const YS91='https://zh.wikisource.org/wiki/元史/卷091';
  const YS202='https://zh.wikisource.org/wiki/元史/卷202';
  const PORTRAIT='https://digitalarchive.npm.gov.tw/Collection/Detail/15489?dep=P';
  const ABBOT='https://www.metmuseum.org/art/collection/search/37971';
  const corrections={
    'HL-YUAN-CO-0045':{
      title:'元代天子质孙服（内廷宴会）',
      brief:'《元史》载质孙为内廷大宴所穿的一色服，天子冬夏各有多式。画面只取天子着其中一套质孙服赴宴的艺术复原。',
      src:'《元史》卷七十八“质孙”：'+YS78,
      warning:'质孙并无一套固定帽袍组合。原提示把“大珠”置于钹笠帽上；《元史》夏服条所记是大珠缀于金锦，并另配宝顶金凤钹笠，不可混作通用冠式。'
    },
    'HL-YUAN-CO-0060':{
      title:'元代县尹阅牍（百官公服参照）',
      brief:'《元史》记县设县尹，百官公服为大袖、盘领、右衽，配漆纱幞头和皂皮靴。画面取无名县尹在署中阅牍的一刻。',
      src:'《元史》卷九十一“诸县”：'+YS91+'；卷七十八“百官公服”：'+YS78,
      warning:'冻结提示写“圆领窄袖公服”，与《元史》明载的“大袖、盘领、右衽”相冲突。官员族属、袍色品级和具体面貌仍应按人物另证，不因县尹职名推定。'
    },
    'HL-YUAN-FA-0001':{
      title:'元代蒙古贵族胸像（个体艺术复原）',
      brief:'以存世元代帝王肖像的衣帽与绘像方式作时代参照，绘一位无名蒙古贵族男子的胸像；不冒认具体皇帝。',
      src:'台北故宫《元代帝半身像册·元世祖》：'+PORTRAIT,
      warning:'一位帝王的肖像不能推出所有蒙古贵族皆“面阔圆、眼细长、颧骨高、胡须稀疏”，钹笠帽也不是每名贵族固定头饰；原标题“容貌范型”不可作族群面相定式。'
    },
    'HL-YUAN-FA-0003':{
      title:'元代色目籍人物胸像（个体艺术复原）',
      brief:'《元史》将色目人列为服色制度中的身份类别。画面绘一位来源未定的无名人物胸像，面貌仅代表此一虚构个体。',
      src:'《元史》卷七十八“服色等第”：'+YS78,
      warning:'“色目”不是单一族群，也没有统一的高鼻深目、络腮须、深肤色或白布缠头；不能以一张面孔作为色目人的考证范型。'
    },
    'HL-YUAN-FA-0008':{
      title:'元代藏传佛教僧人胸像（个体艺术复原）',
      brief:'《元史》载元廷帝师与藏传佛教僧人，大都会艺术博物馆藏约十四世纪僧人画像可供衣装与画面形式参照。绘无名僧人胸像。',
      src:'《元史》卷二百二“释老”：'+YS202+'；大都会艺术博物馆元代僧人画像：'+ABBOT,
      warning:'僧人身份不能从“方脸、高颧、深目、黝黑肤色”推定；红色尖顶帽也不是所有元代藏传僧人的统一帽制，不能把个体创作称为族群容貌范型。'
    },
    'HL-YUAN-CO-0016':{
      title:'元末颍州红巾军步卒（至正十一年场景）',
      brief:'《元史》记至正十一年刘福通等以红巾为号并陷颍州。画面取颍州附近一位无名步卒整束头巾、手持长矛的一刻。',
      src:'《元史》卷四十二“顺帝本纪·至正十一年”：'+YS42,
      warning:'冻结提示把这一红巾军场景置于大都，与原传颍州起事地点不符；红巾之外的衣甲、兵器、年龄与体貌不是全军统一装束。'
    },
    'HL-YUAN-CO-0021':{
      title:'元代回回司天监官员观象（职掌参照）',
      brief:'《元史》载回回司天监掌观象衍历。画面取一位无名官员在台上校核星历记录的瞬间，器物形制按元代具体资料另定。',
      src:'《元史》卷九十“回回司天监”：'+YS90,
      warning:'原提示把高鼻深目、长须、白缠头、锦袍和手持星盘组合成该职官统一形象；《元史》只证官署与职掌，未规定官员面貌或人人持星盘。'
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
      if(view._hlYuanBatch3Applied||typeof view.prompt!=='string')continue;
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt;
      view.prompt='史料警示：'+change.warning+'\n\n'+marker+view._frozenPrompt;
      view._hlYuanBatch3Applied=true;
    }
    return record;
  };
})();
