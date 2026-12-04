/* Display-only corrections. The frozen source shards and source-plan remain unchanged. */
(()=>{
  const wumenSource='《凤阳县志》引《凤阳新书》：https://www.shidianguji.com/book/NLG312001068183/chapter/1lesngxn4oug3；新华网考古尺寸：https://app.xinhuanet.com/news/article.html?articleId=5a4338969ab9b72039ff2731733fb8f5';
  const wumenWarning='史料校正：午门城台约140×89米，中央三券门，石质须弥座约1.05米、现存雕饰约350米。古志记里城门无楼，与“五凤楼”说法存在冲突；本站图片采用无楼的审慎艺术复原。冻结原提示词中的“万米蟠龙”、百米高台和九间楼阁不能当作考古事实。';
  const base='安徽凤阳明中都皇城午门三券门与石质须弥座';
  const wumen={
    'AR-20261021-1071':{title:base,brief:'【历史视觉参考】明中都午门的凹形砖石城台、中央三券门与石质须弥座；上部采用无楼的审慎复原。'},
    'AR-20261021-1072':{title:base+'·新建落成态',brief:'【新建落成态】明初砖石午门的艺术复原：三券门、凹形城台与新整的石质须弥座；不把有争议的木楼画成定论。'},
    'AR-20261021-1073':{title:base+'·岁月苍古态',brief:'【岁月苍古态】砖石与雕饰风化后的艺术重建，并非当代遗址实拍；保留三券门与凹形城台。'},
    'AR-20261021-1074':{title:base+'·门券营造木作态',brief:'【营造施工态】三券门施工时的木质拱胎、脚手架及石雕工序为工艺推演，不是出土场景照片。'},
    'AR-20261021-1075':{title:base+'·门道内景态',brief:'【门道内景态】呈现砖券门和已获考古确认的铺砖甬道；木门扇等细节属于审慎推演，不虚构殿堂内景。'}
  };
  const people={
    'HF-20261022-0809':{
      title:'【历史名人】吴元珪（元代·枢密副使、赵国公，谥忠简）',
      brief:'《元史》记吴元珪主张节用民力、整饬军政；追封赵国公，谥忠简。图中容貌与衣冠为艺术重建。',
      sub:'历史名人·元代名臣·赵国公，谥忠简',
      src:'《元史》卷177吴元珪传：https://zh.wikisource.org/wiki/元史/卷177',
      warning:'史料校正：冻结标题的“赵国文简公”应为追封赵国公、谥忠简；具体容貌与衣冠未见本传证实。'
    },
    'HF-20261022-0810':{
      title:'【历史名人】畅师文（元代·翰林学士、魏郡公，谥文肃）',
      brief:'《元史》记畅师文以翰林修史、撰政书与地方治理见长；追封魏郡公，谥文肃。图中容貌与衣冠为艺术重建。',
      sub:'历史名人·元代名臣·魏郡公，谥文肃',
      src:'《元史》卷170畅师文传：https://zh.wikisource.org/wiki/元史/卷170',
      warning:'史料校正：冻结标题的“魏国文肃公”应为追封魏郡公、谥文肃；具体容貌与衣冠未见本传证实。'
    },
    'HF-20261022-0812':{
      title:'【历史名人】王倚（元代·东宫家丞、太原郡侯，谥忠肃）',
      brief:'《元史》记王倚辅佐东宫，为人孝友守信，追封太原郡侯，谥忠肃。图中容貌与衣冠为艺术重建。',
      sub:'历史名人·元代东宫家丞·太原郡侯，谥忠肃',
      src:'《元史》卷176王倚传：https://zh.wikisource.org/wiki/元史/卷176',
      warning:'史料校正：冻结标题的“太原郡忠肃公”应为追封太原郡侯、谥忠肃；画面不作真实肖像断言。'
    },
    'HF-20261022-0813':{
      title:'【历史名人】刘正（清州人，元代·中书左丞、赵国公，谥忠宣）',
      brief:'《元史》明记刘正为清州人，曾任户部尚书、中书左丞，追封赵国公，谥忠宣。图中容貌与衣冠为艺术重建。',
      sub:'历史名人·元代名臣·清州人·赵国公，谥忠宣',
      dyn:'元代·清州与大都',
      src:'《元史》卷176刘正传：https://zh.wikisource.org/wiki/元史/卷176',
      warning:'史料校正：冻结标题与简介的“青州人”应为“清州人”；具体容貌与衣冠未见本传证实。'
    }
  };
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record)return record;
    const isWumen=Object.prototype.hasOwnProperty.call(wumen,record.id);
    const change=isWumen?wumen[record.id]:people[record.id];
    if(!change)return record;
    record.title=change.title;
    record.brief=change.brief;
    record.anchor=change.brief;
    record.src=isWumen?wumenSource:change.src;
    record.review_status='史料核对后展示校正；图片为艺术重建';
    record._sourceWarning=isWumen?wumenWarning:change.warning;
    if(change.sub)record.sub=change.sub;
    if(change.dyn)record.dyn=change.dyn;
    record.text=[record.id,record.title,record.brief,record.dyn||'',record.sub||'',record.src].join(' ');
    for(const view of record.variants||[]){
      if(view._yuanMingCorrectionApplied)continue;
      if(typeof view.prompt==='string')view.prompt=record._sourceWarning+'\n\n以下为冻结原提示词（含待校正细节，仅供追溯）：\n'+view.prompt;
      view._yuanMingCorrectionApplied=true;
    }
    return record;
  };
})();
