/* GPT Image scene 0962; genuine naval photographs remain separate historical evidence. */
(()=>{
  const id='HF-20261020-0962';
  const note='史料校正：《清史稿》卷136及威海市政府资料可证萨镇冰曾统理清末海军、兼海圻舰管带；真实旧照与国博舰队照片册另作史料链接，照片中人物身份、底片及再托管条件须逐项核对。本条采用独立的 GPT Image 清末舰上场景作 AI 解释性复原，虚构脸貌不代表传世照片；舰体颜色、炮型、徽章、勋章及精确军装细节不据冻结提示采信。查看原图只应打开该 AI 场景的原生 PNG。';
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0962AiSceneCorrectionApplied';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record||record.id!==id)return record;
    record.anchor=note;
    record.brief=note;
    record.review_status='已附史料校正；本图为 AI 解释性复原，原图按钮打开此场景的原生 PNG；历史照片另作史料线索';
    record._sourceWarning=note;
    for(const view of record.variants||[]){
      if(typeof view.prompt!=='string'||view[flag])continue;
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt')){
        const at=view.prompt.indexOf(marker);
        view._frozenPrompt=at>=0?view.prompt.slice(at+marker.length):view.prompt;
      }
      view.prompt=note+'\n\n'+marker+view._frozenPrompt;
      view[flag]=true;
    }
    return record;
  };
})();
