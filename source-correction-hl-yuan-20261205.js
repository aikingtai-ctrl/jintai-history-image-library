/* Display-only provenance corrections for 20 frozen HL-YUAN records. */
(()=>{
  const YS='https://zh.wikisource.org/wiki/元史/卷078';
  const HUNT='https://digitalarchive.npm.gov.tw/Collection/Detail/745?dep=P';
  const EMPRESS='https://digitalarchive.npm.gov.tw/Collection/Detail/1887?dep=P';
  const EMPEROR='https://digitalarchive.npm.gov.tw/Collection/Detail/1886?dep=P';
  const BOGTAG='https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00160870';
  const BOGHOOD='https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00160871';
  const HAIR='https://www.dpm.org.cn/Uploads/File/2023/01/16/u63c4ca4da93c1.pdf#page=11';
  const STAGE='https://www.lzjwjw.gov.cn/plus/view.scjg?aid=9911';
  const WINE='https://www.cssn.cn/kgxc/kgxc_xccz/202207/t20220728_5430367.shtml';
  const ZHAO='https://zh.wikisource.org/wiki/元史/卷172';
  const QIU='https://zh.wikisource.org/wiki/長春真人西遊記/卷上';
  const corrections={
    'HL-YUAN-AC-0002':{
      title:'元代宫廷钹笠帽（形制艺术复原）',
      brief:'《元史·舆服志》载天子夏季质孙有宝顶金凤钹笠、珠缘边钹笠。图像聚焦圆顶宽檐钹笠，佩戴者仅为无名宫廷人物的艺术复原。',
      src:'《元史》卷七十八《舆服志》“天子质孙”：'+YS,
      warning:'冻结初稿将顶珠、金凤及大都人物形象泛化为普通元代男子；《元史》此处记的是天子服制，普通男子佩戴同等级冠饰没有直接证据。'
    },
    'HL-YUAN-AC-0003':{
      title:'元代罟罟冠细部（出土实物参照）',
      brief:'参照内蒙古博物院藏元代罟罟冠：桦皮胎骨外裹丝织品，冠体侧视呈Y形。现存件为高冠主体；人物与完整羽饰为艺术复原。',
      src:'上海博物馆展品说明（内蒙古博物院藏罟罟冠）：'+BOGTAG+'；上海博物馆藏冠帽围罩：'+BOGHOOD,
      warning:'现存冠体不包含完整羽饰与前垂珠串；冻结初稿的贵妇年龄、大都地点及完整冠饰不可当作该出土实物的已知信息。'
    },
    'HL-YUAN-AC-0005':{
      title:'元代妇女包髻（地域服饰参照）',
      brief:'元代文学有“包髻团衫”的服饰记述，考古服饰研究亦指出北方地区所见包髻与南方冠饰有差异。画面为一位无名妇女以布裹髻的艺术复原。',
      src:'故宫博物院《大同辽墓壁画人物服饰再析》末节金元比较及所引元代散曲：'+HAIR,
      warning:'包髻不能作为所有“汉人妇女”的统一发式；冻结初稿的银簪、三十岁及大都地点没有对应单件实物证据。'
    },
    'HL-YUAN-AC-0008':{
      title:'元代后妃罟罟冠珠饰（后像参照）',
      brief:'台北故宫《元代后半身像》可参照后妃罟罟冠上的珍珠、宝石与羽饰。此图仅展示冠饰和半身服装，不指定某位皇后。',
      src:'国立故宫博物院《元代后半身像》册：'+EMPRESS,
      warning:'冻结初稿的几颗巨大顶珠、珠串垂至眉前和特定年龄均不能由该册一概证实；画像为半身，不能补作整套全身礼服实证。'
    },
    'HL-YUAN-CO-0001':{
      title:'元代男子辫线袄（宫廷出猎参照）',
      brief:'《元史》记辫线袄如窄袖衫，腰作辫线细褶；《元世祖出猎图》提供宫廷出猎人物图像参照。画面为一名无名骑从的服饰艺术复原。',
      src:'《元史》卷七十八《舆服志》：'+YS+'；国立故宫博物院《元世祖出猎图》：'+HUNT,
      warning:'冻结初稿的珠顶钹笠、精确婆焦发式与整套皮靴革带不能推作所有蒙古贵族的统一装束，人物也非已考定的原画具名者。'
    },
    'HL-YUAN-CO-0002':{
      title:'元代贵妇罟罟冠（半身艺术复原）',
      brief:'依据元代贵族妇女罟罟冠出土件与元后半身像，表现高冠、帽围罩和上身织物。人物为无名贵妇的艺术复原。',
      src:'内蒙古博物院藏罟罟冠（上海博物馆展品）：'+BOGTAG+'；国立故宫博物院《元代后半身像》：'+EMPRESS,
      warning:'元后肖像不等于所有贵妇的同一礼服；画像为半身，冻结初稿的曳地长袍、束带和皮靴不可据此确证。'
    },
    'HL-YUAN-CO-0005':{
      title:'元代贵妇罟罟冠与冠帽围罩（艺术复原）',
      brief:'以元代罟罟冠高冠主体与织金冠帽围罩为两件实物参照，表现一位无名贵妇的冠服半身像；具体搭配为艺术复原。',
      src:'内蒙古博物院藏罟罟冠（上海博物馆展品）：'+BOGTAG+'；上海博物馆藏纳石失冠帽围罩：'+BOGHOOD,
      warning:'两件馆藏实物不是已证实同一人的一整套冠服；冻结初稿的羽珠、全身长袍及皮靴组合没有对应成套实物证据。'
    },
    'HL-YUAN-CO-0006':{
      title:'元代官员公服（大袖持笏）',
      brief:'《元史·舆服志》载百官公服为罗质、大袖、盘领、右衽，另载漆纱幞头、牙或木笏与皂皮靴。画面为无名官员朝会着装。',
      src:'《元史》卷七十八《舆服志》“百官公服”：'+YS,
      warning:'冻结初稿写“窄袖公服”，与《元史》明确的“大袖”冲突；无名人物的族属、品级与容貌不可由服制推定。'
    },
    'HL-YUAN-CO-0008':{
      title:'元代杂剧官角伶人（广胜寺壁画参照）',
      brief:'山西广胜寺水神庙元代壁画题记“大行散乐忠都秀在此作场”，呈戏班舞台亮相。图像取一名扮官角伶人的表演瞬间，不判定演员本人的性别。',
      src:'广胜寺水神庙元代杂剧壁画及题记说明：'+STAGE,
      warning:'冻结初稿把官角服装直接当作男演员身份，并加折扇；壁画服装表示戏中角色，演员性别和折扇道具均不得据此坐实。'
    },
    'HL-YUAN-CO-0012':{
      title:'元代妇女包髻与裙装（地域艺术复原）',
      brief:'参考元代“包髻团衫”文字与北方元墓女服的研究，画一位无名妇女穿着日常裙装；衣饰组合仅作地域性艺术复原。',
      src:'故宫博物院《大同辽墓壁画人物服饰再析》金元女服比较：'+HAIR,
      warning:'冻结初稿的“汉人”、右衽短袄与固定大都地点并非包髻形象可直接证明的身份和装束，不能推广为元代通式。'
    },
    'HL-YUAN-CO-0014':{
      title:'元代宫廷近侍骑从（怯薛身份待考）',
      brief:'《元世祖出猎图》可参照宫廷出猎近侍骑从；《元史》列怯薛人员服色限制例外。画中无名骑从的具体职属不作实定。',
      src:'国立故宫博物院《元世祖出猎图》：'+HUNT+'；《元史》卷七十八《舆服志》：'+YS,
      warning:'冻结初稿把钹笠、质孙辫线袄、弯刀和“前期怯薛”合成固定制服；现有图文不足以确认该整套组合或画中人的怯薛身份。'
    },
    'HL-YUAN-CO-0032':{
      title:'元代女伶扮官角（忠都秀壁画参照）',
      brief:'广胜寺水神庙《大行散乐忠都秀在此作场》壁画中央角色为女伶着男装。画面聚焦舞台亮相的一刻，人物衣貌为壁画参照的艺术重建。',
      src:'广胜寺水神庙元代杂剧壁画及题记说明：'+STAGE,
      warning:'冻结初稿依据此壁画画高花髻、长裙、执团扇的女演员，与中央人物扮男装官角的图像不合；勿混淆演员本人和戏中角色。'
    },
    'HL-YUAN-CO-0033':{
      title:'元代江南书画家（无名艺术复原）',
      brief:'《元史》赵孟頫传记书画活动，足以提供元代文士作书画的历史参照。画面为无名江南文士在案前执笔的一刻，不冒认赵孟頫肖像。',
      src:'《元史》卷一七二·赵孟頫传：'+ZHAO,
      warning:'赵孟頫传不证明所有江南书画家都戴方巾、着宽袖道袍或留特定长须；冻结初稿的人物外貌与衣饰组合为艺术设定。'
    },
    'HL-YUAN-CO-0034':{
      title:'元代全真道士（道观艺术复原）',
      brief:'《长春真人西游记》记全真道士与道观活动。画面取一位无名道士在观中整理经卷的艺术场景，不指认为丘处机或其弟子。',
      src:'李志常《长春真人西游记》卷上：'+QIU,
      warning:'原文不提供冻结初稿的混元巾、青色道袍、云履与拂尘整套服饰，也未记录这名无名道士整理经卷的具体事件。'
    },
    'HL-YUAN-CO-0039':{
      title:'元代女侍备酒（朔州元墓壁画参照）',
      brief:'山西朔州官地元代墓《备酒图》有四名女侍持酒具，其中一人双手捧匜。画面只取此一人捧匜前行的瞬间。',
      src:'山西省考古研究所等官地元墓发掘资料：中国社会科学网转载 '+WINE,
      warning:'冻结初稿把人物定为“大都十七岁富户婢女”没有该墓依据；同墓《奉茶图》为男侍，不得把此女侍改作奉茶。'
    },
    'HL-YUAN-CO-0041':{
      title:'元代出猎持鹰人（绘画参照）',
      brief:'《元世祖出猎图》绘宫廷出猎与鹰，画面表现一位无名随骑者臂架猎鹰的一刻；具体鹰种与职官不作实定。',
      src:'国立故宫博物院《元世祖出猎图》馆藏条目：'+HUNT,
      warning:'冻结初稿把猎鹰指定为海东青、置于左臂，并认定人物来自鹰坊；该画馆藏资料只确认“鹰”主题，不证鹰种、持鹰手或个人任职。'
    },
    'HL-YUAN-CO-0046':{
      title:'元代后妃冠服（质孙服归属待考）',
      brief:'《元代后半身像》可参照后妃罟罟冠及上身织金衣；《元史》分别记天子与百官质孙。此图仅作无名后妃半身冠服艺术复原。',
      src:'国立故宫博物院《元代后半身像》：'+EMPRESS+'；《元史》卷七十八《舆服志》：'+YS,
      warning:'不能从《元代后半身像》认定某幅即“皇后质孙服”；画像不见腰带、靴及全身裙袍，冻结初稿的整套服装不可当作实证。'
    },
    'HL-YUAN-FA-0002':{
      title:'元代宫廷男子个体肖像（艺术范型）',
      brief:'参考《元代帝半身像》的肖像表现方式，画一位无名元代宫廷男子。此为单个人物的艺术范型，不表示任何族群的统一容貌。',
      src:'国立故宫博物院《元代帝半身像》册：'+EMPEROR,
      warning:'冻结初稿将宽脸、高颧骨、细长眼、短须推作“蒙古男子容貌范型”；皇室肖像不能证明全体蒙古男子共同面相或人物具体身份。'
    },
    'HL-YUAN-FA-0004':{
      title:'元代江南文士个体肖像（艺术范型）',
      brief:'以元代文士书画活动为背景，画一位无名江南读书人的半身艺术肖像；人物容貌、神情与衣帽均为非具名创作。',
      src:'《元史》卷一七二·赵孟頫传（仅证文士书画活动）：'+ZHAO,
      warning:'冻结初稿的长窄脸、细眉、长须及胸与“淡泊”神情没有构成江南文士群体面相的史料依据，不得冒认具名文士。'
    },
    'HL-YUAN-FA-0007':{
      title:'元代妇女个体肖像（艺术范型）',
      brief:'参照元代北方妇女包髻与服装的地域性记述，画一位无名妇女半身像。面部特征和具体族属均不作历史类型判断。',
      src:'故宫博物院《大同辽墓壁画人物服饰再析》金元女服比较：'+HAIR,
      warning:'冻结初稿把鹅蛋脸、细眉、小口当作“汉人妇女容貌范型”；地域服饰材料不支持族群脸型或所有元代妇女的统一样貌。'
    }
  };
  const previous=window.applyJintaiSourceCorrection;
  const marker='以下为冻结原提示词（含待校正细节，仅供追溯）：\n';
  window.applyJintaiSourceCorrection=function(record){
    if(previous)record=previous(record)||record;
    if(!record||!Object.prototype.hasOwnProperty.call(corrections,record.id))return record;
    const change=corrections[record.id];
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenTitle'))record._frozenTitle=record.title;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenBrief'))record._frozenBrief=record.brief;
    if(!Object.prototype.hasOwnProperty.call(record,'_frozenSrc'))record._frozenSrc=record.src;
    record.title=change.title;
    record.brief=change.brief+' 史料警示：'+change.warning;
    record.anchor=record.brief;
    record.src=change.src;
    record.correction_note=change.warning;
    record._sourceWarning=change.warning;
    record.review_status='史料核对后展示校正；人物及场景为艺术复原，冻结原提示词留存';
    for(const view of record.variants||[]){
      if(view._hlYuan20261205Applied||typeof view.prompt!=='string')continue;
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt;
      view.prompt='史料警示：'+change.warning+'\n\n'+marker+view._frozenPrompt;
      view._hlYuan20261205Applied=true;
    }
    return record;
  };
})();
