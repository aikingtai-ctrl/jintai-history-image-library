/* Display correction for a Qing prompt whose printed book postdates its subject. */
(()=>{
  const id='HF-20261015-0965';
  const note='史料校正：故宫博物院记陈廷敬（1639—1712）于1710年受命总阅《康熙字典》，该书至1716年才刊刻。原提示词所写“翻看刚刚刻印的《康熙字典》”不可能发生于陈廷敬生前；本图呈现他校阅尚未刊刻的字书稿页。人物容貌、衣冠和现场细节仍属待专家终审的影视复原。';
  const sources='故宫博物院《康熙字典》、陈廷敬人物条目：https://www.dpm.org.cn/ancient/mingqing/148562.html https://www.dpm.org.cn/lemmas/243587.html';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record||record.id!==id)return record;
    record.anchor=note;
    record.brief=note;
    record.src=sources;
    record.review_status='已校正刊刻年代；原冻结提示词作为历史版本留存';
    record._sourceWarning=note;
    for(const view of record.variants||[]){
      if(view._chenTingjing0965CorrectionApplied)continue;
      if(typeof view.prompt==='string')view.prompt=note+'\n\n以下为原始冻结提示词，包含上述年代错误，仅作追溯：\n'+view.prompt;
      view._chenTingjing0965CorrectionApplied=true;
    }
    return record;
  };
})();
