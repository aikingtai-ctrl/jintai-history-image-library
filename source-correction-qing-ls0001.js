/* The archived source is unchanged; this public note distinguishes the AI reconstruction from a historical photograph. */
(()=>{
  const id='HL-QING-LS-0001';
  const note='史料说明：原条目只写“晚清北京前门大街照片”，没有锁定一张可逐像素复原的母照片。美国国会图书馆约1900年前门大街馆藏图可证黄包车、车辆、行人等街景。本图由 GPT Image 按描述生成晚清街景；人物、店铺、秋色和取景位置均为视觉复原，不是馆藏照片，也不是正阳门建筑测绘。';
  const citation='美国国会图书馆《Ch\'ien Men Street》（约1900）：https://www.loc.gov/item/2006691460/';
  const marker='以下为原始冻结提示词（参考照片未锁定，视觉复原细节仅供追溯）：\n';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record||record.id!==id)return record;
    record.anchor=note;
    record.brief=note;
    record.src=citation;
    record.review_status='已附史料说明；AI 复原非馆藏照片';
    record._sourceWarning=note;
    for(const view of record.variants||[]){
      if(typeof view.prompt!=='string')continue;
      if(view._qingLs0001CorrectionApplied||view.prompt.includes(marker)){
        view._qingLs0001CorrectionApplied=true;
        continue;
      }
      view._frozenPrompt=view.prompt;
      view.prompt=note+'\n\n'+marker+view.prompt;
      view._qingLs0001CorrectionApplied=true;
    }
    return record;
  };
})();
