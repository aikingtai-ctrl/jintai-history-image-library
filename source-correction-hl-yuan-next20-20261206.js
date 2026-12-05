/* Display-only source qualifications for the next 20 frozen HL-YUAN records. */
(()=>{
  const YS78='https://zh.wikisource.org/wiki/元史/卷078';
  const YS87='https://zh.wikisource.org/wiki/元史/卷087';
  const YS91='https://zh.wikisource.org/wiki/元史/卷091';
  const YS94='https://zh.wikisource.org/wiki/元史/卷094';
  const YS98='https://zh.wikisource.org/wiki/元史/卷098';
  const YS101='https://zh.wikisource.org/wiki/元史/卷101';
  const YS125='https://zh.wikisource.org/wiki/元史/卷125';
  const MENG='https://zh.wikisource.org/wiki/蒙韃備錄';
  const HEI='https://zh.wikisource.org/wiki/黑韃事略';
  const HUNT='https://digitalarchive.npm.gov.tw/Collection/Detail/745?dep=P';
  const BELT='https://www.metmuseum.org/exhibitions/listings/2010/khubilai-khan';
  const BOOT='https://www.chinasilkmuseum.com/zggd/info_21.aspx?itemid=1864';
  const YUANMURAL='https://www.shanghaimuseum.net/resource/museum_files/show_files/20180301114418736/pbsh_2.html';
  const TANG='https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/5?dep=P&mode=full';
  const ABBOT='https://www.metmuseum.org/art/collection/search/37971';
  const GELUK='https://rubinmuseum.org/what-is-the-geluk-tradition/';
  const FARM='https://zh.wikisource.org/wiki/王禎農書/卷二';
  const STONE='https://qzmuseum.orgcc.com/works/v15620.html';
  const corrections={
    'HL-YUAN-AC-0001':{
      title:'蒙古男子剃发留三搭头（宋人记述参照）',
      brief:'南宋赵珙记蒙古人剃“婆焦”，囟门留短发，两侧小角垂肩。画面聚焦无名男子的头部与肩部；作为元代形象只能作谨慎的沿用参照。',
      src:'赵珙《蒙鞑备录》“风俗”：'+MENG,
      warning:'原文未说前额一撮垂至眉、两条辫垂于耳后，也未给人物大都、青年或统一面相；宋人所见不可直接视为元代全体男子发式。'
    },
    'HL-YUAN-AC-0006':{
      title:'元代革带与带饰（组合艺术复原）',
      brief:'元代宫廷实物展含皮革带、金带銙和玉带钩。画面聚焦无名佩带者的腰部，带饰组合为艺术复原。',
      src:'大都会艺术博物馆《忽必烈的世界》展品说明：'+BELT+'；《元史》卷七十八“舆服志”：'+YS78,
      warning:'实物证据不证明普通武士都用金银带銙，也未证小刀、火镰袋、荷包在同一革带上的固定排列；“蹀躞带”不可由零散带銙直接复原。'
    },
    'HL-YUAN-AC-0007':{
      title:'蒙古男子冬帽（形制艺术复原）',
      brief:'南宋《黑鞑事略》只记蒙古人冬帽夏笠。画面表现无名男子戴朴素冬帽的头肩肖像，材质与边缘做法仅为艺术复原。',
      src:'彭大雅、徐霆《黑鞑事略》“其冠”：'+HEI,
      warning:'原文未记圆顶羊皮、可翻护耳和红缨的固定组合，亦未证实牧民身份、三十五岁或帽下必露婆焦发辫。'
    },
    'HL-YUAN-AC-0009':{
      title:'元代女子发髻（元墓壁画参照）',
      brief:'上海博物馆展有阳泉东村元墓夫妻与侍女壁画。以其中一位无名女子的发髻作时代参照，头饰与族属保持审慎。',
      src:'上海博物馆、山西博物院元墓壁画展：'+YUANMURAL+'；故宫《唐人宫乐图》时代鉴定：'+TANG,
      warning:'“高髻插角梳、银簪、额贴花钿”的整套组合未由该元墓证实；《唐人宫乐图》曾误题元人、现据服饰定为晚唐，不可借其梳饰作元代证据。'
    },
    'HL-YUAN-AC-0010':{
      title:'元代藏传僧人头部（无帽肖像参照）',
      brief:'约1350年藏传佛教噶举派上师画像展示剃发、法衣和僧人肖像形式。画面只作一位无名僧人头肩艺术复原。',
      src:'大都会艺术博物馆约1350年《上师传承像》：'+ABBOT,
      warning:'该元代实物不支持“红色尖顶僧帽、两侧护耳”为所有藏传僧人的统一帽制，也不能据此指定大都与四十岁。'
    },
    'HL-YUAN-AC-0011':{
      title:'蒙元皮靴与织金靴套（足部参照）',
      brief:'中国丝绸博物馆藏蒙元纳石失靴套，馆方指出其穿在蒙古传统皮靴外。画面改以靴与靴套的足部近景表现。',
      src:'中国丝绸博物馆《蒙元纳石失靴套》：'+BOOT+'；故宫《元世祖出猎图》：'+HUNT,
      warning:'该出土件是丝质靴套，不是皮靴；膝高、翘尖和贴皮缝线不能由它一并证明。冻结提示要求“腰部以上半身”却展示膝下靴子，构图自相矛盾。'
    },
    'HL-YUAN-CO-0003':{
      title:'元代百官公服（无名官员）',
      brief:'《元史·舆服志》载百官公服为大袖、盘领、右衽，配漆纱幞头、笏与皂皮靴。画一名无名官员朝会持笏。',
      src:'《元史》卷七十八“百官公服”：'+YS78,
      warning:'公服形制不证明着装者必为汉人；“承宋制”、特定紫或绿袍、年龄长须和腰带銙样式不应当作该官员的已证信息。'
    },
    'HL-YUAN-CO-0004':{
      title:'元代出猎持弓骑从（绘画参照）',
      brief:'刘贯道1280年《元世祖出猎图》有随从骑马持弓。画面只取一位无名骑从引弓的一刻，甲帽为画中可见形式的艺术参照。',
      src:'故宫刘贯道《元世祖出猎图》及1280年款识：'+HUNT,
      warning:'原提示把婆焦、钹笠、毛织短袍、箭箙、弯刀叠成蒙古武士定式；“钵笠”亦非《元史》所用帽名，且天子冠饰不可下推普通武士。'
    },
    'HL-YUAN-CO-0007':{
      title:'元代商贾与驼队（族属未定）',
      brief:'《元史》有商税制度，刘贯道元代画卷绘远处驼队。画面取一名无名商贾在驼队旁交接货物，不以容貌判断族属。',
      src:'《元史》卷九十四“商税”：'+YS94+'；故宫《元世祖出猎图》驼队：'+HUNT,
      warning:'“色目”包含不同来源人群，不能用高鼻深目、络腮须、白头巾、翻领锦袍或算盘组成统一的色目商人形象；画中商贾族属未考。'
    },
    'HL-YUAN-CO-0009':{
      title:'元代农夫扶犁耕田（农书参照）',
      brief:'元人王祯《农书》论牛耕与犁具。画面取一位无名农夫扶犁翻土的单一劳动瞬间。',
      src:'王祯《农书》卷二“垦耕篇”：'+FARM,
      warning:'冻结提示既写扶犁又写双手自然垂于身侧，动作互相冲突；大都、三十五岁、裹巾和草鞋不是《农书》对这位无名农夫的记载。'
    },
    'HL-YUAN-CO-0010':{
      title:'元代驿站站户备马（站赤制度参照）',
      brief:'《元史·兵志》记站户与陆路驿马。画面取站户在驿舍前牵马备换的一刻。',
      src:'《元史》卷一百零一“站赤”：'+YS101,
      warning:'金字圆符在原传属军务急用的信物，不能画为普通站户的日常身份证牌；毡帽短袍、具体年龄及大都站点亦未由史料限定。'
    },
    'HL-YUAN-CO-0011':{
      title:'元代藏传僧人（无帽法衣参照）',
      brief:'约1350年噶举派上师画像提供元代藏传佛教僧人形象参照。画面为一名无名僧人立于寺院内的艺术复原。',
      src:'大都会艺术博物馆《上师传承像》：'+ABBOT+'；鲁宾喜马拉雅艺术博物馆格鲁派年代说明：'+GELUK,
      warning:'冻结提示的黄色僧帽易误套宗喀巴所创、14世纪末至15世纪初才形成的格鲁派“黄帽”标识；不能泛化到元代僧人，靴与念珠组合亦无该图实证。'
    },
    'HL-YUAN-CO-0015':{
      title:'元代儒户读书人（户籍身份艺术复原）',
      brief:'《元史》高智耀传记儒户免役与识别文书。画面只取一名无名读书人在案前读书，不以衣帽作户籍证明。',
      src:'《元史》卷一百二十五“高智耀传”：'+YS125,
      warning:'儒户是户籍身份，不能由“东坡巾、宽袖袍、持书”直接看出；冻结初稿的精确年代、大都与四十五岁均未对应具名人物。'
    },
    'HL-YUAN-CO-0020':{
      title:'元代驿传使者交接文书（站赤参照）',
      brief:'《元史》记驿传使者凭铺马圣旨使用驿马。画面取一位无名使者在站中交接文书的瞬间。',
      src:'《元史》卷一百零一“站赤”：'+YS101,
      warning:'原文区分站户、驿官和传令使者，冻结提示的“驿卒持圆牌”混合不同身份；金字圆符并非每名驿卒的日常挂件。'
    },
    'HL-YUAN-CO-0024':{
      title:'元代达鲁花赤在路府阅牍（职官参照）',
      brief:'《元史·百官志》记各路总管府设达鲁花赤。画面取一位无名达鲁花赤在府署阅牍的艺术场景。',
      src:'《元史》卷九十一“诸路总管府”：'+YS91+'；卷七十八“天子质孙”：'+YS78,
      warning:'珠顶钹笠与织金袍不能因达鲁花赤官职一概套用；《元史》所载宝顶金凤钹笠属于天子质孙，不是路府官员固定制服。'
    },
    'HL-YUAN-CO-0025':{
      title:'元代汉军万户受符（兵制参照）',
      brief:'《元史·兵志》载万户统军、佩金虎符；汉军为征发中原民组成。画面取一位无名汉军万户在军帐前接金虎符的一刻。',
      src:'《元史》卷九十八“兵制”：'+YS98,
      warning:'万户身份不能由铁盔缨、铁札甲、红战袍和令旗的组合识别；原提示中的整套装备与脸貌不是《兵志》规定的汉军万户制服。'
    },
    'HL-YUAN-CO-0026':{
      title:'元代探马赤军骑兵（兵制艺术复原）',
      brief:'《元史·兵志》记探马赤军由诸部族组成。画面取一位无名骑兵策马巡行，具体衣甲采用谨慎的时代艺术复原。',
      src:'《元史》卷九十八“兵制”：'+YS98,
      warning:'探马赤并非固定蒙古族形貌或“婆焦发式、皮盔皮甲、复合弓、弯刀”的统一制服；原提示的大都地点也无对应史证。'
    },
    'HL-YUAN-CO-0030':{
      title:'元代蒙古国子学教授（讲堂艺术复原）',
      brief:'《元史·百官志》记蒙古国子学设教授二员；汉人国子学则设博士、助教。画面取无名教授在讲堂指读书卷的一刻。',
      src:'《元史》卷八十七“蒙古国子学及国子学”：'+YS87,
      warning:'冻结标题“国子监教授”混合两个学官系统，不能作为汉人国子学的确定官名；东坡巾、素罗袍与长须亦非教授专属制服。'
    },
    'HL-YUAN-CO-0035':{
      title:'元代泉州景教石刻前的人物（身份待考）',
      brief:'泉州博物馆藏元代景教墓碑，刻莲花与十字架。画面只取一名无名人物在碑前观察纹饰的瞬间。',
      src:'泉州博物馆元代《景教墓碑》藏品：'+STONE,
      warning:'元代景教墓碑只能证明该信仰与石刻图案存在，不能以高鼻深目、圆帽翻领或胸佩十字铜饰认定无名人物必为景教信徒。'
    },
    'HL-YUAN-CO-0037':{
      title:'元代两淮盐户煮卤（盐法参照）',
      brief:'《元史·盐法》明确两淮海盐经煮海而成。画面取两淮海滨一位无名灶户守灶煮卤的一刻。',
      src:'《元史》卷九十四“盐法·两淮”：'+YS94,
      warning:'原提示把两淮泛称江南，并将赤足、敞怀、木耙与黝黑肤色列为盐户定式；这些外观未由《盐法》证明，应表现有史证的煮卤工序。'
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
      if(view._hlYuanNext20Applied||typeof view.prompt!=='string')continue;
      if(!Object.prototype.hasOwnProperty.call(view,'_frozenPrompt'))view._frozenPrompt=view.prompt;
      view.prompt='史料警示：'+change.warning+'\n\n'+marker+view._frozenPrompt;
      view._hlYuanNext20Applied=true;
    }
    return record;
  };
})();
