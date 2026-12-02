/* Local display corrections for six Qing GPT Image candidates; frozen source prompts remain visible. */
(()=>{
  const changes={
    'HF-20261016-0995':{
      note:'史料校正：中国科学院大学近代科学史研究记李善兰于1868年入京师同文馆任算学教习；《代微积拾级》1859年序已记译成。原提示词把任教期写为五十岁、把译书写成刚出版，并具体化三品冠服，均不宜当作该场景实录。本图示约五十八岁的素服教习；容貌与课堂陈设仍属视觉复原。',
      src:'中国科学院大学研究论文：https://jdn.ucas.ac.cn/images/emp/201812001.pdf 《代微积拾级·序》（1859）：https://zh.wikisource.org/zh-hans/%E4%BB%A3%E5%BE%AE%E7%A9%8D%E6%8B%BE%E7%B4%9A/%E5%BA%8F'
    },
    'HF-20261016-0996':{
      note:'史料校正：中国机械工程数字博物馆记安庆内军械所1864年迁南京，徐寿等在南京继续试造木壳明轮蒸汽船。原提示词将黄鹄号置于安庆江边的铁质甲板，与迁厂和木壳记载不符。本图改为南京江岸的木壳明轮船示意；船上机械布局不是黄鹄号实物精确复原。',
      src:'中国机械工程数字博物馆：https://museum.cmes.org/machinery/search/detail/c3b1e868ec304fa99e5c5b2faf40b982'
    },
    'HF-20261016-0997':{
      note:'史料校正：故宫博物院藏品与研究确认朱耷以水墨花鸟著称，并在中晚年使用“八大山人”号。原提示词把青云谱古殿、破竹笠和某次当场绘白眼鸟写成确定场景，这些具体细节未获所引馆藏证明。本图仅示南昌未指名书斋中的花鸟创作；人物容貌与作画现场均为视觉推想。',
      src:'故宫博物院朱耷藏品与研究：https://www.dpm.org.cn/collection/paint/228172.html https://www.dpm.org.cn/paints/talk/253469.html'
    },
    'HF-20261016-0998':{
      note:'史料校正：中国国家博物馆记石涛早年在皖南览黄山烟云，晚年寓居扬州作画。原提示词所写五十岁在黄山始信峰绝壁即席挥笔，未见所引史料证实。本图将晚年扬州书斋与黄山山水题材合成视觉场景，属于推想，不是有据可考的某次作画事件。',
      src:'中国国家博物馆石涛作品介绍：https://m.chnmuseum.cn/Portals/0/web/zt/20161105painting/'
    },
    'HF-20261016-0999':{
      note:'史料校正：故宫博物院资料记郑板桥1753年去官，随后重返扬州卖画。原提示词把退官后的他写成五十岁，年代不合；墙上即席画竹也未见所引资料证明。本图示约六十岁退官后在扬州案上画竹，容貌与具体房舍仍为复原。',
      src:'故宫博物院郑板桥研究：https://www.dpm.org.cn/Uploads/pdf/1953/T00047_00.pdf https://www.dpm.org.cn/explode/others/260131.html'
    },
    'HF-20261016-1000':{
      note:'史料校正：故宫博物院资料记金农客居扬州，并以截豪秃笔创出厚重的“漆书”。原提示词指定西方寺僧舍、紫檀大案及某次现场挥写，所引资料不足以证成这些细节。本图只示晚年扬州书斋中的漆书创作；画内笔迹不是金农真迹。',
      src:'故宫博物院金农资料：https://www.dpm.org.cn/Uploads/wenhua/E30/wenwu/E30b.htm'
    }
  };
  const marker='以下为原始冻结提示词（含上述待校正细节，仅供追溯）：\n';
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    if(!record)return record;
    const change=changes[record.id];
    if(!change)return record;
    record.anchor=change.note;
    record.brief=change.note;
    record.src=change.src;
    record.review_status='已附史料校正；原冻结提示词作为历史版本留存';
    record._sourceWarning=change.note;
    for(const view of record.variants||[]){
      if(typeof view.prompt!=='string')continue;
      if(view._qing0995to1000CorrectionApplied||view.prompt.includes(marker)){
        view._qing0995to1000CorrectionApplied=true;
        continue;
      }
      view._frozenPrompt=view.prompt;
      view.prompt=change.note+'\n\n'+marker+view.prompt;
      view._qing0995to1000CorrectionApplied=true;
    }
    return record;
  };
})();
