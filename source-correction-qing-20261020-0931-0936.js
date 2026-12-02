/* Qing 0931–0936 public source notes; frozen prompts remain intact below each note. */
(()=>{
  const changes={
    'HF-20261020-0931':{
      note:'史料校正：故宫博物院记溥仪1908年在太和殿即位；1912年退位诏由隆裕皇太后在养心殿签发。原提示词把六岁溥仪、太和殿宝座与退位诏书并置，混合了两个时空。本图仅示1912年初的幼帝宫内静坐，不声称记录签诏现场；容貌与陈设为视觉复原。',
      src:'故宫博物院溥仪与退位史料：https://www.dpm.org.cn/explode/others/209663.html https://www.dpm.org.cn/Uploads/pdf/1943/T00023_00.pdf'
    },
    'HF-20261020-0932':{
      note:'史料校正：《清史稿》卷220记雍正四年允祥奏请将直隶水利分局治理，其中包括永定河。原提示词指定某处河工高台及双眼花翎，所引传记不能证实这些现场细节。本图以1726年前后书房审阅河图概括其水利工作，河图并非史存原图，容貌亦待考。',
      src:'《清史稿》卷220：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7220'
    },
    'HF-20261020-0933':{
      note:'史料校正：《清史稿》记李光地参与校理《周易折中》《朱子全书》；故宫记现存清宫文渊阁1776年建成，晚于其生前。原提示词将他置于该阁内值房并同时审河务奏折，场所与事件拼接不妥。本图改为康熙朝未指名书房阅稿；稿页及容貌为视觉复原。',
      src:'《清史稿》卷262：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7262 故宫博物院文渊阁与《朱子全书》资料：https://www.dpm.org.cn/explore/building/236513.html https://www.dpm.org.cn/ancient/hall/163985.html'
    },
    'HF-20261020-0934':{
      note:'史料校正：《清史稿》卷265记陆陇其于康熙十四年（1675）任嘉定知县，时约四十五岁。原提示词用六旬形象描述嘉定任所送别，并在现场放置特定文集，年代和场景均缺确证。本图改为中年县令阅诉状的概括性画面，不指某一具体案件；容貌仍为推想。',
      src:'《清史稿》卷265：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7265'
    },
    'HF-20261020-0935':{
      note:'史料校正：《清史稿》卷265记张伯行康熙四十八年（1709）调任江苏巡抚并赈淮、扬、徐三府饥。原提示词把《馈送檄》木榜、特定书卷与苏州衙门仪门组成同一现场，所引传记不足以证明这次布置。本图改为赈粮仓库审册的视觉概括，不是可考的某次查仓记录。',
      src:'《清史稿》卷265：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7265'
    },
    'HF-20261020-0936':{
      note:'史料校正：《清史稿》卷289记朱轼康熙五十六年（1717）任浙江巡抚，次年奏请修筑海塘。原提示词把其后大学士、太傅时期的服饰与浙江工地合成一景，并预设完工鱼鳞石塘。本图改为巡抚时期土石海塘工程示意；确切巡工现场、形貌与堤岸断面均待考。',
      src:'《清史稿》卷289：https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7289'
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
      if(view._qing20261020_0931to0936CorrectionApplied||view.prompt.includes(marker)){
        view._qing20261020_0931to0936CorrectionApplied=true;
        continue;
      }
      view._frozenPrompt=view.prompt;
      view.prompt=change.note+'\n\n'+marker+view.prompt;
      view._qing20261020_0931to0936CorrectionApplied=true;
    }
    return record;
  };
})();
