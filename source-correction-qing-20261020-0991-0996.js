/* Reviewed Qing historical corrections 0991–0996; frozen source text is preserved. */
(()=>{
  const changes={
    "HF-20261020-0991": {
      "subject": "赵之谦",
      "status": "generate_safe",
      "note": "史料校正：故宫藏品记赵之谦字益甫、号撝叔，曾任江西鄱阳、奉新知县；冻结文案把撝叔写成字、加南城知县及南昌修志与会稽画室同场，不能据此建立标准肖像或官服场景。故宫确藏其《牡丹图》真迹，但本条约1871年画花卉的 AI 场景采用虚构面容与画稿，只作解释性复原，不是其肖像或原作。",
      "primary_sources": [
        "https://www.dpm.org.cn/collection/paint/234631.html",
        "https://www.dpm.org.cn/collection/handwriting/228360.html"
      ],
      "authentic_original_leads": [
        {
          "kind": "surviving_artwork",
          "title": "赵之谦《牡丹图》轴",
          "institution": "故宫博物院",
          "url": "https://www.dpm.org.cn/collection/paint/234631.html",
          "provenance_status": "museum_catalog_link_only"
        }
      ]
    },
    "HF-20261020-0992": {
      "subject": "任颐",
      "status": "generate_safe",
      "note": "史料校正：故宫藏任颐《花鸟图》扇页自题1883年写于上海，馆方记生卒1840—1896，而冻结文案写1895。故宫记其初名润、字小楼及伯年；冻结文案把豫园楼阁、《酸寒尉像》与《群仙祝寿图》拼为同一现场，又指定容貌和衣着，不能当史实。本条 AI 上海画室场景只为解释性复原；故宫《花鸟图》扇页另列真实作品。",
      "primary_sources": [
        "https://www.dpm.org.cn/collection/paint/234121.html"
      ],
      "authentic_original_leads": [
        {
          "kind": "surviving_artwork",
          "title": "任颐《花鸟图》扇页（1883）",
          "institution": "故宫博物院",
          "accession": "新00061701",
          "url": "https://www.dpm.org.cn/collection/paint/234121.html",
          "provenance_status": "museum_catalog_link_only"
        }
      ]
    },
    "HF-20261020-0993": {
      "subject": "梅文鼎",
      "status": "generate_safe",
      "note": "史料校正：《清史稿》卷506记梅文鼎字定九、号勿庵，宣城人，研究历算并著述甚多；康熙赐御书「績學參微」四字，不等于其宣城书斋悬有金匾。冻结文案把御舟进书、德州地名、书斋匾额和具体须髯服色并作一幕，缺少可验证图像依据。本条约1700年书斋研究天算的 AI 场景采用虚构面容、器具与纸稿，仅作解释性复原，不是历史肖像。",
      "primary_sources": [
        "https://zh.wikisource.org/wiki/清史稿/卷506"
      ],
      "authentic_original_leads": []
    },
    "HF-20261020-0994": {
      "subject": "明安图",
      "status": "generate_safe",
      "note": "史料校正：《清史稿》卷506记明安图字静庵、蒙古正白旗人，官钦天监监正，参与历象及仪象诸书；其《割圜密率捷法》生前未成，后由子明新等续成。冻结文案若画他展示已完成定本、现代术语或可读算式，会造成时间与来源误导；服色、五官及观象台室内布置亦无本传图像根据。本条 AI 图只描绘推演圆弧与弦的假想研究时刻，不是传世肖像或原稿。",
      "primary_sources": [
        "https://zh.wikisource.org/wiki/清史稿/卷506"
      ],
      "authentic_original_leads": []
    },
    "HF-20261020-0995": {
      "subject": "徐大椿",
      "status": "generate_safe",
      "note": "史料校正：《清史稿》卷502记徐大椿原名大业、字灵胎、晚号洄溪，吴江人，体貌仅明载「長身廣顙」；乾隆二十四年（1759）首次奉召赴京后归乡，约二十年后再召，卒于京。《医学源流论》分目九十三，不能写成百篇。冻结文案的白眉银髯、鹤氅、医馆陈设和同场书稿均非本传证据。本条约1760年代吴江书斋 AI 图仅为解释性复原，不是历史原像。",
      "primary_sources": [
        "https://zh.wikisource.org/wiki/清史稿/卷502"
      ],
      "authentic_original_leads": []
    },
    "HF-20261020-0996": {
      "subject": "吴瑭",
      "status": "generate_safe",
      "note": "史料校正：《清史稿》卷502记吴瑭字鞠通、江苏淮阴人，在京研读叶桂医书，著《温病条辨》；本传不提供肖像、四库馆职务、宣武门外特定诊堂、现场药方或三焦挂图证据。冻结文案据此指定容貌服色并画开方现场，不能称为史实。本条约1790年代末北京书斋修订医稿是推定场景，纸页与人物面容均属虚构，仅作解释性复原，不是处方原件。",
      "primary_sources": [
        "https://zh.wikisource.org/wiki/清史稿/卷502"
      ],
      "authentic_original_leads": []
    }
  };
  const marker="以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n";
  const flag='_qing20261020_0991to0996CorrectionApplied';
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
    record.src=change.primary_sources.join('；');
    record.review_status='已备 Codex GPT Image 解释性复原提示词；真迹单列来源，AI 画面不可标作历史原像';
    record.authentic_original_leads=change.authentic_original_leads;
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
