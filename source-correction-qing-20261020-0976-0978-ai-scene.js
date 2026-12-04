/* Accepted GPT Image scenes 0976–0978; museum portraits remain separate evidence. */
(()=>{
  const changes={
    'HF-20261020-0976':'史料校正：《清史稿》卷482记陈澧晚年主讲菊坡精舍。1930年摹刻的《陈东塾先生像》是另一个传世图像线索，馆方原件及使用条件仍待核。本图是菊坡精舍讲学的 GPT Image 解释性场景，人物面貌、讲堂陈设与书页均为推想；“查看原图”打开的是此 AI 场景的原生 PNG，不是馆藏肖像石。',
    'HF-20261020-0977':'史料校正：故宫博物院藏品号新00065445《朱彝尊暴书亭著书砚》砚背阴刻朱彝尊像，不等于冻结题名中未经核实的独立《竹垞小像》。本图是朱彝尊研读著述的 GPT Image 解释性场景，容貌、书房及书页为推想；“查看原图”打开的是此 AI 场景的原生 PNG，馆藏砚背小像仍是独立史料。',
    'HF-20261020-0978':'史料校正：《清史稿》卷484记陈维崧“清臞多鬚”。释大汕1678年《迦陵填词图》原作已佚，后存拓本与摹本不能冒充原作。本图是陈维崧书斋写词的 GPT Image 解释性场景，人物面貌与陈设为推想；“查看原图”打开的是此 AI 场景的原生 PNG，不是失佚画作或传世拓本。'
  };
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const flag='_qing20261020_0976to0978AiSceneCorrectionApplied';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record)return record;
    const note=changes[record.id];
    if(!note)return record;
    record.anchor=note;
    record.brief=note;
    record.review_status='已附史料校正；本图为 AI 解释性复原，原图按钮打开此场景的原生 PNG；传世肖像另作史料线索';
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
