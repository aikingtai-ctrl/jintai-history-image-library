/* Qing 0943–0948 source notes. Frozen prompts remain appended for traceability. */
(()=>{
  const changes={
    'HF-20261020-0943':{
      note:'史料校正：《清史稿》卷385记祁寯藻在文宗即位后拜体仁阁大学士，同治元年直弘德殿授穆宗读；“太保”为同治五年身后追赠。原提示把七旬讲读、太保身份、特定书法题字和数种案头古籍并成一刻。本图仅以独自习书概括其文教活动；字幅、陈设和容貌均非存世原件或可考现场。',
      src:'《清史稿》卷385：https://zh.wikisource.org/wiki/清史稿/卷385'
    },
    'HF-20261020-0944':{
      note:'史料校正：王鼎本传实际见《清史稿》卷363，冻结来源误写卷364。本传记道光二十一年祥符河决，王鼎督河工、翌年二月工竣；支持林则徐与禁烟属其后政治经历。原提示将黄河合龙现场、保举林则徐奏折及林则徐共同修河并置，未获本传支持。本图只作其督视河工的代表性复原，堤位、工人、图纸和容貌均为推想。',
      src:'《清史稿》卷363：https://zh.wikisource.org/wiki/清史稿/卷363'
    },
    'HF-20261020-0945':{
      note:'史料校正：《清史稿》卷386记文祥入军机、参与总理各国事务衙门及晚年晋武英殿大学士。原提示把总理衙门与军机处合为同一室，并指定拍案支持左宗棠西征、手握同文馆章程及双眼花翎；所引本传未证这次具体会议和器物。本图仅是晚清官员阅议公文的解释性复原，文书内容、地点和容貌未被史料或原像确认。',
      src:'《清史稿》卷386：https://zh.wikisource.org/wiki/清史稿/卷386'
    },
    'HF-20261020-0946':{
      note:'史料校正：《清史稿》卷447记丁宝桢光绪二年到四川后修都江堤；“太子少保”是卒后追赠，不能视作河工时期在任官衔。原提示指定分水鱼嘴、铁锸、条石铁锭与具体指挥动作，本传未证这一现场。本图为清代治水工程督视的视觉复原，山川、堤形、工人、服饰细节和容貌均不指认为都江堰实景或存世肖像。',
      src:'《清史稿》卷447：https://zh.wikisource.org/wiki/清史稿/卷447'
    },
    'HF-20261020-0947':{
      note:'史料校正：《清史稿》卷443记张百熙主持京师大学堂兴学；1902年《钦定学堂章程》由其主持，1904年《奏定学堂章程》由张百熙、张之洞和荣庆共同修订。原提示将两部异年章程、马神庙校门及特定藏书楼和格致实验室并成一景，所引本传未证这幅现场。本图仅示晚清新式学堂的代表性教学情景，学生、课堂、书册和容貌均为推拟。',
      src:'《清史稿》卷443：https://zh.wikisource.org/wiki/清史稿/卷443 北京师范大学校史：https://sdxs.bnu.edu.cn/xsyj/147153.html'
    },
    'HF-20261020-0948':{
      note:'史料校正：《清史稿》卷271记王鸿绪康熙五十三年奏呈《明史》列传二百八卷稿，未证原提示中的“三百一十卷总目”即其当时进呈文书，也未证与万斯同同室校稿。本传另记其曾被弹劾结党受贿，人物评价不宜只取颂扬面向。本图仅以康熙年间整理史稿作解释性复原，人物容貌、稿页和书房皆非传世原件。',
      src:'《清史稿》卷271：https://zh.wikisource.org/wiki/清史稿/卷271'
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
      if(view._qing20261020_0943to0948CorrectionApplied||view.prompt.includes(marker)){
        view._qing20261020_0943to0948CorrectionApplied=true;
        continue;
      }
      view._frozenPrompt=view.prompt;
      view.prompt=change.note+'\n\n'+marker+view.prompt;
      view._qing20261020_0943to0948CorrectionApplied=true;
    }
    return record;
  };
})();
