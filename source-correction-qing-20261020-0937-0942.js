/* Qing 0937–0942 public source notes; frozen prompts remain intact below each note. */
(()=>{
  const changes={
    'HF-20261020-0937':{
      note:'史料校正：《清史稿》卷307记陈宏谋在陕西推广蚕桑，晚年历任督抚。原提示词把七十岁两江总督、江南水利与陕西蚕桑奏折并置于一次办公现场，跨越任职时期。本图仅作乾隆年间陕西劝桑的视觉复原；人物容貌、桑圃地点和现场动作无原始图像可核。',
      src:'《清史稿》卷307：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7307 人大清史研究资料：https://iqh.ruc.edu.cn/kxyj/kydt/5c7a02f297b84705b5b09022e4efc527.htm'
    },
    'HF-20261020-0938':{
      note:'史料校正：《清史稿》卷340记朱珪乾隆四十年入上书房教皇十五子，乾隆四十五年赴福建学政前进《五箴》；嘉庆朝大学士、太傅等身份属于更晚阶段。原提示词把七旬大学士向在位嘉庆帝讲授《五箴》并成同一现场。本图改作约1780年整理箴言文稿的解释性复原，稿页与容貌并非史存原件。',
      src:'《清史稿》卷340：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7340'
    },
    'HF-20261020-0939':{
      note:'史料校正：《清史稿》卷340记王杰任军机大臣、东阁大学士，并曾与和珅力争。原提示词指定军机处正席和查抄贪墨清册，所引本传没有证明这幅具体现场。本图以持公文立于宫廊概括其朝廷任职；公文内容、地点细节与容貌均为推想。',
      src:'《清史稿》卷340：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7340'
    },
    'HF-20261020-0940':{
      note:'史料校正：《清史稿》卷340记董诰善书画、长期入值军机，故宫博物院有其传世绘画资料。原提示词将晚年官服、双眼花翎、军机战图及《全唐文》总目校订并置于一刻，缺少对应史料。本图仅示私室画梅的解释性复原，不是董诰真迹、肖像或可考的作画现场。',
      src:'《清史稿》卷340：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7340 故宫博物院董诰绘画资料：https://www.dpm.org.cn/Uploads/File/2020/12/29/u5feadf743a4d9.pdf'
    },
    'HF-20261020-0941':{
      note:'史料校正：《清史稿》卷363记曹振镛道光初入军机，道光八年晋太傅，十一年才获双眼花翎。原提示词把这些不同时点的官阶、花翎、首席座次和放大镜合为一次审奏现场；座次和器物缺乏本传依据。本图改作道光初年阅公文的概括性复原，非存世肖像或某次会议实录。',
      src:'《清史稿》卷363：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7363'
    },
    'HF-20261020-0942':{
      note:'史料校正：《清史稿》卷363记潘世恩1793年中状元、道光二十八年八十寿晋太傅、咸丰初获准退休。原提示词将早年殿试卷、晚年官阶、特定御赐匾与赐袍，以及大盂鼎、大克鼎等陈设并置一室，所引本传不能证明该场景。本图仅作退休后园居读书的视觉复原；园所、容貌与书册均未认定为史存原件。',
      src:'《清史稿》卷363：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7363'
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
      if(view._qing20261020_0937to0942CorrectionApplied||view.prompt.includes(marker)){
        view._qing20261020_0937to0942CorrectionApplied=true;
        continue;
      }
      view._frozenPrompt=view.prompt;
      view.prompt=change.note+'\n\n'+marker+view.prompt;
      view._qing20261020_0937to0942CorrectionApplied=true;
    }
    return record;
  };
})();
