/* Display-only source correction for one frozen Yuan cotton-spinning record. */
(()=>{
  const id='HL-YUAN-CO-0043';
  const warning='冻结提示把“三锭棉纺车”、包髻和特定短袄写成这位无名织妇的确定形制；所引两部元代文献可证松江棉纺织业与木棉纺车的工序，却不能直接证明此人衣饰或纺车锭数。';
  const brief='陶宗仪记松江乌泥泾种植木棉，并由黄道婆传授捍、弹、纺、织技艺；王祯记木棉纺车牵引绵筒成纱的操作。画面取一位无名织妇在木棉纺车前牵引棉纱的一刻，属工序艺术复原。';
  const src='陶宗仪《南村辍耕录》卷二十四“黄道婆”：https://zh.wikisource.org/wiki/南村輟耕錄_(四部叢刊本)/卷之二十四；王祯《农书》卷二十一“木绵纺车”：https://zh.wikisource.org/wiki/王禎農書/卷二十一';
  const previous=window.applyJintaiSourceCorrection;
  const marker='以下为冻结原提示词（含待校正细节，仅供追溯）：\n';
  window.applyJintaiSourceCorrection=function(record){
    if(previous)record=previous(record)||record;
    if(!record||record.id!==id)return record;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenTitle'))record._frozenTitle=record.title;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenBrief'))record._frozenBrief=record.brief;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenSrc'))record._frozenSrc=record.src;
    record.title='元代松江棉纺织妇（工序艺术复原）';
    record.brief=brief+' 史料警示：'+warning;
    record.anchor=record.brief;
    record.src=src;
    record.correction_note=warning;
    record._sourceWarning=warning;
    record.review_status='史料核对后展示校正；人物及场景为艺术复原，冻结原提示词留存';
    for(const view of record.variants||[]){
      if(view._hlYuanCo0043Applied||typeof view.prompt!=='string')continue;
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt;
      view.prompt='史料警示：'+warning+'\n\n'+marker+view._frozenPrompt;
      view._hlYuanCo0043Applied=true;
    }
    return record;
  };
})();
