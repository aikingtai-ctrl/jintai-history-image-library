/* Wanyan Gao: fixed Jinshi revision, old link retained, portrait held. */
(()=>{
  const corrections=[{"id":"HF-20261020-0720","sourceShardSha256":"4c985262c4e333b25035fc9a442efe63d50ffa9c25cd23f0bdede207519725ee","fields":{"title":"【历史名人·史源校勘】完颜杲（金朝谙班勃极烈、都元帅）","sub":"固定史书原文与旧引逐句核对；旧具象肖像暂缓","src":"正史依据：https://zh.wikisource.org/w/index.php?title=%E9%87%91%E5%8F%B2%2F%E5%8D%B776&oldid=1485443。《金史》卷76〈杲〉记其本名斜也、太祖同母弟；收国元年任国论吴勃极烈，天辅五年为忽鲁勃极烈、统军取中京；太宗即位后任谙班勃极烈，天会三年领都元帅、留京师。旧卡把‘国论吴勃极烈’误写为‘国论昊勃极烈’，并把‘攻克辽上京’写入标题，所核本传只载其克中京；整段也不是原文直引。五十余岁面貌、金甲虎皮戎装无本人图证。","hold":"旧来源零填充卷号缺页；史实按固定原文校勘，旧具象肖像暂缓","level":"B","evidence":{"historical_source":"《金史》卷76固定电子录文","source_url":"https://zh.wikisource.org/w/index.php?title=%E9%87%91%E5%8F%B2%2F%E5%8D%B776&oldid=1485443","old_source_url":"https://zh.wikisource.org/wiki/金史/卷076","crosscheck_urls":{},"pageid":23139,"revid":1485443,"wikitext_sha256":"b45717b2f15c926db6c3f39e1dc336b234ba309ff0b7365508dd1c61542cf820","person_section_sha256":"74f0476bad285ee8446441a40e7a944d5d13da6d1f64de7145792879e29c7cb9","verified_claims":"《金史》卷76〈杲〉记其本名斜也、太祖同母弟；收国元年任国论吴勃极烈，天辅五年为忽鲁勃极烈、统军取中京；太宗即位后任谙班勃极烈，天会三年领都元帅、留京师。","old_claim_correction":"旧卡把‘国论吴勃极烈’误写为‘国论昊勃极烈’，并把‘攻克辽上京’写入标题，所核本传只载其克中京；整段也不是原文直引。五十余岁面貌、金甲虎皮戎装无本人图证。","source_scope":"指定史书固定电子录文逐段核对；未鉴定原刊影印或本人传世画像","old_image_status":"旧具象肖像暂缓展示；原始分片和图像资产保留"},"review_status":"固定史书电子录文已核；个人肖像与逐件冠服待核","qualification":"史载文字与具象造型分开；仅核所列书卷","brief":"《金史》卷76〈杲〉记其本名斜也、太祖同母弟；收国元年任国论吴勃极烈，天辅五年为忽鲁勃极烈、统军取中京；太宗即位后任谙班勃极烈，天会三年领都元帅、留京师。旧卡把‘国论吴勃极烈’误写为‘国论昊勃极烈’，并把‘攻克辽上京’写入标题，所核本传只载其克中京；整段也不是原文直引。五十余岁面貌、金甲虎皮戎装无本人图证。","anchor":"《金史》卷76〈杲〉记其本名斜也、太祖同母弟；收国元年任国论吴勃极烈，天辅五年为忽鲁勃极烈、统军取中京；太宗即位后任谙班勃极烈，天会三年领都元帅、留京师。","text":"hf-20261020-0720 完颜杲 史源校勘 金史/卷76 《金史》卷76〈杲〉记其本名斜也、太祖同母弟；收国元年任国论吴勃极烈，天辅五年为忽鲁勃极烈、统军取中京；太宗即位后任谙班勃极烈，天会三年领都元帅、留京师。旧卡把‘国论吴勃极烈’误写为‘国论昊勃极烈’，并把‘攻克辽上京’写入标题，所核本传只载其克中京；整段也不是原文直引。五十余岁面貌、金甲虎皮戎装无本人图证。"},"variants":[{"label":"完颜杲·史书对读板","ratio":"3:2","p":"【图板性质】完颜杲文献对读板，横幅3:2；只用文字、卷次与证据轴，不绘可误认为本人遗像的面容、逐件冠服或具体历史现场。\n【史书实载】《金史》卷76〈杲〉记其本名斜也、太祖同母弟；收国元年任国论吴勃极烈，天辅五年为忽鲁勃极烈、统军取中京；太宗即位后任谙班勃极烈，天会三年领都元帅、留京师。\n【旧引校正】旧卡把‘国论吴勃极烈’误写为‘国论昊勃极烈’，并把‘攻克辽上京’写入标题，所核本传只载其克中京；整段也不是原文直引。五十余岁面貌、金甲虎皮戎装无本人图证。\n【固定出处】https://zh.wikisource.org/w/index.php?title=%E9%87%91%E5%8F%B2%2F%E5%8D%B776&oldid=1485443；电子录文 rev 1485443。原刊影印与本人肖像尚未核定。"}]}];
  const byId=Object.fromEntries(corrections.map(c=>[c.id,c]));
  const holds=window.JINTAI_GPT_2000_CORRECTIONS||(window.JINTAI_GPT_2000_CORRECTIONS=Object.create(null));
  for(const c of corrections){
    holds[c.id]={action:'metadata_hold',sourceUrls:[c.fields.evidence.source_url],reason:'unverified_individual_portrait'};
  }
  const previous=window.applyJintaiSourceCorrection;
  window.JINTAI_JIN_GAO_0720_V63_CORRECTIONS=corrections;
  window.applyJintaiSourceCorrection=function(row){
    if(previous)previous(row);
    if(!row)return row;
    const c=byId[row.id];
    if(!c)return row;
    for(const [key,value] of Object.entries(c.fields))row[key]=value;
    row.metadata_hold=false;delete row.correction_note;
    if(!Array.isArray(row.variants)||row.variants.length!==c.variants.length){
      row.variants=c.variants.map(view=>({label:view.label,ratio:view.ratio,prompt:view.p}));
      row._hydrated=true;
    }else{
      row.variants.forEach((view,i)=>{view.label=c.variants[i].label;view.ratio=c.variants[i].ratio;view.prompt=c.variants[i].p;delete view.p;});
    }
    return row;
  };
})();
