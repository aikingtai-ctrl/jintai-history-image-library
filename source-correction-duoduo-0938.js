/* Correct the 1645 banner identity while preserving the frozen source prompt. */
(()=>{
  const id='HF-20261016-0938';
  const note='史料校正：中国人民大学清史研究指出，多铎于顺治初年统领镶白旗；其宗支转入正蓝旗是身后变动。原提示词把 1645 年江南战役的多铎写成正蓝旗甲胄，与当时旗籍不符。本图按镶白旗重生成影视复原，人物容貌、甲胄细节及场景仍待专家终审。';
  const sources='中国人民大学清史研究所：https://iqh.ruc.edu.cn/old/qdzzsyj/jshd/f1a730eaba9c4a43ae1596263bb51701.htm https://iqh.ruc.edu.cn/old/qdzzsyj/jshd/508f96759d254b5c80c0532eebb96435.htm';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record||record.id!==id)return record;
    record.anchor=note;
    record.brief=note;
    record.src=sources;
    record.review_status='已校正 1645 年旗籍；原冻结提示词作为历史版本留存';
    record._sourceWarning=note;
    for(const view of record.variants||[]){
      if(view._duoduo0938CorrectionApplied)continue;
      if(typeof view.prompt==='string')view.prompt=note+'\n\n以下为原始冻结提示词，包含上述旗籍错误，仅作追溯：\n'+view.prompt;
      view._duoduo0938CorrectionApplied=true;
    }
    return record;
  };
})();
