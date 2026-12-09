/* Display corrections for 36 pending items and 517 accepted historical reconstructions. Frozen prompts remain evidence. */
(()=>{
  const corrections=Object.create(null);
  const selectedExternalSha=Object.freeze({"HL-SHANG-AC-0001":"6f16b611f5a775f4ec709c646080fd97f9deb9b7566d6a6c7086557211f1d88f","HL-SHANG-AR-0001":"75d5591735f8e2935e61bf21f8a91c19db38e13f52d8a8209adfdaf3c0ca9791","HL-SHANG-AR-0002":"284ee694c829671eb994677ae31ee0ac99afd4a8c95843921ae66c665479a22c","HL-SHANG-AR-0003":"f1a6abb9635bd050f2464815d11b460cca613bc002f908382844bbf701772b66","HL-SHANG-AR-0005":"a9298d66ac829070d716bb9df810f2d9511bb314bc4d4f5fb4d46bbd8787b440","HL-SHANG-AR-0006":"d4662b4e196b37b2177ae3eb08c509e4512ad141618c3301a6a2da23a4024f1f","HL-SHANG-AR-0007":"493f21539d53243b5da7385efacf72a22b3c3f0a3bbf0a45669a41f5cd3627b9","HL-SHANG-AR-0008":"45276d1de670510d5d6978d791c0f28d1057550e9d80af2364feb0a3e1e965af","HL-SHANG-AR-0009":"3ac87315ddf8f2eee53ddb59b2891f6afb5af3c8e5cf7db0784cbec59f381919","HL-SHANG-AR-0010":"a815b5d146fe5dab4286aa6b3661b51b6b987167c51a0b63e18e3b41941fb47c","HL-SHANG-AR-0011":"d7183ffec583e829f89c380cd5c4c45f9b879c41c779f83694266617c3253a11","HL-SHANG-AR-0012":"04a1e7de9844e5472c211b8bedeb46583391c9001b0bc062b968c81da072a972","HL-SHANG-AR-0013":"79c1c5bf2b5b8b71d76b1caf95708e734842b7b0a3ba4436b472ac1e2f93b0c4","HL-SHANG-AR-0015":"3859549ddf2cd1745792011655b30284f7af549bac9d7aae1cc047a9312b1eba","HL-SHANG-AR-0016":"a449e96fef8d81a10341d45493621ef117932a954caab741444b72c34d285e94","HL-SHANG-AR-0017":"b9b75605014a5f664501c652644ccde981746c6ca39c1d7f3a508e2ef3f5ab78","HL-SHANG-CO-0001":"5f4f21bb5ce9d94c0b11083b94a435b8df258016f3528ad50b6c320a4e9a984f","HL-SHANG-CO-0002":"40e3d5f6a2712be97f84c73d784f9dad4fe26a61857eb44d36d903c5898de0c4","HL-SHANG-CO-0003":"433df9cf99479129746cbdcfb9f8cce3c98de98f051c7348bd3ad7484d8c0014","HL-SHANG-CO-0004":"e7f5c0e7ead5a9115cac27dae72a3efba5f1976ae748b07763959925bb70820a","HL-SHANG-CO-0005":"b2a48bf311a5747b16d0c09268830fdb4a37e4a74fd238ba6222edd2bc675b83","HL-SHANG-FA-0001":"d73b3f60365fadcb8073120d3736c389b35bfdd211d4b9288c94fac77c749f4b","HL-SHANG-LS-0001":"1eeced552eb9f971c3054ac52c4e1766c7d2a91944a3223e6fa160d9b0c55814","HL-SHANG-PR-0001":"523d07862a683a4bae8dabd386d39bd4fc203c969045288e8b9418d5df16b9dc","HL-SHANG-SC-0001":"7a7b11e4487c50008add7d9f6c8b02c4739da1d1ad7526636cbd7d7b78654b5a","HL-SHANG-SC-0002":"8506732d4bb2fb859a4bc99a79906cba2f42af9c7928f86781369a5adc471ad5","HL-SHANG-SC-0003":"0a1e98819ec98cd668b5c386c81f6a434386f5cd79f52319667b005cf1dadd93","HL-SHANG-SC-0004":"ca324625eb776dad1b08e3446cbbcef7b9b0c007df5ee6725093ebc85cb3014e","HL-SHANG-SC-0005":"0b0ac3b5138e24973e0fba1f1f27cedfbb03b40509ed68fe2d80b5e8083942e6","HL-SHANG-SC-0006":"7f88f50ff9351d6b7429be981c632c6a2213c927d56d15fd8ed555d33f60c6c1","HL-SHANG-SC-0007":"6345681971c47749f255513e1ae6c30cf7c9de573e3f94d6a2ebfa5210ad43ac","HL-SHANG-SC-0009":"145e03dbb0f49bbb0d6ea4caed90176fb22d1ae3b0021d0baf5d7f53cf9e0805","HL-SHANG-SC-0010":"33853e47692a74ef5c69b5651a07ebd97e1efb35c3385ee5ece9834e44d4d65d","HL-SHANG-SC-0011":"6813c53eae1fed7b77774f3291c8242808a8b3224e036b8a78b0606aaead72bd","HL-SHANG-SC-0013":"11ed26568c893820939d9293ebb2b31deae25fb817116fa5735a6f0c82752d8c","HL-SHANG-SC-0014":"4b127bd17a87d9dd24604554b96d37c3920dcca0a48ec07b53a089b76bd303a0","HL-SHANG-SC-0015":"9ccf834908dbf7c98550b73e52208916fee91ff33a65fb324e5e4ee3ef46c090","HL-SHANG-SC-0016":"e08d3f5d06f04c89af11fabd37fa1891a16e4ff518cd14a232d8e5bcb911e526","HL-SHANG-SC-0017":"cfb17fbec3222a85c008ff041daaf2294e8769932d90b0223ec75e795fdd3f5a","HL-SHANG-SC-0018":"c6baa0a5a38b34b2c7d20551b75abe7e0f0d243e0d57bbd05bb0702588fd34b9","HL-SHANG-SC-0019":"30952799d2582cd2f7a8220798dcb02c35aabff151010efb3f3e8e1ae7929656","HL-SHANG-SC-0020":"4580a94ff5fe87117b40f43ed9d0feb0e845017bd6a1447f21cdcf819cb862ba","HL-SHANG-SC-0022":"ae64c2d22fc58357a155a9ba1aaf5925952c8056c1744fa78120cd0a1827830a","HL-SHANG-SC-0023":"9df77849c29ef41638c6ad4f21e8cf564c1bc8a09931495b9c01ddded3653943","HL-SHANG-SC-0024":"9bbccc6dc20f436dcd3f531feb2de94c0b0b7522642de070ee4244ebc670cd0d","HL-SHANG-SC-0025":"c5bf7131376723e4c546499ceaf01e963007bb6adac0630a8d8fe643829de657","HL-SHANG-SC-0026":"8eb413464abb4f86c61737ef82482aab09dde7d17b6b40f1bf18a4924da3cfef","HL-SHANG-SC-0027":"8814d4956321a552c39d06f61d2d783392f0a16b3b1fccc6cfbb14de59161794","HL-SHANG-SC-0028":"e513406e9f48df45a8ec65f38e9f4edcd000d1e07a1ad9813e707e1f65eb6e58","HL-SHANG-SC-0029":"bd5a9191625d2c0ebf17c59783c2e5b634d1346b04ed410de5395f240160ac40","HL-SHANG-SC-0030":"5b7eaae64a82938aafadfb9023326de231ba6b08072a2a7e1746880694167a5a","HL-SHANG-SC-0031":"6a7dbbbd2b75669df67885810f5fef3644fa4e4fbc555c8db592b1ae222940a5","HL-SHANG-SC-0032":"db50157cb2b7c8a1e6916b7bba5bcad47fadd53fe907efc89738c66b033ebcd5","HL-SHANG-SC-0033":"5ced75bc61cf24c9452315c0ce749c14f46674aec48f955e2c9c66dceb31d63f","HL-SHANG-SC-0034":"09239e0843679c5fc09cb4cbf4a89709d4bce48dd67f04671f60d143ca40196d","HL-SHANG-SC-0035":"7ac922e9cffc625cf2754a1b919fa24b084ce84142a815778cde93c1d085ceca","HL-SHANG-SC-0036":"40bd9b30c723593155d6e1ca09bdeb3f6cf107367713c48bb60438af0ae3ea8f","HL-SHANG-SC-0037":"9b45002efbffab99eff65234f347bf74a924e4e780ec7c03dd3a55f1664b677c","HL-SHANG-SC-0038":"ee694fe8a7e1145f1bf2a117fae01713b5c45a5a88e1d4fe75b621473ceca4ac","HL-SHANG-SC-0039":"9dff92595d7be2208ecdf42cd89c44f8cdc58655de019c185355029aef682d05","HL-ZHOU-AC-0001":"1d1d5cc00286fa0b36306e4c69fb655b384f1a92f78a28406d7352000d74c9f1","HL-ZHOU-CO-0001":"74dbab65d02487a3d104800691be19bf8d6c772966c15af5b4186e2c0273c6d9","HL-ZHOU-CO-0002":"c761c9097d16a4309f7f96a0c233c4717c1a73026fde9f496e1e5a400e09d23e","HL-ZHOU-CO-0003":"d641742cc5ec8494efb6907f28b00056000f241fe884b2dd3a4a484cac64540c","HL-ZHOU-CO-0004":"3177990d8dcf672d0c49aae8b79ee7621edaa6699e39a4c59a753573e44738d2","HL-ZHOU-CO-0005":"604cfed4a48de7615261fc948a369f365e08707e69827d07e72265ae871a5354"});
  window.JINTAI_GPT_2000_SELECTED_EXTERNAL_SHA=selectedExternalSha;
  function add(id,title,note,sourceUrls){
    corrections[id]={action:'metadata_hold',title,note,sourceUrls};
  }

  const sanxingdui='https://www.sckg.com/dynamics/2898.html';
  const sanxingduiReport='https://www.sckg.com/uploads/soft/20240924/2-240924145943M8.pdf';
  add('HT-N20261104-G008',
      '三星堆铜顶尊跪坐人像（八号坑题名与拼对器号待核）',
      '史实待校正：原题将器物定为八号坑独立铜顶尊跪坐人像。相关构件存在跨坑拼对，需对照发掘器号核定与三号坑条目的关系；旧图与冻结提示词不能作为器物形制证据。',
      [sanxingduiReport,sanxingdui]);
  add('HT-N20261104-G009',
      '三星堆三号坑铜顶尊跪坐人像（拼对器号待核）',
      '史实待校正：原题“顶觚形尊”及其与八号坑条目的独立性待核。应先逐一核对三、八、二号坑出土构件和拼对器号，再确定器形与是否重复；旧图仅为存档预览。',
      [sanxingduiReport,sanxingdui]);
  add('HT-N20261106-G005',
      '三星堆一号青铜神树（金沙太阳神鸟金饰另属金沙遗址）',
      '史实待校正：原题把三星堆青铜神树与金沙遗址出土的太阳神鸟金饰并作三星堆馆藏，出土地与器物归属混淆。两件文物须分开考证；旧图仅为存档预览。',
      ['https://www.sxd.cn/relics/','https://www.jinshasitemuseum.com/info/4256']);
  add('HT-N20261108-G005',
      '三星堆跨坑拼合青铜神坛（研究性复原）',
      '史实待校正：原题称青铜神坛整体出土于三号坑。现有展陈涉及多个祭祀坑构件的跨坑拼合，层次、器号与复原范围须据发掘资料复核；旧图不是实物原貌。',
      [sanxingdui,sanxingduiReport]);

  const yanshi='https://www.ecsponline.com/yz/B62FF98C046A14E21BC352866B118A736000.pdf';
  const yanshiBase='偃师商城宫城一号基址（东厨解释）';
  const yanshiSuffix=['','·新建落成态','·岁月苍古态','·营造木作态','·殿堂内景态','·春晓烟雨态','·盛夏林荫态','·金秋霜林态','·瑞雪霁月态','·盛典仪仗态','·月夜灯火态'];
  for(let i=0;i<yanshiSuffix.length;i++){
    add(`AR-20261020-${String(45+i).padStart(4,'0')}`,
        yanshiBase+yanshiSuffix[i],
        '史实待校正：考古研究将一号基址解释为宫城附属东厨，原题“宫殿四合院与石砌排水渠”不能直接归于该基址。屋顶、室内陈设及季节仪仗场景均属待证复原；旧图仅为存档预览。',
        [yanshi]);
  }

  const zhengzhou='https://ytsc.rootinhenan.gov.cn/sitesources/ytsc/page_pc/hnly/fjms/article19a0ee466c5c4b03911887c824ace1cd.html';
  const zhengzhouBase='郑州商城内城大型夯土建筑基址（原题 C8G1 编号待核）';
  const zhengzhouSuffix=['','·新建落成态','·岁月苍古态','·营造木作态','·殿堂内景态','·春晓烟雨态','·盛夏林荫态','·金秋霜林态'];
  for(let i=0;i<zhengzhouSuffix.length;i++){
    add(`AR-20261020-${String(56+i).padStart(4,'0')}`,
        zhengzhouBase+zhengzhouSuffix[i],
        '史实待校正：原题“C8G1”与正文所述逾六十米、双排柱槽的大型基址编号未核实；公开资料论及十五号建筑及“四阿重屋”复原，但不能据此直接断言 C8G1 与 C8F15/C8G15 同号。斗拱、瓦脊与室内陈设亦须另证；旧图仅为存档预览。',
        [zhengzhou]);
  }

  const yinBenji='https://zh.wikisource.org/zh-hant/%E5%8F%B2%E8%A8%98/%E5%8D%B7003';
  const zuYiMuseum='https://www.dpm.org.cn/lemmas/241084.html';
  for(const [id,title] of [
    ['JT-HF-XIANQIN-EMP-12004','祖乙·商朝（迁都地望与世系待核）'],
    ['JT-HF-XIANQIN-EMP-15001','祖乙（另一条目）·商朝（迁都地望与世系待核）']
  ]){
    add(id,title,
        '史实待校正：冻结提示词将祖乙迁都于耿及亲属世系写成定论；传世文献有迁邢、迁耿等不同记载，卜辞世系研究亦须另核。旧 JPEG 宫阙造型仅为存档预览，不能用作商代参考。',
        [yinBenji,zuYiMuseum]);
  }
  add('JT-HF-XIANQIN-EMP-14015','雍己·商朝（冻结提示词私名待核）',
      '史实待校正：冻结提示词将雍己写作“名密”，与太戊私名混淆；应先校订私名与甲骨世系。旧 JPEG 仅为存档预览。',
      [yinBenji,'https://www11.ihp.sinica.edu.tw/storage/w2_file/4799kWFdPGv.pdf']);
  for(const [id,title] of [
    ['JT-HF-XIANQIN-EMP-15008','小辛（另一条目）·商朝（在位评价待核）'],
    ['JT-HF-XIANQIN-EMP-17002','商王小辛·商朝（在位评价待核）']
  ]){
    add(id,title,
        '史实待校正：冻结提示词称小辛在位时承平或盛世；《史记·殷本纪》记“殷复衰”，不应把太平朝会当作可证场景。旧 JPEG 仅为存档预览。',
        [yinBenji]);
  }
  add('JT-HF-XIANQIN-EMP-15012','祖甲（另一条目）·商朝（史传评价分歧待核）',
      '史实待校正：冻结提示词将祖甲的祭制改革与“盛王”评价并作定论；《史记》与卜辞研究的评价路径不同，应标明史料分歧后再生成。旧 JPEG 仅为存档预览。',
      [yinBenji,'https://www11.ihp.sinica.edu.tw/storage/w2_file/2840jzRVfUI.pdf']);

  add("HT-N20261029-G026", "郑州书院街贵族墓地金覆面（馆藏归属待核）", "史实待校正：金覆面在郑州商都遗址博物院展出；原题直接归为河南博物院馆藏缺少依据。人物、墓葬陈设与配套场景不能按旧 JPG 或冻结提示词当作文物实况。", ["https://wwj.zhengzhou.gov.cn/zsjg/8089872.jhtml"]);
  add("HT-N20261103-G006", "妇好墓跽坐玉人（中国国家博物馆藏）", "史实待校正：原题所述盘辫跽坐玉人与中国国家博物馆藏品记录相符，不能直接称为殷墟博物馆馆藏；镜前理妆场面为旧提示词想象，非出土事实。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202104/t20210416_249761.shtml"]);
  add("HT-N20261103-G008", "三星堆二号坑青铜大立人像（原题坑号待校正）", "史实待校正：青铜大立人像出自三星堆二号祭祀坑，原题写一号坑；衣饰纹样须按文物实物资料核对，旧图不能代替出土器物照片。", ["https://www.sckg.com/dynamics/2976.html"]);
  add("HT-N20261104-G007", "妇好墓玉凤（羽饰用途待证）", "史实待校正：国博列有妇好墓玉凤，原题将其定为圆雕镂空羽饰并归殷墟博物馆，形制、用途和馆藏归属混写；应按藏品记录逐项核对。", ["https://www.chnmuseum.cn/portals/0/web/zt/nmcinthesky/test/wwlist.html"]);
  add("HT-N20261105-G007", "妇好墓玉鹿（具体器形与馆藏待核）", "史实待校正：原题同时写透雕、双面圆雕和奔行造型，具体对应玉鹿及馆藏锚点尚未核定；旧图仅作存档预览，不能充当文物原貌。", ["https://www.dpm.org.cn/classify_detail/258152.html"]);
  add("HT-W20261029-G015", "新干大洋洲出土青铜器（铜犁形器用途待证）", "史实待校正：原题的侧装铜犁铧及田间使用场景缺少本条器物对应证据；虎形器与神人面具可另据馆藏资料核对，旧图并非出土组合实拍。", ["https://www.xinganbwg.cn/"]);
  add("HT-W20261029D-G085", "苏埠屯亚醜钺与大墓（甲士卤簿待证）", "史实待校正：苏埠屯大墓与亚醜钺有出土依据，但原题的薄姑国甲士卤簿、统一甲胄与仪仗阵列均属推测；两钺现藏馆所不同，不能当作同馆成套展陈。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250877.shtml"]);

  const acceptedCorrections=Object.create(null);
  function accepted(id,note,sourceUrls){acceptedCorrections[id]={note,sourceUrls};}
  accepted('JT-HF-XIANQIN-EMP-15017',
      '帝乙：人物容貌与庭院为推拟；旧 JPEG 的后世冠服、舆图和白石栏杆不能当作商代图像证据。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-EMP-16001',
      '武乙：人物容貌与陶器修补场面为推拟；《史记》所载“射天”属于传世叙事，画面没有将其当作可证事件。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-GEN-13028',
      '妇好：卜辞及墓葬资料证其为武丁配偶并参与祭祀、军事活动。冻结旧提示词误写胡须、长城和铁骑；旧 JPEG 画的是女性，但军装和边塞场景有后世成分。新图为推拟。',
      ['https://capitalmuseum.org.cn/exhibition/195433359fe24960be82c5fad40cd43d','https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/mzyp/fhxz/list1.html']);
  accepted('JT-HF-XIANQIN-GEN-13036',
      '姜尚：按《史记·齐太公世家》作西周建立后的推拟人物场面；渭水遇文王故事发生于西周前，不沿用旧图的长城、铁骑。',
      ['https://zh.wikisource.org/zh-hans/%E5%8F%B2%E8%A8%98/%E5%8D%B7032']);
  accepted('JT-HF-XIANQIN-GEN-20011',
      '雀：卜辞资料可证其名与商王活动相关；旧提示词指定“讨土方”、强弩等细节缺少本条确证，新图只作未指定战事的推拟。',
      ['https://www1.ihp.sinica.edu.tw/Publications/Bulletin/1001/Article/1947']);
  accepted('JT-HF-XIANQIN-OFF-12006',
      '傅说：《史记·殷本纪》载武丁于傅岩得版筑者傅说并举为相；旧提示词的“托孤”、尚书省和后世官服不沿用。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-OFF-12007',
      '微子启：《史记·宋微子世家》记其在商末向太师、少师求策，周公后来封其于宋；新图表现前者，旧提示词的后世官署不沿用。',
      ['https://zh.wikisource.org/zh-hans/%E5%8F%B2%E8%A8%98%E4%B8%89%E5%AE%B6%E8%A8%BB/%E5%AE%8B%E5%BE%AE%E5%AD%90%E4%B8%96%E5%AE%B6']);
  const songShiji='https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7038';
  accepted('JT-HF-XIANQIN-EMP-16002',
      '文丁：《史记·殷本纪》在此作帝太丁；人物与陶作场面为解释性推拟，旧图的后世宫殿、冠服和舆图不是商代证据。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-EMP-17001',
      '盘庚：据《史记·殷本纪》迁徙叙事作推拟场面；旧图的后世宫阙、舆图与冠服不作为商代图像依据。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-EMP-17003',
      '小乙：史传只简述其世系，画面是未指定事件的人物推拟；旧图的后世帝王形制与未证就学故事不沿用。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-OFF-13022',
      '伊尹：据《史记·殷本纪》辅政记载作推拟；冻结提示词误将阿衡写成谥号，并混入宣纸、后世官署与服制。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-OFF-13027',
      '傅说：据《史记·殷本纪》傅险版筑而被武丁举用的传世记载，作任后独立肖像；后世官署与服制不沿用。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-OFF-13031',
      '比干：据《史记》商末劝谏记载，作谏前推拟肖像；不将“谏三日”或具体容貌画成已证事实。',
      [yinBenji,songShiji]);
  accepted('JT-HF-XIANQIN-OFF-15018',
      '微子启：据《史记·宋微子世家》作周公平武庚之乱后受命于宋的解释性场面；冻结旧提示词暗示武王直接封宋不符记载。',
      [songShiji]);
  accepted('JT-HF-XIANQIN-OFF-15021',
      '比干（另一条目）：新图借同批 GPT Image 肖像保持人物一致；旧题“商纣王少”残缺，“少师”是另一人物，具体容貌仍为推拟。',
      [yinBenji,songShiji]);
  const mengziGao='https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E5%91%8A%E5%AD%90%E4%B8%8B';
  const junShi='https://zh.wikisource.org/wiki/%E5%B0%9A%E6%9B%B8/%E5%90%9B%E5%A5%AD';
  const shuoMing='https://zh.wikisource.org/wiki/%E5%B0%9A%E6%9B%B8/%E8%AA%AA%E5%91%BD%E4%B8%8B';
  accepted('JT-HF-XIANQIN-OFF-16003',
      '微子启：据《史记·宋微子世家》作周公平乱后在宋接见殷遗民的推拟场面；旧题“商帝乙长”残缺，已补为“帝乙长子”。',
      [yinBenji,songShiji]);
  accepted('JT-HF-XIANQIN-OFF-16007',
      '胶鬲：依《孟子·告子下》“举于鱼盐之中”作鱼盐劳作场面；旧提示词“助周克商”缺少本条可靠一手依据。',
      [mengziGao]);
  accepted('JT-HF-XIANQIN-OFF-17009',
      '甘盘：《尚书·君奭》将甘盘置于武丁时期；人物及对话为推拟，不把具体授学场面称为考古事实。',
      [junShi]);
  accepted('JT-HF-XIANQIN-OFF-18003',
      '微子启：据《史记·宋微子世家》商末向太师、少师商议去留的叙事作解释性再现，区别宋国时期的另一条目。',
      [songShiji]);
  accepted('JT-HF-XIANQIN-OFF-18008',
      '甘盘：据《尚书·君奭》作武丁时期贤臣的推拟肖像；冻结题名“名相”不是所核原文职衔。',
      [junShi]);
  accepted('JT-HF-XIANQIN-OFF-20004',
      '伊尹：据《史记·殷本纪》“负鼎俎，以滋味说汤”作传世叙事场面；旧题“以鼎俎调”残缺，人物与菜肴均为推拟。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-OFF-20005',
      '仲虺：早商议事场面为推拟；《仲虺之诰》今本篇章有伪古文争议，不把当场撰写、左相头衔及具体生卒年当作确证。',
      [yinBenji,'https://zh.wikisource.org/wiki/%E5%B0%9A%E6%9B%B8/%E4%BB%B2%E8%99%BA%E4%B9%8B%E8%AA%A5']);
  accepted('JT-HF-XIANQIN-OFF-20006',
      '巫咸：据《史记·殷本纪》作太戊时期顾问推拟肖像；冻结提示词的神医及天算医药身份缺少所核史料依据。',
      [yinBenji,junShi]);
  accepted('JT-HF-XIANQIN-OFF-20007',
      '伊陟：据《史记·殷本纪》劝太戊修德的传世叙事作推拟；桑谷异象及伊尹父子关系不作为确证。',
      [yinBenji]);
  accepted('JT-HF-XIANQIN-OFF-20008',
      '巫贤：据《尚书·君奭》作祖乙时期人物推拟；旧题“勤政抚民”及“巫咸之子”未见所核文本直接支持。',
      [junShi]);
  accepted('JT-HF-XIANQIN-OFF-20010',
      '傅说：依据武丁举用傅说与《说命》的传世叙事作工地旁劝说场面；不把当场写出三篇文书画成确证。',
      [yinBenji,shuoMing]);
  accepted('JT-HF-XIANQIN-SCH-18005',
      '箕子：据《史记·宋微子世家》商末劝谏叙事作独处抚弦的推拟场面；不沿用后世官署及未核具体生卒年。',
      [songShiji]);
  accepted('JT-HF-XIANQIN-SCH-20009',
      '甘盘：据《尚书·君奭》作聚落事务的推拟场面；“敦德修政”是旧题的概括，不作为可证具体事件。',
      [junShi]);
  accepted('JT-HF-XIANQIN-SCH-22009',
      '箕子：借同批 GPT Image 肖像保持人物一致，作武王问《洪范》的传世叙事；旧题“大儒哲人”及朝鲜教化场面不沿用。',
      [songShiji,'https://zh.wikisource.org/wiki/%E5%B0%9A%E6%9B%B8/%E6%B4%AA%E7%AF%84']);

  accepted("HL-SHANG-AC-0002", "三星堆二号祭祀坑金面罩青铜人头像的解释性器物图；局部形貌据馆藏说明推拟，非该藏品实拍复制。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.hkpm.org.hk/sc/visit/audio-guide/g8-gazing-at-sanxingdui"]);
  accepted("HL-SHANG-AC-0003", "殷墟小屯 M18 多骨笄发式的解释性重建；人物容貌、具体笄数、服装与发式细节未获考古确证。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://img.dpm.org.cn/Uploads/file/2025/08/18/1755495600IcLMtESpe218986.pdf"]);
  accepted("HL-SHANG-AC-0004", "商代玉玦器物为主体；背景单侧佩戴仅示可能用法，不断言成对佩戴、缺口朝向和身份。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.dpm.org.cn/collection/jade/233848.html"]);
  accepted("HL-SHANG-AC-0005", "商代青铜胄形制的解释性器物图；不添考古未证的青铜身甲或红缨。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.dpm.org.cn/Uploads/pdf/3717/T00011_00.pdf"]);
  accepted("HL-SHANG-AC-0006", "据殷墟妇好墓玉人 M5:372 所见发式作人物推拟，不能沿用原题“商代男子髡发”；入库前须更正页面题名及说明。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://img.dpm.org.cn/Uploads/file/2025/08/18/1755495600IcLMtESpe218986.pdf"]);
  accepted("HL-SHANG-AC-0007", "玉柄形器与玉串饰分开展示，不断言二者原为一组、胸前佩戴或特定礼仪用途。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.dpm.org.cn/classify_detail/258152.html"]);
  accepted("HL-SHANG-AC-0008", "玉鸟与玉鱼为分开陈列的器物形制推拟，不断言原为一条项链或固定组合。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202112/t20211203_252532.shtml", "https://www.dpm.org.cn/collection/jade/233823.html"]);
  accepted("HL-SHANG-AC-0009", "海贝与蚌泡分开作材质、形制对照，不绘制无据的斜挎贝带。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/hb/202202/t20220228_253674.shtml", "https://www.dpm.org.cn/lacquerwares/talk/208597.html"]);
  accepted("HL-SHANG-AC-0012", "弦纹铜镜与骨笄作现代对照陈列，不断言由同一贵族女子同时使用或同墓成组出土。 图像是 GPT Image 根据文本新生成的解释性示意，非馆藏实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202203/t20220322_254498.shtml"]);

  accepted("HL-SHANG-CO-0030", "据殷墟铜胄、戈和残存皮甲作商晚期守卫想象性复原；邑门戍卒职掌、服装与皮甲完整形制未经实证。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/exhibitions/28/", "https://museum.sinica.edu.tw/collection/7/item/11/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4752TLtTVdi.pdf", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33281.shtml"]);
  accepted("HL-SHANG-CO-0036", "据殷墟铜胄、戈及皮甲残件作青年武士想象性复原；盾牌绘色、年龄、容貌及衣装不是确定出土组合。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/exhibitions/28/", "https://museum.sinica.edu.tw/collection/7/item/11/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4752TLtTVdi.pdf", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33281.shtml"]);
  accepted("HL-SHANG-CO-0037", "据殷墟铜胄、戈及皮甲残件作老年武士想象性复原；高龄武士与盾、甲完整形制不作史实断言。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/exhibitions/28/", "https://museum.sinica.edu.tw/collection/7/item/11/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4752TLtTVdi.pdf", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33281.shtml"]);
  accepted("HL-SHANG-CO-0043", "据三星堆青铜大立人像造型作青年礼仪人物想象性复原；祭司身份、青年年龄、真人面容和织物色纹未获考古确证。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.jinshasitemuseum.com/seardetail/3787"]);
  accepted("HL-SHANG-CO-0044", "据三星堆青铜大立人像造型作老年礼仪人物想象性复原；祭司身份、老年年龄、真人面容和织物色纹未获考古确证。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.jinshasitemuseum.com/seardetail/3787"]);

  accepted("HL-SHANG-AC-0010", "殷墟 M1004 出土青铜胄，皮甲与盾已腐朽；旧提示词所述硬立领、成排铜泡与朱绦甲面未获本条商代证据。图中器物均为依据出土类型的解释性新作，分置铜泡不等于甲领原组合。 图像为 GPT Image 原生新作，非旧 JPEG 放大，也非馆藏实拍。", ["https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://museum.ihp.sinica.edu.tw/knowledge-base/item/55/"]);
  accepted("HL-SHANG-AC-0011", "国博妇好墓骨笄证实商晚期有骨制发饰，不能由此确定九岁童子的具体发式、骨环套髻或玉耳环。图中儿童与束发是想象性重建，骨笄另置作器物对照。 图像为 GPT Image 原生新作，非旧 JPEG 放大，也非馆藏实拍。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250893.shtml", "https://www.dpm.org.cn/journal/371023.html?_list=1"]);
  accepted("HL-SHANG-AC-0013", "商晚期骨笄实物可证，但这名老者的年龄、白发、发髻与笄插法均为画面推拟，不把旧提示词中的额带、服色和精确式样当作考古事实。 图像为 GPT Image 原生新作，非旧 JPEG 放大，也非馆藏实拍。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250893.shtml", "https://www.dpm.org.cn/journal/371023.html?_list=1"]);

  accepted("HL-SHANG-CO-0008", "据殷墟田猎刻辞与弓箭遗存作晚商田猎贵族想象性复原；具体服装、容貌和佩饰未经实证。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/exhibitions/205/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4070EtRbrJN.pdf", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml"]);
  accepted("HL-SHANG-CO-0012", "商代音乐与舞的存在有文字和器物线索，但该舞者姿态、衣装和性别均为示意；未沿用旧图中缺证的成套羽具及汉式装束。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.sta.edu.cn/_upload/article/files/89/12/8e41e7a8474f8cf0fa386d39a188/0fea4e22-9b5c-4edf-87f5-de7f6d1c3113.pdf"]);
  accepted("HL-SHANG-CO-0013", "小臣称谓见晚商青铜铭文，人物的形貌、服装与拱手姿态为想象性复原，不对应出土肖像。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html"]);
  accepted("HL-SHANG-CO-0014", "据妇好墓青铜钺与妇好军事活动作匿名女性军事贵族示意；不是妇好肖像，服装和持钺方式未获直接证实。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250870.shtml"]);
  accepted("HL-SHANG-CO-0017", "据晚商协田卜辞与商代石耜作农人示意；耤田礼身份、工具装柄和人物衣装不作确证。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250885.shtml", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250883.shtml"]);

  accepted("HL-SHANG-CO-0032", "据晚商人物玉雕、玉佩和织物线索作青年贵族男子示意；完整衣装、容貌与帽履形制未经考古确证。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml"]);
  accepted("HL-SHANG-CO-0033", "据晚商人物玉雕、玉佩和织物线索作老年贵族男子示意；年龄、完整衣装与帽履形制为推拟。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml"]);
  accepted("HL-SHANG-CO-0034", "贞人称谓和龟腹甲占卜有甲骨材料；青年形貌与衣装为示意，甲面不伪造可读卜辞。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/61/", "https://museum.sinica.edu.tw/resources/item/59/", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0035", "贞人称谓和龟腹甲占卜有甲骨材料；老年形貌与衣装为示意，甲面不伪造可读卜辞。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/61/", "https://museum.sinica.edu.tw/resources/item/59/", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0039", "据殷墟贵妇玉笄、玉头饰与人物玉雕作青年贵族妇女示意；发式与衣装组合未经直接证实。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/collection/7/item/652/", "https://museum.sinica.edu.tw/collection/7/item/650/", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992"]);
  accepted("HL-SHANG-CO-0040", "据殷墟贵妇玉笄、玉头饰与人物玉雕作老年贵族妇女示意；年龄、发式与衣装组合为推拟。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/collection/7/item/652/", "https://museum.sinica.edu.tw/collection/7/item/650/", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992"]);
  accepted("HL-SHANG-CO-0045", "据殷墟田猎刻辞与弓箭遗存作青年田猎贵族示意；容貌、服装和佩饰不是确定出土组合。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/exhibitions/205/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4070EtRbrJN.pdf", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml"]);
  accepted("HL-SHANG-CO-0046", "据殷墟田猎刻辞与弓箭遗存作老年田猎贵族示意；高龄猎者身份、容貌和衣装为推拟。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://museum.sinica.edu.tw/exhibitions/205/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4070EtRbrJN.pdf", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml"]);
  accepted("HL-SHANG-CO-0052", "商代音乐与舞有文物和文字线索；老年舞人年龄、舞姿与衣装均为示意，弃用旧图缺证的成对羽具。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.sta.edu.cn/_upload/article/files/89/12/8e41e7a8474f8cf0fa386d39a188/0fea4e22-9b5c-4edf-87f5-de7f6d1c3113.pdf"]);
  accepted("HL-SHANG-CO-0053", "小臣称谓见晚商青铜铭文；青年小臣的容貌、服装与拱手姿态为想象性复原，不对应出土肖像。 旧 JPG 未作为视觉输入；本图为 GPT Image 根据文字新生成的示意，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html"]);
  accepted("HL-SHANG-CO-0054", "小臣称谓有晚商铭文证据；老年面貌、素衣与拱手姿势为解释性推拟，非出土小臣衣装。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html"]);
  accepted("HL-SHANG-CO-0055", "妇好墓与卜辞证明有女性统兵者及钺的权威意义；本青年女子并非妇好肖像，衣装与持钺姿态为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.dpm.org.cn/classify_detail/258152.html"]);
  accepted("HL-SHANG-CO-0056", "妇好墓与卜辞证明有女性统兵者及钺的权威意义；老年女军事贵族为示意，非妇好晚年肖像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.dpm.org.cn/classify_detail/258152.html"]);
  accepted("HL-SHANG-CO-0061", "甲骨与农具材料支持商代耕作；青年农人的衣装及双齿木耒形态为谨慎重建，非出土完整组合。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36653.shtml", "https://www1.ihp.sinica.edu.tw/Publications/Bulletin/123/Article/571"]);
  accepted("HL-SHANG-CO-0062", "甲骨与农具材料支持商代耕作；老年农人年龄、衣装及木耒形态为谨慎重建。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36653.shtml", "https://www1.ihp.sinica.edu.tw/Publications/Bulletin/123/Article/571"]);
  accepted("HL-SHANG-CO-0069", "商周地域考古有陶网坠等捕鱼线索；洹水青年渔人的衣装及所持渔网为示意，非殷墟定名个体。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chinamuseum.org.cn/detail.html?contentId=3106&id=13", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml"]);
  accepted("HL-SHANG-CO-0070", "商周地域考古有陶网坠等捕鱼线索；洹水老年渔人的年龄、衣装及渔网为示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chinamuseum.org.cn/detail.html?contentId=3106&id=13", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml"]);
  accepted("HL-SHANG-CO-0071", "晚商玉器及磨削工艺有实物和馆方说明；青年玉工的服装、工具握法及具体工序为解释性重建。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.dpm.org.cn/lemmas/239468.html"]);

  accepted("HL-SHANG-CO-0072", "晚商玉器及磨削工艺有实物与馆方说明；老年玉工年龄、服装及工具操作姿势为解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.dpm.org.cn/lemmas/239468.html"]);
  accepted("HL-SHANG-CO-0075", "安阳及他处商代漆器残片支持红黑漆木器；青年漆工形貌、衣装、笔刷和工作姿态为示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0076", "安阳及他处商代漆器残片支持红黑漆木器；老年漆工年龄、衣装、笔刷和工作姿态为示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0081", "鲁北商周制盐作坊与盔形陶器有考古调查依据；青年工人服装和搬运姿态为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf"]);
  accepted("HL-SHANG-CO-0082", "鲁北商周制盐作坊与盔形陶器有考古调查依据；老年工人年龄、服装和搬运姿态为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf"]);
  accepted("HL-SHANG-CO-0090", "晚商玉人和织物痕可参照；贵族男子冬季多层织物与简素皮边外搭为解释性推拟，不是出土全套冬装。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml"]);
  accepted("HL-SHANG-CO-0091", "贞人与龟腹甲有甲骨材料；冬季外层和人物形貌为解释性推拟，龟甲不伪造可读卜辞。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/61/", "https://museum.sinica.edu.tw/resources/item/59/", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0094", "晚商玉笄、玉饰与织物痕可参照；贵族妇女冬季外搭、年龄和发式组合为解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml"]);
  accepted("HL-SHANG-CO-0097", "旧 JPG 的絮棉、厚呢及整套商代冬装形制缺乏依据，不作视觉输入。唯一输入为已验收 #914 GPT Image 原生 PNG；披肩、绑腿等为艺术推拟。", ["https://museum.sinica.edu.tw/exhibitions/205/", "https://www11.ihp.sinica.edu.tw/storage/w2_file/4070EtRbrJN.pdf", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml"]);
  accepted("HL-SHANG-CO-0101", "旧 JPG 的絮棉、厚呢及整套商代冬装形制缺乏依据，不作视觉输入。唯一输入为已验收 #915 GPT Image 原生 PNG；披肩、绑腿等为艺术推拟。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.sta.edu.cn/_upload/article/files/89/12/8e41e7a8474f8cf0fa386d39a188/0fea4e22-9b5c-4edf-87f5-de7f6d1c3113.pdf"]);
  accepted("HL-SHANG-CO-0102", "旧 JPG 的絮棉、厚呢及整套商代冬装形制缺乏依据，不作视觉输入。唯一输入为已验收 #916 GPT Image 原生 PNG；披肩、绑腿等为艺术推拟。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html"]);
  accepted("HL-SHANG-CO-0103", "旧 JPG 的絮棉、厚呢及整套商代冬装形制缺乏依据，不作视觉输入。唯一输入为已验收 #917 GPT Image 原生 PNG；披肩、绑腿等为艺术推拟。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250870.shtml"]);
  accepted("HL-SHANG-CO-0106", "旧 JPG 的絮棉、厚呢及整套商代冬装形制缺乏依据，不作视觉输入。唯一输入为已验收 #918 GPT Image 原生 PNG；披肩、绑腿等为艺术推拟。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250885.shtml", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250883.shtml"]);
  accepted("HL-SHANG-CO-0110", "渔网坠有区域考古依据；本图的渔者、网具组合与冬季衣装是解释性重构。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chinamuseum.org.cn/detail.html?contentId=3106&id=13", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0111", "晚商玉器工艺有实物依据；玉工操作方式、磨石组合和冬季衣装是解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.dpm.org.cn/lemmas/239468.html", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0113", "商代漆器残片支持红漆木器；漆工、笔刷、操作姿态与冬季衣装均为示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0116", "鲁北商周制盐作坊与盔形陶器有考古调查依据；工人冬季衣装和搬运姿态为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0003", "甲骨材料支持晚商贞人与占卜活动；具体五官、年龄、发式及衣装无定像，图为匿名解释性胸像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/125/", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0010", "甲骨研究支持祭祀乐舞；此年轻舞者的五官、发饰和衣装不是出土肖像或固定舞服。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www1.ihp.sinica.edu.tw/Publications/Bulletin/1081/Article/2028", "https://www11.ihp.sinica.edu.tw/storage/w2_file/3643WTGacxg.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0011", "晚商乐器与甲骨音乐材料支持鼓乐活动；此鼓师面貌和服饰均为匿名示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www1.ihp.sinica.edu.tw/storage/publishBookItem/%E7%AC%AC%E4%BA%8C%E8%BC%AF_0208%E5%AE%8B%E9%8E%AE%E8%B1%AA_%E6%91%98%E8%A6%81.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0013", "晚商玉人及纺织材料可参照人物服饰；贵族男子的五官、衣装组合不对应某个考古个体。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0014", "甲骨材料支持贞人称谓；此与 #966 有区别的中年男子胸像不是历史人物定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/125/", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0017", "殷墟骨笄与玉饰有实物依据；该女子五官及双笄组合为解释性推拟，非妇好肖像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0020", "甲骨田猎与作册般鼋铭记载商代射猎；此男子五官及简化弓具组合为匿名示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0024", "甲骨研究支持乐舞；该年轻女子五官、发笄和衣装均为解释性示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www1.ihp.sinica.edu.tw/Publications/Bulletin/1081/Article/2028", "https://www11.ihp.sinica.edu.tw/storage/w2_file/3643WTGacxg.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0025", "青铜铭文支持小臣职称；该男子五官、束发和衣领样式没有个人史料定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);

  accepted("HL-XIA-SC-0116", "旧 JPG 的华饰服装、宏大城门旗帜和祭坛伪文字未获本场考古证据，不作为视觉输入。新图依二里头夯土遗存、陶礼器及玉礼器线索作黄昏聚集示意；具体禳祓祈年仪式、人物动作和供品摆位属于艺术推拟，非遗址实拍或已证祭礼。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230423_5624057.shtml"]);
  accepted("HL-SHANG-FA-0026", "妇好墓和钺证实女性精英军事活动；此人为匿名示意，绝非妇好定像，发饰和衣装为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0029", "商代农业有甲骨及出土材料依据；此农人的五官、发式与衣装没有考古定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www1.ihp.sinica.edu.tw/Publications/Bulletin/123/Article/571", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0031", "殷墟石磬与编磬有实物依据；此磬师面貌、发式与衣装为匿名示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250856.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0033", "渔网坠有区域考古依据；此洹水渔者面貌、束发和网具组合为示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chinamuseum.org.cn/detail.html?contentId=3106&id=13", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0034", "晚商玉器工艺有实物依据；此玉工容貌、工装和玉坯摆放均为解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0036", "商代漆器残片支持髹漆工艺；此漆工容貌、工具与衣装为匿名示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0039", "鲁北商周盐业调查支持盔形陶器；此盐工容貌、服装和搬运器物姿态为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0040", "商代鼓乐有甲骨及馆藏资料依据；此鼓师五官与衣装并非出土人物像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www1.ihp.sinica.edu.tw/storage/publishBookItem/%E7%AC%AC%E4%BA%8C%E8%BC%AF_0208%E5%AE%8B%E9%8E%AE%E8%B1%AA_%E6%91%98%E8%A6%81.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0044", "晚商玉人与纺织材料可参照服饰；青年贵族男子五官与衣装是解释性新作。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0045", "晚商玉人与纺织材料可参照服饰；老年贵族男子五官与发饰是解释性新作。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);

  accepted("HL-SHANG-FA-0088", "商代漆器残片可证髹漆工艺；这名老年工匠的容貌、衣着、工具与具体手势均为解释性新作。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml"]);
  accepted("HL-SHANG-FA-0093", "鲁北商周盐业遗址与盔形陶器有考古依据；青年盐工的脸、衣着和持器姿态均非出土定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.history.sdu.edu.cn/lab/info/1023/2071.htm"]);
  accepted("HL-SHANG-FA-0094", "鲁北商周盐业遗址与盔形陶器有考古依据；老年盐工的脸、发式、衣着和持器姿态均为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.history.sdu.edu.cn/lab/info/1023/2071.htm"]);
  accepted("HL-SHANG-FA-0095", "殷墟甲骨文可见鼓乐资料；这名青年乐师的容貌、衣着与鼓槌为示意，并非出土人物像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www1.ihp.sinica.edu.tw/storage/publishBookItem/%E7%AC%AC%E4%BA%8C%E8%BC%AF_0208%E5%AE%8B%E9%8E%AE%E8%B1%AA_%E6%91%98%E8%A6%81.pdf"]);
  accepted("HL-SHANG-FA-0096", "殷墟甲骨文可见鼓乐资料；这名老年乐师的容貌、发式、衣着与鼓槌为示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www1.ihp.sinica.edu.tw/storage/publishBookItem/%E7%AC%AC%E4%BA%8C%E8%BC%AF_0208%E5%AE%8B%E9%8E%AE%E8%B1%AA_%E6%91%98%E8%A6%81.pdf"]);

  accepted("HL-SHANG-FA-0046", "甲骨材料支持晚商占卜活动；青年贞人的五官、年龄、发式和服装为匿名示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/125/", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0047", "甲骨材料支持晚商占卜活动；老年贞人的五官、年龄、发式和服装为匿名示意。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://museum.sinica.edu.tw/resources/item/125/", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0051", "晚商玉人、骨笄与纺织资料可参照；青年贵族女子面貌和衣饰组合非考古定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0052", "晚商玉人、骨笄与纺织资料可参照；老年贵族女子面貌和衣饰组合非考古定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0057", "甲骨田猎及作册般鼋铭支持贵族射猎；青年猎者面貌与简化衣装为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0058", "甲骨田猎及作册般鼋铭支持贵族射猎；老年猎者面貌与简化衣装为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/csp/202112/t20211221_253289.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0064", "甲骨研究支持商代祭祀乐舞；老年舞人年龄、面貌、衣装为解释性变体，非已证实年龄身份。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www1.ihp.sinica.edu.tw/Publications/Bulletin/1081/Article/2028", "https://www11.ihp.sinica.edu.tw/storage/w2_file/3643WTGacxg.pdf", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0067", "妇好墓和相关甲骨支持女性精英军事活动；此青年女性非妇好肖像，面貌与衣装为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0065", "旧 JPEG 的具体面容和职业服饰细节无法考证，未作为视觉输入；唯一输入为已验收 GPT Image 原生父图。本图为匿名艺术推拟。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html"]);
  accepted("HL-SHANG-FA-0066", "旧 JPEG 的具体面容和职业服饰细节无法考证，未作为视觉输入；唯一输入为已验收 GPT Image 原生父图。本图为匿名艺术推拟。", ["https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000370", "https://www.dpm.org.cn/collection/bronze/234508.html"]);
  accepted("HL-SHANG-FA-0081", "旧 JPEG 的具体面容和职业服饰细节无法考证，未作为视觉输入；唯一输入为已验收 GPT Image 原生父图。本图为匿名艺术推拟。", ["https://www.chinamuseum.org.cn/detail.html?contentId=3106&id=13", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml"]);
  accepted("HL-SHANG-FA-0082", "旧 JPEG 的具体面容和职业服饰细节无法考证，未作为视觉输入；唯一输入为已验收 GPT Image 原生父图。本图为匿名艺术推拟。", ["https://www.chinamuseum.org.cn/detail.html?contentId=3106&id=13", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml"]);
  accepted("HL-SHANG-FA-0083", "旧 JPEG 的具体面容和职业服饰细节无法考证，未作为视觉输入；唯一输入为已验收 GPT Image 原生父图。本图为匿名艺术推拟。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.dpm.org.cn/lemmas/239468.html"]);

  accepted("HL-SHANG-FA-0084", "旧 JPG 的具体面孔和服饰细节无法考证，未作为视觉输入；唯一输入为已验收 #945 的 GPT Image 原生 PNG。头像是匿名艺术推拟。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.dpm.org.cn/lemmas/239468.html"]);
  accepted("HL-SHANG-FA-0087", "旧 JPG 的具体面孔和服饰细节无法考证，未作为视觉输入；唯一输入为已验收 #946 的 GPT Image 原生 PNG。头像是匿名艺术推拟。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);

  accepted("HL-XIA-SC-0117", "旧 JPG 的渡船、人物、渡口及远处建筑无逐项考古证据，未作为视觉输入。新图仅依据二里头邻近古伊洛河的地貌研究作渡河情境示意；船型、乘客、夜景或雪景与具体岸线均为艺术推拟，非遗址实拍或已证渡口。", ["https://www.cssn.cn/skgz/bwyc/202501/t20250110_5833035.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml"]);
  accepted("HL-XIA-SC-0119", "旧 JPG 的渡船、人物、渡口及远处建筑无逐项考古证据，未作为视觉输入。新图仅依据二里头邻近古伊洛河的地貌研究作渡河情境示意；船型、乘客、夜景或雪景与具体岸线均为艺术推拟，非遗址实拍或已证渡口。", ["https://www.cssn.cn/skgz/bwyc/202501/t20250110_5833035.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml"]);
  accepted("HL-SHANG-FA-0068", "妇好墓与钺支持晚商女性精英军事活动；此老年女性非妇好肖像，面貌、年龄和衣装为解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32319.shtml", "https://www.dpm.org.cn/classify_detail/258152.html", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0073", "晚商甲骨卜问收成证明农业重要；此青年农人并非可考耤田礼仪肖像，面貌与服装为匿名推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://archeodata.ihp.sinica.edu.tw/Publications/3DAA/object.php?item=14", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0074", "晚商甲骨卜问收成证明农业重要；此老年农人并非可考耤田礼仪肖像，面貌与服装为匿名推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://archeodata.ihp.sinica.edu.tw/Publications/3DAA/object.php?item=14", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0077", "商代石磬及殷墟编磬有实物依据；青年磬师的面貌、年龄和服饰为解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250856.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0078", "商代石磬及殷墟编磬有实物依据；老年磬师的面貌、年龄和服饰为解释性推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250856.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://www.dpm.org.cn/journal/371023.html?_list=1", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);

  accepted("HT-N20261101-G007", "三星堆青铜大立人出土于二号祭祀坑；图中雕像造型、聚集人群与场地为解释性新作，并非实物照片或祭礼定像。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.sckg.com/dynamics/2976.html", "https://www.chinamuseum.org.cn/detail.html?contentId=12378&id=14", "https://www.sckg.com/uploads/soft/20230509/2-23050916064D27.pdf"]);
  accepted("HT-N20261106-G014", "苏埠屯一号墓出土两件大型铜钺，其中山东博物馆藏亚醜铭钺；图中人像与钺纹样非文物复刻，聚集场面为推拟。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://whlyj.jining.gov.cn/art/2015/9/21/art_65778_1481824.html", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250877.shtml", "https://shandong-chorography.org/database/g0/section/61/article/56/"]);
  accepted("HT-N20261109-G005", "三星堆青铜大立人双手中空，所持何物未定；图中故意留空手，雕像细节、人物与建筑为解释性新作。 旧 JPG 未作为视觉输入；本图由 GPT Image 根据文字新生成，并非文物实拍原图。", ["https://www.sckg.com/dynamics/2976.html", "https://www.chinamuseum.org.cn/detail.html?contentId=12378&id=14", "https://www.sckg.com/uploads/soft/20230509/2-23050916064D27.pdf", "https://www.sckg.com/uploads/soft/20230728/2-230HQ05153910.pdf"]);

  accepted("AR-20261020-0026", "旧 JPG/冻结提示词将东北部宫城主殿与南部小城观象台合置，还给出瓦顶、斗拱、旗帜等缺少陶寺本址依据的具体形制；旧 JPG 未输入。新图仅据观象台三层夯土台基、弧形墙基/柱基和观测缝的考古资料构想营造场景，柱体高度、施工顺序、器具、人物容貌及服装均为艺术推拟，并非遗址实拍。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://www.cssn.cn/kgxc/kgxc_kgdz/202503/t20250314_5857922.shtml", "https://www.nao.cas.cn/news/zh/202203/t20220330_6414386.html"]);

  accepted("HT-W20261028B-G028", "湖北省博物馆记曾侯乙编钟全套65件：19件钮钟、45件甬钟，另有1件楚惠王赠镈钟，三层八组，一钟双音。旧题不加限定称64件会漏掉镈钟。此 GPT Image 图是艺术示意，不能按画面逐件核数、核铭文或核架体连接，亦非馆藏实拍。旧 JPG 与虚构宴饮、尚衣官、宗庙表演未作为生成输入；建鼓座原物及鼓身构造可据馆方资料，具体画面细节仍为推拟。", ["https://www.hbww.org.cn/zgzb/p/4695.html", "https://www.hbww.org.cn/hhfz70n/p/9135.html"]);
  accepted("AR-20261020-0635", "二里头一般居住区有小型地面式与半地穴式房址，也发现窖穴；本图仅为半地穴住房施工的艺术示意，不是单一遗迹的准确复原。旧 JPG 的地上瓦顶楼房、斗拱、砖瓦与高脚手架不合本条主题，未作为生成输入。新图中的柱位、屋顶、人物和存粮窖穴均为推拟；二里头与夏王朝归属仍宜审慎。首稿疑似后世块茎已拒收，最终另以文字生成原生 PNG。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552599.shtml", "https://www.hnswwkgyjy.cn/NewsView.php?News_ID=2809"]);
  accepted("AR-20261021-0054", "二里头文化三期4号大型夯土基址位于2号基址以南，考古资料支持宽阔台基与轴线关系；屋顶、殿身开间、宗庙用途及具体施工场景没有由该资料确定。旧 JPG 中九间重屋、斗拱、铺瓦与砖砌台阶未作为视觉输入。此 GPT Image 原生 PNG 为文字生成的营造艺术示意，非遗址实拍、遗失原件或旧图放大；人物、柱位与施工工序均为推拟。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552670.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552729.shtml"]);
  accepted("AR-20261021-0070", "荥阳大师姑二里头文化城址的夯土城垣、城壕有考古实证，外壕年代与性质属初步判断。旧 JPG 的城门望楼、王室仪仗、编钟香炉和排叉柱组合没有本条对应考古依据，未作为视觉输入。新图为仅据文字生成的原生 PNG；城墙细部、壕沟水位、村舍与人物为艺术示意，非遗址实拍、遗失原件或旧图放大。", ["https://wwj.zhengzhou.gov.cn/country/3246110.jhtml", "https://www.history.sdu.edu.cn/__local/0/4F/DA/E63C286A8E29ACCFCF834395A0D_9F2B7C54_1AE239.pdf?e=.pdf"]);
  accepted("AR-20261020-0779", "二里头3号多进院落基址始建于二里头文化二期，之后废毁，不能把2、4号后建建筑的形制接到3号上。旧 JPG 的瓦顶、斗拱、砖堆、朱柱和规整脚手架未作为视觉输入。此 GPT Image 原生 PNG 只按夯土院落基址构想施工；木架、工匠、工序及完整立面均为艺术推拟，非遗址实拍或找回的旧原图。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552729.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml"]);
  accepted("AR-20261020-0785", "二里头3号多进院落基址有二期考古依据，旧题连续延至四期并画成皇家盛典不合证据。新图里的朴素集会、人物、器物、茅顶与完整建筑立面同样没有逐项实证，只是艺术推拟。旧 JPG 的铜鼎香炉、旌旗、瓦顶和斗拱未作为输入；此图是文字生成的独立原生 PNG，不是遗址实拍或旧图放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552729.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml"]);
  accepted("AR-20261020-0632", "二里头宫城南墙及跨墙的7号夯土基址有发掘资料，7号基址有柱础残迹并被解释为南门塾。旧 JPG 的高城楼、瓦顶、护城河、桥、编钟香炉与皇家盛典未获本条实证，未作为视觉输入。新图仅为低矮夯土基址和路土的文字生成艺术示意；柱洞、具体通道、行人及背景民居不等于实测复原，也不是找回的旧 PNG。", ["https://www.xianqin.org/xr_html/articles/qydt/83.html", "https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431488.shtml", "https://www.cass.cn/xueshuchengguo/xscg_lsyjy/202102/t20210210_5311661.shtml"]);
  accepted("HT-N20261028-G006", "二里头文化二期5号夯土建筑基址有四进院落、连间排房及使用期间埋入的五座贵族墓葬。旧图的后世冠服、尚衣局、完整宫阙和固定绿松石器陈列无对应实证，未作为视觉输入；著名绿松石龙形器出自相邻3号基址，不移作5号。新图只示意夯土院落、排房基础及普通施工者，不显示未经核定的墓内器物；形制比例、柱位和人物为推拟，非遗址实拍或旧图放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml", "https://g-city.sass.org.cn/_upload/article/files/cc/c5/72d813e44179aeb3e95b079e8b99/780584fc-fa8c-4fd1-a102-5fb013e6feb0.pdf"]);
  accepted("AR-20261020-0716", "二里头铸铜作坊可见浅穴式浇铸作业区、烧土面及陶范、坩埚残片；旧 JPG 的双座高大熔炉、宫殿背景、砖堆和旗帜没有本条对应证据，未作为视觉输入。新图的芦苇工棚、木柱、器具摆放及工匠动作为艺术推拟，由文字独立生成原生 PNG，非遗址实拍或旧图放大。", ["https://rlesa.qd.sdu.edu.cn/info/1031/1510.htm", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202503/t20250314_5857879.shtml"]);
  accepted("AR-20261020-0720", "二里头铸铜遗址的烧土面、陶范和坩埚有考古线索；旧提示词的瓦顶、斗拱、飞檐和朱柱，以及旧 JPG 的大型定型熔炉陈列，均未作为生成输入。新图为深秋工棚作业的文字生成示意，季节、棚顶、炉坑形态、器物摆放和人物均是艺术假设，不是失落原件。", ["https://rlesa.qd.sdu.edu.cn/info/1031/1510.htm", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202503/t20250314_5857879.shtml"]);
  accepted("AR-20261020-0722", "旧题与 JPG 把二里头铸铜作坊画成有旗帜、编钟、铜鼎香炉和双熔炉的王室盛典，缺少对应现场证据，未作为视觉输入。新图只借陶范、坩埚与浅穴作坊的考古线索，推拟工匠检视陶范场景；人物、屋顶和作业方式不能据图认定，由文字独立生成原生 PNG。", ["https://rlesa.qd.sdu.edu.cn/info/1031/1510.htm", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202503/t20250314_5857879.shtml"]);

  accepted("HT-W20261028B-G003", "二里头一、二号夯土基址的庭院、殿堂、廊庑及门道布局有考古依据；旧图和提示词中的后世礼服、铜镜、王室整冠及确定式双檐殿宇未作为视觉输入。新图的屋顶、立面、人物与施工情景为艺术推拟，是 GPT Image 独立生成的原生 PNG，不是旧图放大或找回原件。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml", "https://www.cssn.cn/kgxc/kgxc_xccz/202410/t20241006_5789368.shtml"]);
  accepted("HT-W20261031A-G004", "二里头一号夯土基址可考的是大院、主殿、廊庑与南门三道的平面关系；原提示词和旧 JPG 加入的王者临朝、仪仗、旗帜、铜器、双檐及后世服饰均不能作为发掘事实。新图的屋顶、立面、人物和使用场面均为艺术推拟，由 GPT Image 纯文字生成原生 PNG，非旧图放大或找回原件。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml", "https://www.cssn.cn/kgxc/kgxc_xccz/202410/t20241006_5789368.shtml"]);
  accepted("HT-W20261028B-G007", "王城岗遗址有龙山晚期东西并列小城，西侧大城稍晚；旧图混入后世冠服、铜镜、巨门及完整铜器，未作为视觉输入。西小城灰坑 H617 出土的是小型青铜器残片，并非已证实的奠基青铜鬶。新图只示意小城夯土营造，人物、房屋和墙形为艺术推拟，非旧图放大或找回原件。", ["https://wwj.zhengzhou.gov.cn/country/3175818.jhtml", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf", "https://ks3-cn-beijing.ksyun.com/attachment/778148f91d550725a717f2b5a2077b74"]);
  accepted("HT-W20261029-G016", "王城岗青铜器只见西小城灰坑 H617 出土的一枚小残片，器形判断有分歧；东西小城与西侧大城的使用阶段也不能画成同一时刻。旧 JPG 的完整城阙、后世官员和铜器陈列未作视觉输入。新图为发掘情境的艺术示意，坑位、剖面和人物不是实测照片，也不是旧图放大或找回原件。", ["https://wwj.zhengzhou.gov.cn/country/3175818.jhtml", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf", "https://ks3-cn-beijing.ksyun.com/attachment/778148f91d550725a717f2b5a2077b74"]);

  accepted("HT-W20261029D-G077", "新砦遗址可考外壕、城壕、内壕和长逾100米、宽约14.5米的浅穴式大型建筑；祭祀用途仍属推测，夏启钧台享礼未获该现场证实。原题又把猪首陶盖与另一件兽面纹陶盖残片混为一器。旧 JPG 未输入；新图仅示意低矮浅穴建筑及壕沟，细节为推拟，非旧图放大或找回原件。", ["https://www.cssn.cn/skgz/bwyc/202408/t20240816_5772307.shtml", "https://wwj.zhengzhou.gov.cn/country/3175847.jhtml", "https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00010965"]);
  accepted("HT-W20261029-G018", "上海博物馆记载新砦遗址2000年出土猪首形陶器盖，泥质灰陶，高18厘米、口径23厘米，郑州市文物考古研究院藏。它与另一件兽面纹陶盖残片不是同一器物；原题所称“猪首龙纹”及祭仪场景没有对应发掘依据。新图仅是 GPT Image 从文字生成的猪首盖艺术示意，非精确实物复制、旧图放大或找回原件。", ["https://www.cssn.cn/skgz/bwyc/202408/t20240816_5772307.shtml", "https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00010965"]);

  accepted("HT-N20261028-G010", "二里头宫殿庭院有陶质排水管及石板水道，较明确的约7米陶管实例见二号宫殿；旧题所加引河防御环壕、西门水网、后世官服与铜镜无本条对应证据，旧 JPG 未作为视觉输入。新图仅示意陶管铺设，工人、管节和立面细节为艺术推拟，是纯文字生成的原生 PNG，非旧图放大或找回原件。", ["https://www.chnmus.net/ch/collection/appraise/details.html?id=512154417769511913", "https://www.chnmus.net/clzl/2011-12/20/content_3917.htm", "https://www.jingjiribao.cn/static/detail.jsp?id=195259"]);
  accepted("HT-W20261028B-G001", "二里头工作队在宫殿区南侧早期路土中发现两道相距约1米的车辙；车体、车轮、牵引方式及王室使用均无本条实物。旧 JPG 的马拉王车、青铜车件、仪仗和后世宫门未作为视觉输入。新图仅示意路土与车辙，行人、房屋、植被为艺术推拟，非找回旧 PNG 或放大小 JPG。", ["https://www.xianqin.org/xr_html/articles/qydt/83.html", "https://m.hnswwkgyjy.cn/ueditor/php/upload/file/20210127/1611714002494435.pdf"]);
  accepted("HT-W20261029B-G121", "二里头南侧道路早期路土的双轮车辙有发掘依据，约1米轨距；旧图的木构重车、马具、宫门和王室仪仗没有对应实物。河南考古年报还记载更早的平粮台龙山时期车辙，旧题“最古”不准确。新图为双辙发掘情境的文字原生艺术示意，探方和人物非实测照片，亦非旧图放大或找回原件。", ["https://www.xianqin.org/xr_html/articles/qydt/83.html", "https://m.hnswwkgyjy.cn/ueditor/php/upload/file/20210127/1611714002494435.pdf"]);

  accepted("HT-E20261023-G001", "二里头3号基址2002VM3墓出土扁平绿松石拼嵌龙形器与铜铃；镶嵌绿松石兽面纹铜牌饰另出1984年M11，旧题及 JPG 不应混作同墓。新图为 M3 发掘情境的 GPT Image 原生艺术示意，骨骼、石片与位置不可据图核作实测照片；旧 JPG 未输入，非找回原件或旧图放大。", ["https://www.eltxdmuseum.com/academic1/159?id=159", "https://www.chnmus.net/ch/collection/appraise/details.html?id=512158439097612666", "https://www.cssn.cn/skgz/bwyc/202406/t20240621_5760334.shtml"]);
  accepted("HT-W20261028B-G002", "二里头3号基址2002VM3墓的绿松石龙形器为附有机质基底的扁平拼嵌器，与铜铃同出；旧图中的夏初大巫手持立体龙祭天及后世宫阙无发掘依据。新图改为现代清理研究的文字生成艺术示意，人物、颜色与石片排列并非实拍；M11铜牌饰另墓出土，旧 JPG 未输入，也不是旧图放大。", ["https://www.eltxdmuseum.com/academic1/159?id=159", "https://www.cssn.cn/skgz/bwyc/202406/t20240621_5760334.shtml"]);
  accepted("HT-W20261030F-G001", "河南博物院载1984年二里头M11出土束腰弧面镶嵌绿松石兽面纹铜牌饰，约长16.5厘米、宽8—11厘米；M3绿松石龙另墓出土。旧图的羽冠巫祝、宫廷燎祭、铜鼎与朱漆匣没有本条同场证据，未作为视觉输入。新图仅为器形和材质的文字原生艺术示意，纹样非精确实物复刻，也非旧图放大或找回原件。", ["https://www.chnmus.net/ch/collection/appraise/details.html?id=512158439097612666", "https://www.eltxdmuseum.com/academic1/159?id=159"]);

  accepted("HT-W20261028B-G023", "冻结提示词及旧 JPG 把《兆域图》、督造人物与施工现场画成确定的历史瞬间，还混入‘尚衣局整肃冠服’模板；铜版属于陵园规划图，实际只完成王及后一带墓葬，未建成整套五堂陵园。旧提示词称铜版有450字，早期铭文论文计含残缺字449字。新图以铜版和未完成工程作艺术想象，金银线图样、字迹、人物及施工过程均非实物与现场复原；旧 JPG 未输入，不是找回原 PNG 或超分放大。", ["https://www.nywmuseum.org.cn/News/Details/yfzx?nid=11263", "https://wenwu.hebei.gov.cn/system/2023/09/25/030253121.shtml", "https://www.dpm.org.cn/Uploads/pdf/1540/T00039_00.pdf"]);
  accepted("HT-E20261023-G002", "旧提示词/JPG将二里头铜爵、网格纹铜鼎与七孔玉刀放进后世校书殿，并把铜爵高度误写为22.5厘米，还暗示三器同出同用。馆方资料分别记铜爵1975年出土、高26.5厘米、流至尾31.5厘米；铜鼎1987年出土、高20厘米；七孔玉刀长约65厘米。新图是分开展示的二里头时期教育性推拟，刀背七孔可数，不代表三器同墓同场，也非找回旧PNG或小图放大；铜爵乳钉数量未作实物级复刻承诺。首张候选因玉刀孔数不清被淘汰。", ["https://www.eltxdmuseum.com/precious1/204?id=204", "https://www.eltxdmuseum.com/academic1/159?id=159", "https://www.eltxdmuseum.com/mobile_cn/"]);
  accepted("HT-W20261028B-G004", "旧JPG/提示词把二里头铜爵与网格纹铜鼎套进后世冠服整肃、尚衣官与铜镜场景。馆方仅支持器物出土与形制，不支持所述仪式。新图以早期铜器为主体，远景工匠及作坊为艺术推拟；并非文物实拍、旧PNG找回或JPG放大。", ["https://www.eltxdmuseum.com/precious1/204?id=204", "https://www.eltxdmuseum.com/academic1/159?id=159", "https://www.eltxdmuseum.com/mobile_cn/"]);
  accepted("HT-W20261028B-G025", "旧 JPG 把十五连盏树灯接在大型宴会铜案上，旧提示词又混入‘尚衣局’穿戴仪式。发掘论文记四龙四凤铜方案出于王墓东库，木漆案面已朽；十五连盏灯由八段插接，枝上有猴鸟。新图将两器分开陈设，木案面、宫室、点灯状态、人物和相对尺度均属推拟，灯盘及龙凤个数在画面中不保证可逐一辨数；旧 JPG 未输入，非原 PNG 找回或插值放大。", ["https://www.dpm.org.cn/Uploads/pdf/1582/T00092_00.pdf", "https://www.nywmuseum.org.cn/News/Details/yfzx?nid=11263", "https://wenwu.hebei.gov.cn/system/2023/09/25/030253121.shtml"]);
  accepted("HT-W20261030F-G002", "旧JPG/提示词把山西陶寺更早的彩绘蟠龙盘与河南二里头铜爵安排到同一夏代献爵仪式，并称中国国家博物馆藏，缺少馆方依据。二里头馆证实铜爵；良渚博物院陶寺专题记M3016龙盘及另三件。新图为两个独立展台的现代比较性概念画，不是实际展览照片、同墓同代证据，也不是旧PNG恢复或JPG放大；不沿用国博馆藏说法。", ["https://www.eltxdmuseum.com/precious1/204?id=204", "https://www.lzmuseum.cn/LiangBoXinWen/20225386654.html"]);
  accepted("HT-W20261028B-G024", "冻结旧题、提示词及 JPG 将山字形器断言成华盖伞柄插座，并让翼兽成对高举护卫黄金大辂。故宫院刊考古论文仅推测山字形器可插木柱、陈设帐前，王厝墓和六号墓均出土；双翼神兽可能为器座、陈设或席镇，并非已证实的车马仪仗。新图让两器相互分离，立柱与同场陈设、纹样和尺度仍是影视美术想象，不能视作现场照片或精确器物复刻；旧 JPG 未输入，非找回旧 PNG 或放大。", ["https://www.dpm.org.cn/Uploads/pdf/1582/T00091_00.pdf", "https://www.dpm.org.cn/Uploads/pdf/1582/T00092_00.pdf", "https://www.nywmuseum.org.cn/News/Details/yfzx?nid=11263", "https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/38aa42e6-447f-4e0f-9f91-50447d87fc63.pdf"]);

  accepted("HT-W20261028B-G017", "冻结旧题、提示词及 JPG 把器盖微型群雕扩展为真人大小的王族神庙广场，又断言由四名侍女抬舆的女主祭；中国国家博物馆记载的实物是束腰筒形贮贝器、双虎形耳、三兽爪足，盖上干栏式房屋内高凳垂足而坐的主祭者及127个现存微型人物，未确定其性别。新图聚焦器物，具体人物排列、衣饰及工艺纹样均是艺术示意，不能以画面核数127人；旧 JPG 未输入，非旧 PNG 找回或插值放大。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202110/t20211028_251980.shtml", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33098.shtml"]);
  accepted("HT-E20261023-G003", "冻结旧题、提示词和 JPG 将陶寺早期王墓 M3072 的蟠龙纹陶盘，与晚期小墓 M11 出土的铜齿环和其他铜器误写成同墓，并加入后世校书殿、五经博士、竹简。龙口图样被释为分叉舌或农作物穗，尚有争议；铜环约29枚不规则齿状凸起，不是机械传动齿轮。新图仅在现代研究桌上分盘对照两件不同时期、不同墓葬的器物，纹样与齿数不能当作实物精确复刻；旧 JPG 未输入，非找回旧 PNG 或超分。", ["https://www.cssn.cn/skgz/bwyc/202402/t20240206_5732652.shtml", "https://www.cssn.cn/skgz/bwyc/202308/t20230822_5680315.shtml", "https://paper.people.com.cn/rmrb/pc/attachement/202503/22/a87d2676-0b6f-43df-90d3-15bd64567c9a.pdf", "https://www.lhp.sdu.edu.cn/__local/4/A4/92/89BDED33ED50571CE0F5CF3EDBC_AB8233E0_F5A5F0.pdf?e=.pdf"]);
  accepted("HT-E20261023-G004", "冻结旧题、提示词及 JPG 把灰坑 H3403 出土的陶寺晚期朱书扁壶残片，画成两只完整分别写‘文’‘尧’的壶，与早期大墓的鼍鼓、土鼓、特磬并排在‘弘文馆’校书桌上。现有研究对鼓腹面‘文’较有共识，另一面有‘尧’‘邑’‘昜’‘命’‘令’等释读，不能定为‘文尧’；两组器物并非同墓同用的证据。新图作现代分期研究场景，红痕、复原鼓皮、石磬悬架及比例均为艺术推拟；旧 JPG 未输入，非原 PNG 找回或放大。", ["https://www.cssn.cn/skgz/bwyc/202308/t20230803_5676742.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552752.shtml"]);
  accepted("HT-W20261028B-G011", "旧题、提示词和 JPG 把三星堆一号神树误置一号坑，还将树上神鸟与五芒太阳形器拼成仪式现场。修复论文记一号神树出二号坑；香港故宫文化博物馆记五芒太阳形器亦出二号坑，功能未定。新图将神树与太阳形器分开展示，现代展厅、观众及器物细节均为艺术示意，枝鸟数量不能据图当作实物核数；非旧 PNG 找回或旧 JPG 放大。", ["https://www.sxd.cn/relics/", "https://www.sckg.com/uploads/soft/20230728/2-230HQ51110130.pdf", "https://www.hkpm.org.hk/sc/g8-gazing-at-sanxingdui-label-13"]);
  accepted("HT-W20261029-G017", "旧 JPG/提示词把禹州瓦店遗址直接画成夏启‘钧台之享’和王族宴饮，精确白陶纹饰、蛋壳黑陶爵杯及大玉铲组合没有同出依据。河南博物院实录瓦店1982年出土高28.7厘米磨光黑陶觚；研究资料另载白陶、蛋壳黑陶、玉器和环壕建筑，玉铲仅见类型记录。新图分置陶觚、普通浅色陶器和玉铲，场景与组合为艺术推拟，不能作为同墓或具体历史宴会证据；非找回旧 PNG 或放大小 JPG。", ["https://www.chnmus.net/sitesources/hnsbwy/page_pc/bwzl/yyhxzzjd/cpsx/article2a35acdb504f4100a5576317d3095af2.html", "https://www.cssn.cn/lsx/lsx_kgx/202306/t20230628_5663715.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552679.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552624.shtml"]);
  accepted("HT-W20261029D-G080", "旧题、JPG 和提示词把登封王城岗东西并列小城与禹州瓦店环壕聚落拼成同一宗庙，并把小铜残片画成完整青铜鬶。郑州文物局及发掘研究分别记王城岗两座相邻小城、东城被河侵蚀，以及西侧稍晚大城；瓦店为另一遗址。新图只作王城岗小城发掘示意，探方与地貌不是实测照片，不呈现完整青铜容器、夏禹或钧台祭宴；非旧 PNG 找回或 JPG 放大。", ["https://wwj.zhengzhou.gov.cn/country/3175818.jhtml", "https://www.whycyjy.sdu.edu.cn/__local/4/D9/5C/AD879AE60CB1EF8A30961F2DE5B_22912360_1705B3.pdf", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552624.shtml"]);

  accepted("HT-N20261029-G033", "冻结题名、提示词及 JPG 把八里桥外围环壕与内部11条沟混称‘三重壕沟’，把不同灰坑的绿松石嵌片拼成完整兽面神器，并画成夏官查验铜绿山北运铜锭的确定现场。河南省文物考古研究院资料支持南部约5区多网格沟、大型夯土基址、零散绿松石嵌片及废料、冶铜遗存；区域研究载白陶爵，但白陶盉及具体矿源货运未能据实物坐实。新图只画现代发掘示意；浅色陶片不应看成可鉴定白陶爵，沟渠几何和遗物摆放非测绘照片。旧 JPG 未输入，非找回旧 PNG 或插值放大。", ["https://www.hnswwkgyjy.cn/NewsView.php?News_ID=2437", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552734.shtml"]);
  accepted("HT-W20261028B-G008", "冻结旧题、提示词及 JPG 将2000年新砦出土的猪首形陶器盖置于所谓‘祭祀坎春社’现场，画出献五谷与家猪的定式仪式；上博馆方只证实灰陶器盖及猪首造型、尺寸和出土地点，并未证实与特定祭祀坑同出。城址防御设施应区分外壕、城垣/城壕与内壕，中心浅穴建筑性质仍有讨论。新图为现代陶盖与城址模型的比较示意，器盖细节与模型几何均非实物测绘，旧 JPG 未输入，非找回旧 PNG 或放大。", ["https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00010965", "https://www.xinmi.gov.cn/zjxm01/8648171.jhtml", "https://www.cass.cn/xueshuchengguo/xscg_lsyjy/202509/t20250916_5915075.shtml"]);
  accepted("HT-W20261028B-G009", "冻结题名、提示词和 JPG 把陶寺观象台说成‘夏代早期’并画成羲和巫史手持铜齿轮、蟠龙盘举行确定日出仪式。发掘与研究把ⅡFJT1半圆形夯土建筑归于陶寺中期，13段夯土基础形成12道缝；观日出定时为实验观测支持的功能解释，上部柱体复原和二十四节气全套对应并非现场实测定论。铜齿环则出于另外的晚期 M11 小墓，功能未定，不是观象台传动齿轮。新图以现代田野比较将铜环独立放于近景研究托盘；土台段数、朝向和日出时点均不能凭图核验。旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://cssn.cn/kgxc/kgxc_kgdz/202503/t20250314_5857922.shtml", "https://www.lhp.sdu.edu.cn/__local/4/A4/92/89BDED33ED50571CE0F5CF3EDBC_AB8233E0_F5A5F0.pdf?e=.pdf", "https://paper.people.com.cn/rmrb/pc/attachement/202503/22/a87d2676-0b6f-43df-90d3-15bd64567c9a.pdf"]);
  accepted("HT-W20261028B-G014", "旧提示词/JPG 将金沙太阳神鸟金饰与良渚文化十节玉琮拼成杜宇氏族同场祭坛，并添金面具和中原周式冠服；该具体仪式与同埋关系无实证。金沙遗址博物馆分别记金饰四鸟、内圈十二芒和十节玉琮高22.2厘米。新图仅作虚构现代保育陈列比较，器物纹样细节是示意，不能据图核对真品，非旧 PNG 找回或缩略图放大。", ["https://www.jinshasitemuseum.com/seardetail/681", "https://www.jinshasitemuseum.com/seardetail/679", "https://www.jinshasitemuseum.com/info/4875"]);
  accepted("HT-W20261028B-G015", "旧 JPG/提示词把成都商业街船棺画成水上王族仪仗，认定墓主并附会同墓巴蜀图语铜戈。成都博物馆记高规格船棺葬、漆木竹陶随葬品与早期盗掘，王族身份仍属推测；特定铜戈同棺未核实。新图仅作现代干燥探方中的船棺发掘示意，坑位、木盖与人员非纪实记录；非旧 PNG 找回或 JPG 超分。", ["https://www.cdmuseum.com/xinwen/201903/586.html", "https://www.cdmuseum.com/xinwen/201903/582.html", "https://cdmuseum.com/xinwen/202506/4011.html"]);
  accepted("HT-W20261028B-G021", "旧提示词/JPG 把江川李家山骑士猎鹿铜扣饰与晋宁石寨山鎏金骑士猎鹿器混为一谈，还编出随行猎犬和王室游猎现场。江川区政府资料将李家山器列为铜扣饰；石寨山鎏金器另有独立出土来源。新图画成不鎏金的青铜扣饰艺术示意，人物、蛇纹及边框不保证真品尺寸和纹样，不能冒称文物实拍或同件复制；非旧 PNG 找回/缩略图放大。", ["https://www.ynjc.gov.cn/jcqzfxxgk/zxgkxx4356/20220520/1350913.html", "https://www.ynjc.gov.cn/jc/zwdt85/20250122/1581575.html", "https://www.yn.xinhuanet.com/original/2020-10/16/c_139442221.htm"]);

  accepted("HT-W20261028B-G027", "冻结旧题、提示词及 JPG 把六号墓三戈戟、一整套穹庐式行军帐、四马战车和井陉军营活动并为确定现场。故宫所载考古论述可证六号墓出土六件高约1.43米铜山字形器；立于帐前只是据发掘情况提出的解释。帐构小件和整套帐架的具体拼法仍属复原，三戈戟未核实出自该墓。新图将山字形器与小件分区作馆陈推拟，支架、形廓和陈列组合非实物测绘；未输入旧 JPG，非原 PNG 找回或插值放大。", ["https://www.dpm.org.cn/Uploads/pdf/1582/T00091_00.pdf", "https://www.sohu.com/a/203901952_503033"]);
  accepted("HT-W20261028B-G029", "旧题、提示词和 JPG 将衣箱画成现代连线星图，并把神灵纹木内棺写作铜框神兽外棺，还加入浑仪与天文官。湖北省博物馆原文指出 E.66 木胎黑地朱绘衣箱盖心为“斗”，周围书二十八宿名，左白虎右青龙；这是完整宿名的早期记录，不能据图称精确星位连线。神灵护魂纹属于彩绘内棺。首张新图生成醒目的近似“十”字及伪宿名，已淘汰；新候选有意省去原物确实存在的“斗”与二十八宿题名，中央留无字纹饰，避免伪释文。漆画细节和陈列非实物摹本；旧 JPG 未输入，非原图找回或放大。", ["https://www.hbww.org.cn/hhfz70n/p/9135.html"]);
  accepted("HT-W20261029B-G122", "冻结旧题、提示词和 JPG 将宫城东北1号巨型坑误称巨型夯土仓储基址，画出抬高木地板、整齐大口尊粮缸和王室仓官。考古队论文与洛阳博物馆资料记录该坑约66×33米，内有陶片铺垫活动面、猪祭祀遗迹等；其形成可能与宫城夯土工程取土有关，其后有祭祀和居住活动。多进院落夯土建筑另属宫室基址，未据一手证据确认这里是仓廪或大口尊储粮群。新图为现代发掘推拟，剖面及猪骨位置非测绘照片；旧 JPG 未输入，非原 PNG 找回或超分。", ["https://g-city.sass.org.cn/_upload/article/files/cc/c5/72d813e44179aeb3e95b079e8b99/780584fc-fa8c-4fd1-a102-5fb013e6feb0.pdf", "https://www.lymuseum.cn/lbnews/354.html"]);
  accepted("HT-W20261029B-G123", "冻结题名、提示词及 JPG 将新砦外壕具体画成水门木闸、空心原木导水槽、方桩和砾石池，且配夏官亲临治水。考古资料支持外壕、城垣/城壕与内壕及南侧双洎河故道，但这些具体木构设施没有同址发掘依据。新图仅作现代外壕剖面发掘示意；沉积层、探方与河道位置不能当实测记录，旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.cssn.cn/skgz/bwyc/202408/t20240816_5772307.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552670.shtml"]);
  accepted("HT-W20261029B-G124", "冻结题名、提示词及 JPG 把陶寺早中期仓储区巨型窖穴具体画成尧舜至夏初国库，并添三脚提吊井架、辘轳、石灰窖底和武士。研究支持宫城东部/东南仓储区及大型窖穴、沿壁下行坡道，仓储功能为考古解释；上述成套木机具和命名王朝无同址证据。新图只画现代发掘示意，窖穴比例与排列经艺术处理，不可当实测照片；旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://www.dpm.org.cn/historical/talk/250694.html", "https://www.zywhyj.cn/Uploads/PdfFile/2020-07-24/5f1a9d9ead12d.pdf"]);
  accepted("HT-W20261029B-G125", "冻结题名、提示词及 JPG 将二里头宫城南侧绿松石作坊画成王室监造现场，管钻弓钻、石英砂、青铜刻针和完整木胎板成套同出。馆方与发掘研究支持大量原料、半成品、废料及砺石等遗存，不能据此确认旧图所列整套精密工具组合与人员身份。新图只作小片料分拣和石上磨制的艺术推拟，人物、衣装和棚屋并非实录；旧 JPG 未输入，非旧 PNG 找回或插值放大。", ["https://www.eltxdmuseum.com/academic1/159?id=159", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml"]);

  accepted("HT-W20261029D-G076", "冻结题名、提示词和旧 JPG 把陶寺中期观象台 II FJT1 与晚期灰坑 H3403 朱书扁壶残片拼成同场帝尧授时礼，还把残存夯土墙段升成完整高柱并指定日出缝位。资料支持弧形夯土基址由十二道缝分为十三段，朱书扁壶则为另一时期、另一地点的残片。新图只作两处遗存分开的现代对照示意；柱基形态、陶片及布展为艺术推拟，字迹不作伪造，非旧 PNG 找回或旧 JPG 放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://www.cssn.cn/kgxc/kgxc_kgsb/202308/t20230803_5676783.shtml"]);
  accepted("HT-W20261029D-G079", "冻结提示词及旧 JPG 把二里头宫城南路约一米间距的双轮车辙，直接断定为双马牵引辐条车、夏代御人及宏大城门。考古资料支持路网与两段双轮车辙，不能凭辙印确认挽力、轮辐结构或车主。新图只作现代路面剖面与辙痕发掘示意；辙深、土层和人物位置均非实测，旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/kgxc/kgxc_kgdz/202211/t20221120_5565355.shtml"]);
  accepted("HT-W20261029E-G105", "冻结题名、提示词及旧 JPG 把陶寺中期观象台基址直接画成帝尧至夏初官员授时、完整高柱阵、指定节气光缝，并与异期朱书扁壶同场。发掘支持弧形夯土基址和十二道缝；观日授时功能经模拟研究解释，具体人物与那次日出不属于实录。新图仅表现低矮残存基址和现代调查者，山形、日出与基址高度为艺术示意，非旧 JPG 放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://cssn.cn/kgxc/kgxc_kgdz/202504/t20250403_5866760.shtml"]);
  accepted("HT-W20261029E-G106", "冻结题名声称二里头中心区“四横两纵”，旧 JPG 又加全城宫殿、木板排水渠和官员巡行。发掘研究支持两条南北向、两条东西向主干路形成“井”字格局，网格功能分区属于考古解释，不能把完整九宫式王都和木渠当同址实物。新图用现代模型只示两纵两横、低矮遗迹；具体院落与尺度为艺术示意，旧 JPG 未输入，非放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.cssn.cn/kgxc/kgxc_kgdz/202211/t20221120_5565355.shtml"]);
  accepted("HT-W20261030A-G001", "冻结题名、提示词将陶寺观象台的十三段夯土基址画成完整高柱与彩绘木圭尺同址使用；旧 JPG 甚至是二里头绿松石龙作坊，主体完全不符。考古支持 II FJT1 弧形夯土基址及柱缝，漆木杆另出墓葬，不能作为观象台同出成套器具。新图仅作局部低矮基址的现代发掘示意，土层及尺寸非测绘，非旧图放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://zgks.cbpt.cnki.net/portal/journal/portal/client/paper/0b24b9b06e857b58ce2c689b2e9d3959"]);
  accepted("HT-W20261031A-G007", "冻结题名与提示词将陶寺 IIM22 彩漆木杆、早期 M2200 红木杆、青铜铃铅垂线和“二十刻度”指定节气合成一件同场实物；旧 JPG 却是二里头大道车马。两根木杆分别出自不同墓葬，圭表组合与具体刻度功能属于研究解释，不能视为同穴成套发掘。新图仅用分开的展台作异墓器物对照；器形、漆色及保存状态为艺术推拟，非旧 PNG 找回或旧 JPG 放大。", ["https://zgks.cbpt.cnki.net/portal/journal/portal/client/paper/0b24b9b06e857b58ce2c689b2e9d3959", "https://xuebao.ruc.edu.cn/attached/file/20240409/20240409094755_827.pdf"]);
  accepted("HT-W20261031A-G008", "旧题名和 JPG 把2002年VM3墓葬出土的64.5厘米绿松石龙形器画成宫城南作坊现场制成，并添加竹签钻微孔、生漆粘嵌和王室监造等未经同址证实的情节。馆方资料确认龙形器出于VM3，作坊区另见原料、半成品及废料。新图用两个展柜分示，龙形纹样与展陈均为艺术推拟；弃用带腿龙形初稿。旧 JPG 未输入，非旧 PNG 找回或插值放大。", ["https://www.eltxdmuseum.com/precious1/507?id=507", "https://www.eltxdmuseum.com/academic1/159?id=159"]);
  accepted("HT-W20261103C-G001", "旧题名和 JPG 将二里头井字道路、精确轨距、木构排水暗渠、王车和完整高墙宫城合成一幅同时期现场。发掘资料支持道路网、若干围垣与车辙，不能据此认定旧图的整套设施及尺度。新图只作低矮地层和车辙的现代发掘示意；方位、尺寸与人物均非实测照片，旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.cssn.cn/kgxc/kgxc_xccz/202303/t20230329_5616798.shtml", "https://www.cssn.cn/lsx/lsx_tpxw/202211/t20221120_5565356.shtml"]);
  accepted("HT-W20261105A-G002", "旧题名和 JPG 把宫城南侧作坊画成同时铸铜、镶嵌龙器、配水井渠系的完整王室百工院。考古资料支持铸铜和绿松石加工遗存与围垣分区，但具体同场作业、整套设施及完成品摆放缺少对应发掘依据。新图仅为两类遗物分区的现代发掘艺术示意，空间比例非实测；旧 JPG 未输入，非原图找回或超分。", ["https://www.eltxdmuseum.com/academic1/159?id=159", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml"]);
  accepted("HT-W20261028B-G006", "旧题名和 JPG 虽有二里头七孔玉刀、牙璋等真实器类，却把它们拼成夏王誓师、六师仪仗的同场军礼，无出土组合或仪式证据。新图仅以分开的展柜对照七孔玉刀与牙璋，器形细部为艺术推拟，不宣称同墓同用；旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.eltxdmuseum.com/mobile_cn/", "https://www.eltxdmuseum.com/precious1/507?id=507"]);
  accepted("HT-W20261028B-G010", "旧题名和 JPG 将盘龙城宫殿、大玉戈和铜圆鼎画成同一方伯检阅军旅现场，称鼎高90厘米、特定矿道与“前朝后寝”布局。盘龙城馆方记载杨家湾11号墓铜圆鼎通高85厘米，宫殿基址与器物并非同一房间出土的组合；具体职官、军礼和矿道无法据此还原。新图为现代馆内模型与分柜器物对照示意，非实物复制或现场照片；旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.plcsmuseum.com.cn/Exhibition/Detail/b0f0fc47-50bc-4eae-a683-afb49bb99a04", "https://www.plcsmuseum.com.cn/News/Detail/PLSummary", "https://archaeology.pku.edu.cn/info/1030/3487.htm"]);
  accepted("HT-W20261028B-G026", "旧题名中的中山王厝铁足铜鼎（469字铭文）与错金银虎噬鹿屏风座有实物依据；旧 JPG 却虚构伐燕凯旋、太庙献俘和同时铸鼎的典礼。新图仅作两器物馆内对照示意，铭文面不展示以免生成伪字，形制和纹饰非精确复制；旧 JPG 未输入，非旧 PNG 找回或插值放大。", ["https://wwj.baoji.gov.cn/zzzb/wbwy/202506/t20250605_1154911.html", "https://www.neac.gov.cn/seac/c103391/202212/1159815.shtml"]);

  accepted("HT-W20261029D-G081", "旧题名和 JPG 把城子崖与桓台史家、龙山／岳石／周不同时期城墙、东夷军士及器物拼成同一已证实军防现场。山东官方资料仅支持城子崖多期城墙叠压等考古事实。新图为现代剖面发掘艺术示意，层色与布局非实测；旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.sdxc.gov.cn/rdtj/202608/t20260815_18022915.htm"]);
  accepted("HT-W20261030G-G019", "《左传·昭公四年》仅述“夏启有钧台之享”，未证旧图的九鼎、九辩九歌、贡赋礼制、具体服冠和完整宫廷场景。新图只是朴素聚餐的传世文献想象，衣食均为艺术推拟；首稿疑似玉米状作物及无依据塔楼已弃用。旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://ctext.org/text.pl?if=en&node=19910&show=parallel", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552624.shtml"]);
  accepted("HT-W20261031A-G021", "陶寺弧形夯土基址及日出观测功能有考古讨论，但旧图把具体缝位、冬至校准、帝尧命羲和、漆尺及异处器物拼成实证同场。新图为低矮残存基址与现代研究者的解释示意，日出方位和遗迹布局并非实测；过高完整墙体的首稿已弃用。旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552680.shtml", "https://cssn.cn/kgxc/kgxc_kgdz/202503/t20250314_5857922.shtml", "https://ctext.org/shang-shu/canon-of-yao"]);
  accepted("HT-W20261102B-G002", "二里头铸铜、绿松石加工遗存有依据，但旧 JPG 将同场浇铸特定乳钉纹爵、VM3 墓出土绿松石龙及王室祭礼拼成已考证事件。新图只想象工匠察看陶范的可能工艺活动，人物、工具与工坊陈设非发掘复原；旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552684.shtml", "https://www.eltxdmuseum.com/precious1/507?id=507"]);
  accepted("HT-W20261103B-G008", "《史记·殷本纪》和《汤誓》保留商汤征伐的传世叙述，不能证旧图的鸣条精确战况、雷雨、大规模战车及人物肖像。考古资料指中原明确马车证据始见商晚期，与该故事所处早商开国时段不合。新图为小规模步兵交战想象，地点、人物与兵器细节均非实证；旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://ctext.org/wiki.pl?chapter=977439&if=gb&remap=gb", "https://ctext.org/shang-shu/speech-of-tang/ens", "https://www.cssn.cn/skgz/bwyc/202605/t20260515_5989874.shtml"]);
  accepted("HT-W20261105A-G009", "《左传·昭公四年》仅述“商汤有景亳之命”；《史记》《汤誓》是相关传世叙述，未证旧图所写战车七十乘、六千兵、雷雨奔袭、刻字竹简或特定会场。新图转为朴素口头集会的文献想象，人物及服饰非实证；旧 JPG 未输入，非旧 PNG 找回或放大。", ["https://ctext.org/text.pl?if=en&node=19910&show=parallel", "https://ctext.org/wiki.pl?chapter=977439&if=gb&remap=gb", "https://www.cssn.cn/skgz/bwyc/202605/t20260515_5989874.shtml"]);
  accepted("JT-EV-0005-MJ-01", "旧 JPG 所绘禹的容貌、家门与河道地点无原始影像可证。“过家门”是流传的治水叙事；新图仅作民间传说想象，人物、房舍与地形均为艺术设计，旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.ihchina.cn/art/detail/id/23637.html", "https://www.shidianguji.com/zh/book/SJwSMQvJLG/chapter/1m8ma9f9rn9rm"]);
  accepted("JT-EV-0005-ZS-01", "《史记·夏本纪》载禹勘定山川、组织治水，但不能据文献还原某日现场、服貌与具体河段。旧 JPG 的旗帜文字和场景为后设设计；新图为传世文献叙事想象，人物、地形与器具均非考古定论，旧 JPG 未输入，非原图找回或超分。", ["https://www.shidianguji.com/zh/book/SJwSMQvJLG/chapter/1m8ma9f9rn9rm"]);
  accepted("HT-W20261029E-G110", "旧题名和 JPG 将扶风齐家石玦作坊遗物与另处庄白一号青铜窖藏出土的史墙盘拼成同一早西周作坊，又虚构脚踏旋床及可辨铭文。考古研究分别记录齐家石材、坯件和工具；史墙盘属西周中期共王时器。新图用两个展柜分示，器形、馆舍与背景画非实物复制或真实现场；旧 JPG 未输入，非原图找回或放大。", ["https://www.cssn.cn/skgz/bwyc/202504/t20250411_5868863.shtml", "https://www.cssn.cn/kgxc/kgxc_kgxl/202306/t20230630_5664239.shtml", "https://www.cssn.cn/skgz/bwyc/202212/t20221228_5574599.shtml"]);
  accepted("AR-20261020-0004", "莫角山大型沙土相间台基、柱坑及遗址附近带榫卯木构件有馆方资料；旧 JPG 和提示词却给出规整脚手架、斗拱、铺瓦和五间宫殿的确定形制，证据不足。新图只是台基上木柱营造的假设示意，工匠、器具、榫接动作和空间布置均非发掘事实；旧 JPG 未输入，不是旧 PNG 找回或超分。", ["https://www.lzmuseum.cn/ZhongYaoYiZhi/2019771506777.html", "https://www.lzmuseum.cn/jgwmg/detail.aspx?artid=5114"]);
  accepted("AR-20261020-0010", "良渚博物院可证莫角山大型台基和房屋基址，不能据此确认旧 JPG 的王者朝会、铜鼎编钟、仪仗旗、彩绘立面及具体礼制。新图将场面降为未命名的聚集假设，木茅建筑、人物、坡道和活动都属艺术推拟；首稿把殿置于台基前方已弃用。旧 JPG 未输入，不是原图找回或超分。", ["https://www.lzmuseum.cn/ZhongYaoYiZhi/2019771506777.html", "https://www.lzmuseum.cn/jgwmg/detail.aspx?artid=5114"]);
  accepted("AR-20261020-0012", "发掘者确认石峁皇城台门址有广场、内外瓮城及门道，大台基南护墙和夹墙有实物遗存及部分石雕；旧 JPG 却在其上补造后世瓦顶斗拱宫殿、整齐砖石立面、铜鼎及精确浮雕。新图只作残存石砌门道与护墙的艺术示意，石雕纹样、具体方位和尺寸非实测；旧 JPG 未输入，不是旧 PNG 找回或放大。", ["https://atics.shu.edu.cn/info/1005/1763.htm", "https://www.cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);

  accepted("AR-20261020-0015", "发掘资料支持石峁皇城台夯土芯包石大台基、门址、护墙及台顶房址遗存，不能据此确认旧 JPG 所绘青瓦斗拱大殿、精确对称城门和脚手架工艺。新图仅作木柱营造假设示意；工匠、作业方法、门洞及台基立面非实测，旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml", "https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);
  accepted("AR-20261020-0021", "发掘者确认皇城台门址广场、外瓮城、南北墩台、石板上行门道及大台基护墙；旧 JPG 的王者大典、编钟铜鼎、旌旗、满场跪拜和宫殿立面缺具体证据。新图仅为门址前未命名人群聚集假设，人物、衣着、活动和石墙精确形状均为推拟；旧 JPG 未输入，非原图找回或放大。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml", "https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);
  accepted("AR-20261020-0022", "旧 JPG 把完整瓦顶飞檐宫殿、朱漆梁柱、巨大兽面门楣及宫灯当成石峁夜景；发掘资料仅能确认门址和护墙遗存，陶瓦虽提示高等级建筑，无法推出旧图的立面与灯具。新图为月夜火光假设，火把、人物、石墙和月位均非考古实录；旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml", "https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);

  accepted("AR-20261021-0024", "发掘者郭大顺记述女神庙半地穴多室、草拌泥墙、红白紫直线纹彩绘和炭化木柱；旧 JPG 却把它画成对称石砌宫殿、斗拱瓦顶与紧邻圆坛的施工现场，并虚构完整梁架和脚手架。新图仅作土木营造的一种假设，人物、工序、房间位置和屋架不等于发掘实测；旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.zywhyj.cn/Uploads/PdfFile/2023-12-12/6577c4c915d54.pdf#page=16", "https://files.chaoyang.gov.cn/files/ueditor/CYWLG/jsp/upload/file/20260521/1779331009178012605.pdf#page=64"]);
  accepted("AR-20261021-0029", "旧 JPG 用后世青瓦、脊兽、斗拱、红柱石阶画出雪夜宫殿；半地穴土木遗存不能决定上部屋顶形制，更不能证实某次雪夜。新图仅是假设的简朴茅土建筑雪景，屋顶、时节与地貌均非考古定论。首稿让彩绘墙直接淋雪，已弃用并改为仅在遮蔽门内可见；旧 JPG 未输入，非原图找回或放大。", ["https://www.zywhyj.cn/Uploads/PdfFile/2023-12-12/6577c4c915d54.pdf#page=16", "https://files.chaoyang.gov.cn/files/ueditor/CYWLG/jsp/upload/file/20260521/1779331009178012605.pdf#page=64"]);
  accepted("AR-20261021-0030", "旧 JPG 将女神庙画成带王者、钟鼎、熏炉、旌旗及大规模仪仗的后世宫廷大典。考古可证半地穴多室土木结构、泥塑与祭器，但无法还原某次祭礼的参与者、服装或动作。新图仅为四人摆放素陶器的假设场面，建筑、器物摆位和人物均为艺术推拟；旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.zywhyj.cn/Uploads/PdfFile/2023-12-12/6577c4c915d54.pdf#page=16", "https://files.chaoyang.gov.cn/files/ueditor/CYWLG/jsp/upload/file/20260521/1779331009178012605.pdf#page=64"]);

  accepted("AR-20261021-0032", "F901发掘可证约420平方米的多室房址、主室与门前棚廊柱基，不能据此确定旧 JPG 的瓦顶、斗拱、朱漆彩绘及巨型石阶。正面主室出入口与内部侧向门道也不能合称五个正面大门。新图的木茅屋顶、立面、色彩及新建状态均为假设；旧 JPG 未输入，非旧 PNG 找回或超分。", ["https://www.gsggw.gov.cn/FormDetailsGSGGW/929D05C7-6CAC-4408-862D-E3B72E6BF53C.html", "https://nieer.cas.cn/xwdt/kydt/202408/t20240823_7310341.html", "https://zwfw.gansu.gov.cn/qinan/tszl/wyzczjj/WYZCZ5457/art/2022/art_781f82f4fa3442d08dfa66fabc89b2eb.html"]);
  accepted("AR-20261021-0040", "F901的面积、房址布局与硬质居住面支持公共活动场所的研究解释，不能还原旧 JPG 的皇家盛典、编钟铜鼎、仪仗旌旗、香炉或人物身份。新图仅为前院普通聚集假设；人物、服装、器物摆放和上部建筑均非发掘事实，旧 JPG 未输入，非原图找回或放大。", ["https://www.gsggw.gov.cn/FormDetailsGSGGW/929D05C7-6CAC-4408-862D-E3B72E6BF53C.html", "https://nieer.cas.cn/xwdt/kydt/202408/t20240823_7310341.html", "https://zwfw.gansu.gov.cn/qinan/tszl/wyzczjj/WYZCZ5457/art/2022/art_781f82f4fa3442d08dfa66fabc89b2eb.html"]);
  accepted("AR-20261021-0041", "郑州考古资料支持双槐树的三重环壕、大型夯土建筑基址及一门三道门道遗存；旧 JPG 将它们与九陶罐拼成完整瓦顶斗拱宫院，具体立面、器物同场与尺度不能由发掘确认。新图仅作环壕和低矮基址地貌示意，壕沟轮廓、门位与空间比例非实测图或航拍；旧 JPG 未输入，非原图找回或超分。", ["https://public.zhengzhou.gov.cn/D1101X/8808186.jhtml", "https://wwj.zhengzhou.gov.cn/wwyw/10087805.jhtml"]);

  accepted("AR-20261021-0044", "旧 JPG 与原提示词将双槐树二号院落画成带瓦顶、斗拱、砖料和青铜构件的后世宫殿，又混入另一位置的九陶罐遗存。发掘可证夯土基址及承重木柱痕迹，不能确定完整上部建筑。新图只是假设性的木柱营造场面；木柱排布、服饰和工序均非实测，旧 JPG 未作为输入，也非旧图放大或找回。", ["https://www.cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431554.shtml", "https://public.zhengzhou.gov.cn/D1101X/8808186.jhtml"]);
  accepted("AR-20261021-0050", "旧 JPG 用后世钟鼎、熏炉、旌旗和大规模朝会编造双槐树的典礼。考古记载二号院落南门一门三道，但并无此次礼仪的史料，也不能据遗迹直接确定门楣高度和外观。新图仅表现普通人群的假设性活动；陶器、衣着和门体形制须作艺术推拟，旧 JPG 未输入，非旧图放大或原图找回。", ["https://www.cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431554.shtml", "https://public.zhengzhou.gov.cn/D1101X/8808186.jhtml"]);
  accepted("HT-N20261029-G038", "旧 JPG 与原提示词把四台第一期（距今约一万零四百至九千年）的半地穴房址和第二期才见的镶石叶骨刀、后世冠服青铜混在一起，还虚构王庭、规整石墙与四十余座同一期房址。发掘报告分期明确：新图只用小型半地穴房址、柱洞、灶迹、细石叶和陶片作第一期发掘示意。人物是现代考古人员；遗址形状及出土物摆放为艺术示意，不是现场照片、测绘图或原图找回。", ["https://www.hbswwkg.com/2024-07/19/content_9209487.html", "https://wenwu.hebei.gov.cn/system/2024/01/25/030274672.shtml"]);

  accepted("HT-W20261029E-G104", "旧 JPG 和原提示词把阶梯护坡、南护墙石雕、皇城台其他堆积中的万余枚骨针、夏至王族祭礼与后世衣冠拼成一幕。考古资料并未证实具体九级、祭礼或骨针作坊贴着南护墙。新图只推拟石砌护坡和顶端大台基的体量；具体石雕另见 #666，骨针未画。几何和基址细节并非实测复原，旧 JPG 未输入。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml", "https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);
  accepted("HT-W20261031A-G001", "旧 JPG 把南护墙画成整排巨大神面装饰和完整王宫，并配羽冠首领、后世衣冠、青铜陈设。发掘证实南护墙及倒塌堆积出土多件石雕，部分仍嵌于墙面，却不能据此认定旧图的重复巨面、殿堂外观或王族巡视事件。新图以一块人面纹石和现代记录人员作发掘示意；纹样及具体位置非原物复制，旧 JPG 未输入。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml", "https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);
  accepted("HT-W20261031A-G003", "旧 JPG 和原提示词将莫角山约三十万平方米人工土台、三座次级土台和房屋基址直接画成已复原的覆瓦宫殿及王室登殿仪式，还混入后世冠服。发掘和博物院资料支持土台规模、三座土台及多处大型房址，不能锁定完整屋顶、柱廊外观或具体仪式。新图只画土台与基址；断面、水道和布局为概念推拟，旧 JPG 未输入。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552730.shtml", "https://www.lzmuseum.cn/ZhongYaoYiZhi/2019771506777.html", "https://www.lzmuseum.cn/jgwmg/detail.aspx?artid=5114"]);
  accepted("HT-W20261101A-G001", "旧 JPG 与原提示词把河姆渡较早的干栏长屋遗存、第二文化层方形木构水井、完整井亭和取水人物拼成同一时刻。官方资料证实水井约两米见方、四壁密排木桩；井亭仅为推测。新图只推拟水井木桩与方框结构，不把长屋和水井画成同时发生的场景。完整框架、水位、植被和榫接细节并非发掘原貌；旧 JPG 未输入。", ["https://sxsk.sx.gov.cn/art/2025/3/12/art_1229811755_58722548.html", "https://www.mct.gov.cn/ggfw/zyjzzt/zhanlan/zhanlanwqhg/202311/t20231127_949939.html", "https://www.chnmuseum.cn/fw/zyzfwfc/202206/t20220617_256504.shtml"]);
  accepted("HT-W20261101A-G002", "旧 JPG 与原提示词混合齐家坪、大何庄房址及大何庄墓地的石圆圈，还虚构大巫祭天、屋前卜骨和后世式服饰。大何庄发掘资料指出7号房为方形浅竖穴，涂白灰面，有中央灶、四角和外围柱洞；石圆圈位于墓地。新图仅表现7号白灰面房址的发掘示意；白灰完整度、柱洞位置及发掘人员为艺术处理，旧 JPG 未输入。", ["https://www.gsyongjing.gov.cn/yjx/zmyj/yjjy/YZYJ/art/2025/art_03f632e806664f45be83dcbb9d90c5a0.html"]);
  accepted("HT-W20261102A-G001", "旧 JPG 和原提示词把谭家岭城垣环壕、印信台黄土台基与套缸、三房湾陶杯及玉器合成一场祭祀典礼，并把套缸画成竖立的一排大罐。湖北省考古研究院资料说明印信台发掘有5座人工黄土台基及多组口底相接的套缸，却未证实旧图的人物、祭火或集景关系。新图只画一段横向半埋的套缸与台基边缘；器形、排列和土层为示意，旧 JPG 未输入。", ["https://m-www.hbkgy.com/kgcz/p/6976.html", "https://www.tianmen.gov.cn/zjtm/rwls/wwkg/202011/t20201118_3036241.shtml"]);

  accepted("HT-E20261020-G045", "旧 JPG 与原提示词把西北马家窑文化新石器旋纹陶罐误置于后世宫廷少府进贡场景，并虚构官服、朱漆托盘及铭文。克利夫兰艺术博物馆仅证实馆藏 2004.64 为公元前 3300–2650 年旋纹彩陶罐；新图依据其文字档案独立生成单件器物形制示意，旋纹细节并非实物精确复刻。馆方 Open Access 原始实物照片是该馆藏的更精确证据；旧 JPG 未输入。", ["https://www.clevelandart.org/art/2004.64"]);
  accepted("HT-E20261020-G049", "旧 JPG 与原提示词将公元前 2650–2350 年马家窑半山期鸟形瓮放进后世官员进贡与核验宫殿。馆方档案只支持抽象鸟形器、红黑彩绘和器物尺寸；新图据文字独立生成一件器物，鸟喙、尾部及纹饰具体形态为艺术推拟，不是馆藏实物原照。馆方 Open Access 实物照片更准确；旧 JPG 未输入。", ["https://www.clevelandart.org/art/2007.276"]);
  accepted("HT-E20261020-G164", "旧 JPG 与原提示词给公元前约 3000–2500 年甘肃新石器陶瓶添加后世少府官员、宫殿、托盘与铭文。馆方仅证实馆藏 1930.333 为双耳卵形陶瓶、短外撇颈、红黑彩绘连续菱格纹，高 20.4 厘米，未给出更细文化归属。新图仅作器形推拟，菱格细节不是实物照片的精确复刻；馆方 Open Access 实物照片更准确，旧 JPG 未输入。", ["https://www.clevelandart.org/art/1930.333"]);

  accepted("HT-E20261020-G175", "旧 JPG 与原提示词把公元前约 3300–2000 年马家窑文化三角纹彩陶罐置于后世宫廷进贡、官员核验场景。克利夫兰艺术博物馆档案只支持馆藏 2017.21 的年代、地域、器形、彩绘和尺寸；本图按文字独立生成单件器物，三角纹与磨损细节是推拟，馆方开放原照才是该实物的精确证据。", ["https://www.clevelandart.org/art/2017.21"]);
  accepted("HT-E20261022-G012", "旧图与原提示词把良渚反山 M12 玉琮王放进后世兰台秘阁，并写成“六节半”。良渚遗址方资料记录此器高约 8.8 厘米、最宽 17.6 厘米、重约 6.5 公斤，四面中间直槽各刻两个神人兽面纹。本图只作矮宽器形示意，纹饰细节不是出土实物的精确复刻。", ["https://www.lzsite.cn/KaoGuZhiShi/2023222362226.html"]);
  accepted("HT-E20261022-G018", "旧 JPG 与原提示词把卡若双体陶罐放进后世秘阁校书场景，还添了未经馆方资料证实的兽首。昌都市政府资料记录其高约 19 厘米、黄陶双袋形腹相连、侈口直颈，双腹分别饰三角折线和菱形纹；本图只作双体器形与朱墨纹饰推拟，不是西藏博物馆实物原照。", ["https://www.changdu.gov.cn/cdrmzf/c100359/202311/eee3f02806634172a74dc45569c97cb2.shtml", "https://karuo.changdu.gov.cn/krqrmzf/c105705/202607/ddf3f06720554809a659676982baa2ac.shtml"]);

  accepted("HT-E20261024-G001", "旧 JPG 与提示词把新石器时代舞蹈纹彩陶盆放入后世兰台官员校书场景，且误称青海省博物馆藏原件。国博与故宫资料支持上孙家寨出土、盆内三组各五人的连臂舞蹈纹；原件藏中国国家博物馆，青海省博物馆有复制品。本图按文字独立生成盆形与纹饰示意，具体人形和磨损不等于原件精确复刻。", ["https://www.chnmuseum.cn/sp/gbzp/jpwwb/202609/t20260915_282581.shtml", "https://www.dpm.org.cn/explode/others/210385.html", "https://www.sport.gov.cn/whzx/n15244/c23701900/part/23701978.pdf"]);
  accepted("HT-E20261024-G008", "旧 JPG 与提示词把相隔时代的河姆渡牙雕、良渚反山玉琮和后世兰台官员合景。国博河姆渡特展记载双鸟朝阳蝶形器长 16.6 厘米、宽 5.9 厘米，河姆渡出土、浙江省博物馆藏，中心同心圆纹，两侧各一鸟。本图只示意牙雕，未把玉琮混入；具体刻线和外廓并非馆藏实物精确原照。第一稿多画两只鸟，已弃用。", ["https://www.chnmuseum.cn/portals/0/web/zt/202311hmdwh/", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202008/t20200824_247260.shtml"]);
  accepted("HT-E20261024-G056", "旧 JPG 与提示词把马家窑半山期曲线纹陶罐放入后世秘阁官员校书场景。克利夫兰艺术博物馆馆藏 1930.332 记载公元前 2650–2350 年、陶胎彩绘，器身圆鼓、颈部网格纹、肩部双小耳和曲线纹；本图按文字独立生成器形示意，纹样细节不是馆藏实物原照。馆方开放图片才是精确实物证据。", ["https://www.clevelandart.org/art/1930.332", "https://www.clevelandart.org/open-access"]);
  accepted("HT-E20261024-G064", "旧 JPG/提示词将红山新石器玉钺放进后世兰台官署。克利夫兰艺术博物馆记录馆藏 1991.6 为蛇纹石盘钺，约公元前 4700–2920 年，整体约 13.3 厘米；新图只据文字作不对称器形示意，石纹和磨损并非精确复刻。馆方开放实物原照更准确。", ["https://www.clevelandart.org/art/1991.6"]);
  accepted("HT-E20261025-G052", "旧 JPG/提示词把公元前 3000–2000 年的素面穿孔玉璧置于后世秘阁校书场景。克利夫兰艺术博物馆记录馆藏 1915.627 直径 23.5 厘米、孔径 7 厘米；新图仅为器形及自然石纹示意，并非实物原照或纹理精确复刻。", ["https://www.clevelandart.org/art/1915.627"]);
  accepted("HT-E20261026-G005", "旧图把良渚反山 M12 玉琮与相隔久远的越国伎乐铜屋及后世学士拼成同一现场。玉琮已由 #675 单独示意；此图只表现绍兴坡塘 306 号墓所出铜屋的三开间敞口、侧面格栅、屋顶鸟形饰和六个跪坐人物。具体铸纹及乐器为 AI 推拟，并非浙江省博物馆原照。", ["https://sxwg.sx.gov.cn/attach/0/ed4cdf45388d488babfcae931a1b62bc.pdf#page=104", "https://www.lzsite.cn/KaoGuZhiShi/2023222362226.html"]);

  accepted("HT-E20261026-G006", "旧 JPG/提示词把商代苏埠屯亚醜铜钺、更早的大汶口陶壶及后世学士拼进同一现场，并写入一手资料未证实的精确齿数。济宁市文旅局记载铜钺长 32.7 厘米、刃宽 34.5 厘米，方内双穿、弧刃和透雕人面；本图仅按器形作 AI 示意，面纹、包浆与铭文位置不作实物精确复刻。", ["https://whlyj.jining.gov.cn/art/2015/9/21/art_65778_1481824.html"]);
  accepted("HT-E20261026-G056", "旧 JPG/提示词把齐家文化双耳陶器放进后世宫廷校书现场。克利夫兰艺术博物馆记录馆藏 1971.228 为甘肃齐家坪类型、约公元前 2000–1500 年磨光红陶双耳杯；新图只示意单件圆腹、敞颈、双耳及无彩绘器表。磨损细节不等于馆方原照。", ["https://www.clevelandart.org/art/1971.228"]);
  accepted("HT-E20261026-G064", "旧 JPG/提示词把公元前 3000–2000 年的素面玉璧放进后世学士院。克利夫兰艺术博物馆记录馆藏 1915.628 外径 21.2 厘米、孔径 5.7 厘米，具有暖褐、青绿与深褐天然石纹；它不同于已由 #681 示意的 1915.627。新图不精确复刻馆方实物石纹，原照更准确。", ["https://www.clevelandart.org/art/1915.628"]);

  accepted("HT-E20261026-G071", "旧 JPG/提示词把新石器至商时期玉璋放进后世集贤殿校书场景。克利夫兰艺术博物馆馆藏 1915.673 记载其约公元前 2500–1500 年、软玉材质，左端一孔方柄与两处方突，右端为斜凹刃；新图只作器形示意，馆方开放实物原照更精确。", ["https://www.clevelandart.org/art/1915.673"]);
  accepted("HT-E20271027-G142", "旧 JPG/提示词把约公元前 2500–1500 年玉戈放入后世尚衣冠服验视情节。克利夫兰艺术博物馆馆藏 1952.580 为软玉戈，左侧方柄有两孔、上缘有鸟形钩突、下缘有小突起；新图只据馆藏文字作器形推拟，不是馆方实物原照。", ["https://www.clevelandart.org/art/1952.580"]);
  accepted("HT-W20261019-G002", "旧图把红山 C 形玉龙放在无证的官作督造现场，并将祭天祈雨说成实录。国博资料证实其为 1971 年内蒙古翁牛特旗三星塔拉出土、高 26 厘米的墨绿岫岩玉雕，短吻细目、长鬣、卷尾且无角无肢；新图仅为形制示意。首稿颈鬣酷似角，已弃并重绘。", ["https://www.chnmuseum.cn/portals/0/web/zt/202012yulongzt/", "https://m.chnmuseum.cn/portals/0/web/zt/100n/guobao_content-3.html"]);

  accepted("HT-W20261019-G003", "旧图和提示词把良渚反山 M12 玉琮放入后世官作、书吏与周汉服饰场景。良渚遗址官方资料记述玉琮王约高 8.8 厘米、宽 17.6 厘米、重 6.5 千克，四面中心竖槽各有上下两组神人兽面纹。新图仅据器形资料从斜上角度推拟，纹饰并非实物精确复刻，也不是找回的原 PNG。", ["https://www.lzsite.cn/KaoGuZhiShi/2023222362226.html"]);
  accepted("HT-W20261019-G111", "旧图和提示词把新石器时代玉人放入后世官仪情节。克利夫兰艺术博物馆 1953.628 记载其高约 14.6 厘米，牛首四角、人身坐姿、双手置膝，肩上两孔内部相通，红山文化归属为“可能”。新图的肩孔外观可见，但不能据图确认内部相通，故只作形制示意；馆方开放原照更适合核对实物。", ["https://www.clevelandart.org/art/1953.628"]);
  accepted("HT-W20261019-G125", "旧图和提示词把齐家文化玉刀放入后世官作情节，旧标题也没有点明齐家文化。克利夫兰艺术博物馆 2009.83 将其断为约公元前 2000–1700 年，软玉刀长 35.2 厘米、厚仅 2 毫米，上缘三孔。新图只作单件器形推拟，不是馆方实物原照或精准测绘。", ["https://www.clevelandart.org/art/2009.83"]);
  accepted("HT-W20261019-G177", "旧图和提示词将良渚玉璧放入后世情节。克利夫兰艺术博物馆 1917.974 为良渚文化素面玉璧，直径 32 厘米、厚 1 厘米、孔径 5.4 厘米，约公元前 3300–2200 年。新图仅依文字资料示意器形与石色；具体石纹为 AI 创作，不是馆方实物原照。", ["https://www.clevelandart.org/art/1917.974"]);
  accepted("HT-N20261029-G035", "旧提示词把跨多个遗址与年代的资料拼为确定的台阶式海滨聚落和独木舟场景。福建省文物部门记述壳丘头新石器遗存约距今 6500–6000 年，见贝丘、夹砂陶和小型梯形石锛。新图只示意这些证据类型，探沟形状、器物摆放与海岸视角均为 AI 创作，非现场原照。", ["https://wlt.fujian.gov.cn/zwgk/ztzl/bmwu/202407/t20240717_6484901.htm"]);
  accepted("HT-N20261029-G036", "旧提示词把遗址平面与建筑布局说得过于确定。考古报道记载仙居下汤上山文化遗存约距今 9300–8400 年，见自然土台、浅环壕、柱洞、红烧土活动面及东、北侧人工土墩。新图仅依据上述要素推拟地貌；土墩数目、相对距离和壕沟轮廓不等于测绘成果。", ["https://www.cssn.cn/lsx/lsx_kgx/202503/t20250313_5857555.shtml", "https://wgltj.zjtz.gov.cn/module/download/downfile.jsp?classid=0&filename=7d5b9ad392984a8aa689b46270b4611d.pdf#page=12"]);

  accepted("HT-N20261029-G037", "旧图把磨盘山近四千年不同时期的遗存拼成中原贵族同场活动，并将码头与多期器物写成同出。郎溪县政府和南京大学资料记载南漪湖东岸西部台地、马家浜至西周—春秋连续堆积及崧泽时期土台墓地。新图只示意地层与土台地貌；探沟形状、地层颜色及陶片位置是 AI 创作，不是发掘照片或测绘图。", ["https://www.ahlx.gov.cn/OpennessContent/show/3411542.html", "https://www.nju.edu.cn/info/1056/368931.htm"]);
  accepted("HT-N20261029-G042", "旧题把寺墩土墩确定为二十米高人工阶梯祭坛及双水系城池，又把 M3 玉琮数写成 32；相关报道为 33 件。南京博物院年度考古报告记述原土墩约高 20 米、约 100×80 米，内外两重环状水系及墩北建筑线索；外围水系性质仍在研究。新图只推拟土墩与环水地貌，不把河道画成已定案城墙或人工护城壕，亦非实测平面。", ["https://www.njmuseum.org.cn/files/nb/news/files/2025/03/19/1d8a6413ecde1fcc406ea74d7404fc72.pdf#page=78", "https://www.ccdi.gov.cn/lswhn/wenhua/202308/t20230804_280489.html"]);
  accepted("HT-W20261029B-G130", "旧提示词把齐家制石玦与云塘制骨、车马器装配及王室司工拼成一个工场。周原考古研究将齐家北制石玦和云塘制骨分别列为作坊；齐家出土石料废屑及毛坯、圆饼、圆环和环块等半成品。官营性质仅是可能解释，具体匠人、棚屋和磨制动作无现场记录。新图只示意齐家石玦制作，不画同场骨笄或王室监工。", ["https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=2712#page=1", "https://www.nopss.gov.cn/n/2015/0721/c358214-27339218.html", "https://archaeology.pku.edu.cn/info/1030/3483.htm"]);
  accepted("HT-W20261029E-G101", "旧提示词把良渚老虎岭筑坝放到黄河或周汉礼服场景，并加入玉冠首领、木质水准尺、数千役夫及竹筏运输。良渚遗址公布的 T2 剖面记录青膏泥底层、草裹泥高垄及坝芯、外侧护坡；具体施工人员、动作、地貌与原貌未获证实。新图仅作草裹泥坝体结构与劳动场面的艺术推拟，非考古剖面实测图。", ["https://www.lzsite.cn/wap/details.aspx?id=2934"]);
  accepted("HT-W20261029E-G102", "旧提示词把钟家港巨型木构件、十米宫殿榫卯梁、独木舟码头与玉作坊画成同一确定现场。良渚遗址和良渚博物院资料支持古河道出土多件大型加工木料、部分有榫卯，木料可能用于大型建筑，工场用途仍属推断。新图仅示意河泥中的加工木料，榫头形状、摆放与岸线为 AI 创作，不是实物原照或码头测绘。", ["https://www.lzsite.cn/wap/details.aspx?id=2936", "https://www.lzmuseum.cn/LiangBoXinWen/2024314425314.html"]);
  accepted("HT-W20261029E-G103", "旧提示词把南城门陶排水管、双轮车辙、具体施工匠人及后世服饰并置。中国国家博物馆记述南门门道下三条陶管断面呈倒品字形，细端套入粗端并由北向南排水；河南考古资料另报道城内车辙，不等于车辙直接压在本图管线之上。新图只作地下管道与土路关系的剖面示意，城墙和管节细节非实测复刻。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210722_250791.shtml", "https://hnswwkgyjy.cn/NewsView.php?News_ID=1161"]);

  accepted("HT-W20261029E-G116", "旧题把新津宝墩古城写成精确的二百七十万平方米双城防洪大堤与稻作水工现场。成都博物馆资料记为约 276 万平方米、内外两重城墙及外侧宽深壕沟；排水泄洪为功能解释，不等于有成套引水灌溉网。新图只示意土墙、壕沟和河流台地关系，墙体坡度、房屋和田地位置均为 AI 推拟，非实测平面或现场照片。", ["https://www.cdmuseum.com/xinwen/202011/1835.html", "https://www.cdmuseum.com/wenhua/201903/371.html"]);
  accepted("HT-W20261030G-G005", "旧题把“老虎岭”写成“老虎山”，又将秋坞当作低坝。良渚遗址资料将老虎岭、秋坞列于谷口高坝，将鲤鱼山列于平原低坝，另有塘山山前长堤，外围合计 11 条堤坝；防洪、运输、用水属系统功能的初步推测。新图仅把这三类地貌作组合示意，水体、坝位和数量并非真实测绘，不画缺证的竹筏运输。", ["https://www.lzsite.cn/wap/details.aspx?id=2186", "https://www.lzsite.cn/wap/details.aspx?id=2934"]);
  accepted("HT-W20261030G-G009", "旧提示词把云塘作坊画成有专用牛骨浸润水池、王室司工与严密流水线的现场。故宫学术季刊所据发掘简报记云塘大量牛等肢骨废料、骨笄半成品及铜锯、铜刀、铜钻和砺石，周原研究确认专业化制骨作坊；未能据此确认旧图的浸骨池和监造身份。新图只示意骨笄磨制，人物、棚屋与动作均为艺术推拟。", ["https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=4789#page=16", "https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=2737#page=2", "https://www.nopss.gov.cn/n/2015/0721/c358214-27339218.html"]);
  accepted("HT-W20261031A-G006", "旧提示词把石峁皇城台写成已证实的骨乐器工坊，并将二十余件骨口簧、万余枚骨针、青铜小刀与藏玉于墙拼为同一现场。发掘者综述记述万余骨针及制作链材料，认为台顶**可能**有大型制骨作坊；口簧另有不少于二十件。新图只示意骨针磨制，人物、工位、石锯与具体动作并非发掘原貌。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml"]);
  accepted("HT-W20261101A-G009", "旧图把 170 余件骨耜全称完整，并连同独木舟运粮、干栏谷仓画为同一实录。国博资料为河姆渡出土 170 多件骨耜，常用大型哺乳动物肩胛骨、木柄和藤条绑缚；河姆渡本址尚未发现独木舟实物。新图仅推拟一件装柄骨耜，刃齿、横孔和磨损不是馆方藏品的精确复刻。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202008/t20200824_247228.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/202311hmdwh/"]);
  accepted("HT-W20261103B-G001", "旧提示词将早期研究的十一条坝体当作全部，并把五十一道河道水门、王室首领和竹筏运巨石玉料写成定案。良渚遗址资料记述原十一条高坝、低坝及塘山长堤组成的核心系统；后续调查又在原十一条之外发现二十余条新坝。新图只推拟山谷高坝、平原低坝和水网的相对关系，不是精确地图或坝体总数。", ["https://www.lzsite.cn/wap/details.aspx?id=2934", "https://www.lzsite.cn/wap/details.aspx?id=2186", "https://www.lzsite.cn/wap/details.aspx?id=3681"]);

  accepted("HT-W20261105A-G001", "旧提示词把良渚误置商周中原礼乐语境，穿入后世礼服，并将十一坝、运玉巨木竹筏、莫角山宫殿和特定首领拼成同一实录。遗址资料只支持早期研究的高低坝核心系统及草裹泥筑坝材料，后续又发现更多坝址。新图推拟一条山谷高坝与匿名水工，天气、施工瞬间及坝体形状均非实测复原。", ["https://www.lzsite.cn/wap/details.aspx?id=2934", "https://www.lzsite.cn/wap/details.aspx?id=2186", "https://www.lzsite.cn/wap/details.aspx?id=2688"]);
  accepted("HT-W20261031A-G020", "旧提示词把皇城台石雕、骨口簧、玉钺和“百巫会盟”合成已证实的落成盛典，并把跨发掘年度的石雕数量都画在同一面墙上。发掘者资料证实南护墙石雕及其他分散发现，却无此盟会实录。新图只推拟石砌南护墙上的一处浅浮雕，图案、位置和完整墙貌均非原件复制。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552637.shtml", "https://www.cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431519.shtml"]);
  accepted("HT-W20261101A-G010", "旧提示词虚构春分祭日现场，将莒县陵阳河和泰安大汶口的不同出土物拼为同场，并将朱彩“日月山”释读当作定论。国博记载陵阳河刻符陶尊所属器类为夹砂、厚壁、筒形深腹、尖底，刻符与文字关系尚待讨论。新图只作器形和抽象刻符推拟，图案不代表任何真实出土刻符。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202008/t20200824_247250.shtml", "https://m.chnmuseum.cn/portals/0/web/zt/gudai/detail1.html", "https://shandong-chorography.org/database/a/section/70/article/33/?reflow=original"]);
  accepted("HT-W20261101A-G011", "旧提示词将皇娘娘台、齐家坪与异地铜镜拼成诸部会盟，并套入后世周礼服饰。故宫博物院论文记述皇娘娘台 M48 出土多件玉石璧，部分工粗、厚重且不平整；不能据此还原会盟现场。新图仅为少数玉石璧的形制示意，并非对应实物照片或材质鉴定。", ["https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=3373#page=3", "https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=5046#page=12"]);
  accepted("HT-W20261102A-G011", "旧提示词把贾湖酿造残留、七孔骨笛、龟甲和秋收祭仪说成一场可实证事件。河南博物院记述贾湖有七孔、长 23.1 厘米的骨笛；化学研究支持贾湖发酵饮料，却不能证明这些事物同场出现。新图仅为骨笛器型示意，不是馆藏实物的等比例复刻。", ["https://www.chnmus.net/ch/collection/treasure/details.html?id=508164979145447651", "https://www.chnmus.net/sitesources/hnsbwy/page_pc/2019n518gjbwgr/clzl/article6b52b9af49ba4df4917e81f63cc7d858.html", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6600912/"]);
  accepted("HT-W20261102B-G001", "旧提示词把反山 M12 的玉琮王、玉钺王挪到莫角山，虚构神王燎祭现场。良渚遗址官方资料确认莫角山大土台及大莫角山、小莫角山、乌龟山三座台基和沙土广场；不能据此确定具体地上建筑和人物活动。新图仅推拟地貌，画面中的小屋与行人也属示意。", ["https://www.lzsite.cn/KaoGuZhiShi/2023112184113.html", "https://www.lzsite.cn/YiChanZhanShi/2023131424139.html", "https://www.lzsite.cn/wap/details.aspx?id=2186"]);

  accepted("HF-20261015-0119", "旧提示词将伊陟四十岁面貌、进贤冠和象牙手板，以及庭院桑谷异木前的直谏动作写成史实。《史记·殷本纪》记其为伊尹之子、太戊时为相，并载祥桑谷传说；并无肖像或这一具体朝堂场面。新图是无背景器物的人物想象像。", ["https://upload.wikimedia.org/wikipedia/commons/4/4c/NLC892-411999012208-3135_%E5%8F%B2%E8%A8%98_%E7%AC%AC1%E5%86%8A.pdf#page=32"]);
  accepted("HF-20261015-0120", "旧提示词将巫咸写成有确证的神医、天文学家和乐官，并虚构二十八宿骨簪、观象台及五十岁面貌。《史记·殷本纪》在太戊故事中记巫咸之名，不提供真实容貌或上述职业与器具的同期证据。新图仅是人物想象肖像。", ["https://upload.wikimedia.org/wikipedia/commons/d/d7/NJlib-0114455-0002_%E5%8F%B2%E8%A8%98%E6%B8%AC%E8%AD%B0%E4%B8%80%E7%99%BE%E4%B8%89%E5%8D%B7.pdf#page=89", "https://upload.wikimedia.org/wikipedia/commons/4/4c/NLC892-411999012208-3135_%E5%8F%B2%E8%A8%98_%E7%AC%AC1%E5%86%8A.pdf#page=32"]);
  accepted("HF-20261015-0125", "旧提示词把祖甲四十五岁容貌、黑玉方冕、百枚卜骨及其亲手刻写周祭日程表写成实录。传世《史记》《尚书》对祖甲评价不一；甲骨与继位研究也不能还原其面相或这一场面。新图只作中性人物想象像，远处铜器为无名时代氛围陈设。", ["https://upload.wikimedia.org/wikipedia/commons/4/4c/NLC892-411999012208-3135_%E5%8F%B2%E8%A8%98_%E7%AC%AC1%E5%86%8A.pdf#page=32", "https://ctext.org/shang-shu/against-luxurious-ease", "https://doi.org/10.1017/eac.2023.1"]);
  accepted("HF-20261022-0001", "旧提示词将外丙的精确公元前年表、三十五岁面相、章甫高冠和亳都与伊尹议政写成史实。《史记·殷本纪》记载其继位及短暂在位，但没有可核验的真实肖像、服制或这一议政场面。新图只作想象肖像。", ["https://www.shidianguji.com/book/NGJ892411999012171120038/chapter/1lv0be9vohvzm"]);
  accepted("HF-20261022-0002", "旧提示词将祖乙四十八岁容貌、公元前年代、今邢台的巍峨城阙、金冠及与名相制定新都龟甲图说成实录。《史记·殷本纪》传述祖乙迁邢、殷复兴，却没有真实面貌、具体城貌或该议事物证；巫咸、巫贤的传本文字亦有异同。新图只作人物想象像，远处地貌不指认为邢都。", ["https://www.shidianguji.com/book/NGJ892411999012171120038/chapter/1lv0be9vohvzm"]);
  accepted("HF-20261022-0003", "旧提示词将武乙‘射天’故事、千乘军阵、四马战车、血囊与具体甲胄当作可实拍的同场史实。《史记·殷本纪》载此传世叙事，不能据此还原真实容貌和现场；故宫藏卜骨的断代亦标有‘武乙（文丁？）’疑问。新图只作无战阵、无射天动作的想象肖像。", ["https://www.shidianguji.com/book/NGJ892411999012171120038/chapter/1lv0be9vohvzm", "https://upload.wikimedia.org/wikipedia/commons/d/d4/SSID-12461101_%E7%99%BE%E5%A4%A7%E5%AE%B6%E8%A9%95%E8%A8%BB%E5%8F%B2%E8%A8%98_1.pdf#page=43", "https://www.dpm.org.cn/collection/impres/234491.html"]);
  accepted("HF-20261022-0004", "旧提示词把帝乙的具体面相、王服、亲征及“帝乙归妹”联姻写成同场实录。《史记·殷本纪》仅记录帝乙继位及子嗣等传世叙述，无真实肖像或这一联姻现场的考古定案。新图只作中性人物想象像。", ["https://upload.wikimedia.org/wikipedia/commons/2/26/NAJDA-279-0008_%E5%8F%B2%E8%A8%98_%E6%9C%AC%E7%B4%80%E7%AC%AC1-3.pdf#page=110"]);
  accepted("HF-20261023-0001", "旧提示词将成汤太子太丁的面容、太子衣冠及宫廷交接还原成可见史实。《史记·殷本纪》只说成汤崩后太子太丁未立而卒、由其弟外丙继位；没有年龄、死因和真实肖像。新图仅为早期同名人物的想象像，明确区别商末太丁。", ["https://upload.wikimedia.org/wikipedia/commons/6/6d/SSID-12529422_%E6%AC%BD%E5%AE%9A%E5%8F%B2%E8%A8%98_%E5%8D%B71-4.pdf#page=161"]);
  accepted("HF-20261023-0010", "旧提示词将祖辛的面貌和王服写为考证还原。《史记·殷本纪》记祖乙崩后子祖辛继位，但不提供真实肖像、确切衣着或可重演的具体画面。新图只作想象人物。", ["https://upload.wikimedia.org/wikipedia/commons/8/81/SSID-13466922_%E5%8F%B2%E8%A8%98_%E5%8D%B71-4.pdf#page=166"]);

  accepted("HF-20261023-0013", "《史记·殷本纪》记南庚为沃甲之子、祖丁之后继位；《竹书纪年》传本有自庇迁奄的记载，但不能据此复原迁都现场及宫阙。旧提示词的确切年号、容貌、衣冠和曲阜遗址“考证还原”均缺乏对应的一手图像证据。新图只是含营建背景的想象像。", ["https://www.shidianguji.com/zh/book/CADAL01034053/chapter/1l47whlinzqje", "https://ctext.org/zhushu-jinian/nan-geng/zh", "https://zh.wikisource.org/zh-hans/%E4%BB%8A%E6%9C%AC%E7%AB%B9%E6%9B%B8%E7%B4%80%E5%B9%B4%E7%96%8F%E8%AD%89/%E5%8D%B7%E4%B8%8A"]);
  accepted("HF-20261023-0017", "《史记·殷本纪》记武丁崩后其子祖庚立，祖庚后由弟祖甲继位，并未证实祖庚是“长子”或提供真实肖像。中国国家博物馆将后母戊鼎的铸造者判断为祖庚或祖甲，旧题“司母戊鼎铸造者”独指祖庚过度确定。新图不放该鼎，仅呈一般性商代礼器。", ["https://www.shidianguji.com/zh/book/CADAL01034053/chapter/1l47whlinzqje", "https://m.chnmuseum.cn/Portals/0/web/zt/100n/guobao_content-4.html?id=26"]);
  accepted("HF-20261023-0018", "《史记·殷本纪》明载祖甲之后其子廪辛继位，廪辛之后其弟庚丁继位；旧题却写“武丁之子、祖庚之弟”，王序和亲属关系错置。殷墟第三期甲骨可涉及廪辛、康丁时期，但没有这幅卜骨讨论现场、面相或服装的真实记录。新图标作想象像。", ["https://www.shidianguji.com/zh/book/CADAL01034053/chapter/1l47whlinzqje", "https://www.neac.gov.cn/seac/c103391/202306/1164667.shtml", "https://ytsc.rootinhenan.gov.cn/sitesources/ytsc/page_pc/hnly/xsgq/articlea75bcf027a674182ac7819b8dabbe9a0.html"]);
  accepted("HF-20261023-0020", "旧提示词将妇妌的正妻序位、年龄容貌、所谓妇妌墓冠服和寝殿奏表写成已证史实。国博资料说明妇妌（母戊）与后母戊鼎的关联，并不提供其真实肖像或上述可复原现场。新图仅为想象像。", ["https://www.chnmuseum.cn/Portals/0/web/zt/100n/news_content-11.html?id=47", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202008/t20200824_247255.shtml"]);
  accepted("JT-HF-XIANQIN-EMP-12004", "旧提示词以《周礼》王服套到商代祖乙，并断言具体生卒年、龙纹宝座及都城议事场景；《史记·殷本纪》仅传述祖乙继位、殷复兴等，无真实肖像与该画面。新图只沿用已验收 GPT 图 #740 的虚构人物外貌另创独立立姿。", ["https://upload.wikimedia.org/wikipedia/commons/8/81/SSID-13466922_%E5%8F%B2%E8%A8%98_%E5%8D%B71-4.pdf#page=166"]);
  accepted("JT-HF-XIANQIN-EMP-13024", "此旧提示词对同一祖乙给出另一套精确生卒年及互相抵牾的世系、迁都叙述，兼有后世王服与宫廷。传世《史记·殷本纪》不能支持真实肖像或该场景；新图仅用已验收 GPT 图 #740 统一虚构人物形象，另创河畔坐姿。", ["https://upload.wikimedia.org/wikipedia/commons/8/81/SSID-13466922_%E5%8F%B2%E8%A8%98_%E5%8D%B71-4.pdf#page=166"]);
  accepted("JT-HF-XIANQIN-EMP-14015", "旧提示词给雍己断定具体容貌、生卒年，套用《周礼》王服，配后世白玉栏杆和重檐宫阙。《史记·殷本纪》只传述其继小甲、殷道衰及太戊继立，无真实肖像或该画面。新图只作中性想象像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-15001", "此第四条祖乙旧文案再给精确生卒年代，套《周礼》冠服并虚构白玉栏杆、龙纹殿宇。《史记·殷本纪》无其真实肖像或宫室形象；新图仅借已验收 GPT 图 #740 保持虚构人物外貌一致，另创室内近景。", ["https://upload.wikimedia.org/wikipedia/commons/8/81/SSID-13466922_%E5%8F%B2%E8%A8%98_%E5%8D%B71-4.pdf#page=166"]);

  accepted("JT-HF-XIANQIN-EMP-13026", "旧提示词把武丁的精确生卒年、面貌、《周礼》式王服、梦得傅说及宏大宫廷写成可复原同场实景。国博武丁卜骨与《史记·殷本纪》支持其人物及卜辞背景，不提供真实肖像、确切衣冠或该场景。新图只作人物想象像，远处卜骨不含伪造文字。", ["https://www.chnmuseum.cn/zp/zpml/201812/t20181218_26025.shtml", "https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-15007", "旧提示词将盘庚迁殷叙述具体化为确定年代、真人容貌、汉白玉栏杆、层叠殿宇和后世王服。《史记》《尚书》有迁徙及告民记载，却无可核验肖像或此种宫廷画面；新图中的河岸也不指认为已测绘殷都。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://www.chinakongzi.org/kzsf/lsjd/shangshu/200711/t20071127_28533.htm"]);
  accepted("JT-HF-XIANQIN-EMP-15008", "旧提示词称小辛“承平守成”，并给出精确生卒年、面容、后世王服和正殿；《史记·殷本纪》记其为盘庚之弟，盘庚后立，殷复衰，无真实肖像或可复原私人场景。新图只作中性想象像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);

  accepted("JT-HF-XIANQIN-EMP-15010", "旧提示词将武丁的具体生卒、容貌、《周礼》王服、龙纹宝座和梦得傅说的宫廷场景当成可复原实录。《史记·殷本纪》为后世传述，国博卜骨可证武丁时期占卜，却都不能提供本人真实面貌和此同场画面。新图仅为庭院想象肖像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202208/t20220829_257108.shtml"]);
  accepted("JT-HF-XIANQIN-EMP-15011", "旧提示词把后母戊鼎的主持铸造确定归于祖庚一人，并断言生卒、容貌、《周礼》冠服、宝剑地图与后世宫阙。国博指出可能是祖庚或祖甲，不能独归祖庚；《史记·殷本纪》亦无真实肖像。新图只作檐下人物想象像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://www.chnmuseum.cn/Portals/0/web/zt/100n/news_content-11.html?id=47"]);
  accepted("JT-HF-XIANQIN-EMP-15012", "旧提示词将祖甲的具体让位过程、亲创周祭制度、精确生卒及《周礼》服章、龙纹宫殿写成可见史实。《史记·殷本纪》与《尚书·无逸》为传世记述且解释有歧义，未留真实肖像或该现场。新图仅为田野旁的艺术想象像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://zh.wikisource.org/zh-hans/%E7%84%A1%E9%80%B8"]);
  accepted("JT-HF-XIANQIN-EMP-15014", "旧提示词把康丁的面貌、精确年代、《周礼》王服、铜鹤香炉和安定都邑的具体政绩画作史实。《史记·殷本纪》作庚丁，记其为廪辛之弟而继立；出土文字研究讨论康丁读法。均无真实肖像或该宫廷场面。新图只以已验收 GPT 图 #761 的虚构人物作参照另创独立画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://fdgwz.org.cn/Web/Show/4279"]);
  accepted("JT-HF-XIANQIN-EMP-17002", "旧提示词把小辛写成可考的承平守成贤君并定制容貌、冕服和正殿；《史记·殷本纪》记盘庚后小辛继立、殷复衰，未有真实肖像或该场面。新图只以已验收 GPT 图 #757 的虚构人物另创独坐画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-17004", "旧提示词把祖庚的具体面容、周礼式王服和“创周祭法典”写作可见史实。传世《史记》记其为武丁之子、继位者；国博对后母戊鼎铸者写祖庚或祖甲，不能独归祖庚。新图只沿用已验收 GPT 图 #759 的虚构人物设定另创独立画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://www.chnmuseum.cn/Portals/0/web/zt/100n/news_content-11.html?id=47"]);
  accepted("JT-HF-XIANQIN-EMP-17005", "旧提示词将祖甲的容貌、生卒年、《周礼》王服、白玉栏杆高台、让位及礼制革新写成可见史实。《史记·殷本纪》和《尚书·无逸》对其评价有异，均无真实肖像或可复原的让位现场。新图只用已验收 GPT 原生图 #737 的虚构人物外貌另创站姿。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://ctext.org/shang-shu/against-luxurious-ease"]);
  accepted("JT-HF-XIANQIN-EMP-17006", "旧提示词把廪辛的具体面容、生卒年代、周礼式冠服、主持祭礼与守御方国写成考证实录。《史记·殷本纪》只传其为祖甲之子及继位关系，未提供此场面或真实肖像；相关甲骨名号仍有研究问题。新图只以已验收 GPT 图 #760 的虚构人物作参考另创站姿。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://literacy.utaipei.edu.tw/var/file/65/1065/img/1007/17355951.pdf#page=7"]);
  accepted("JT-HF-XIANQIN-EMP-17007", "旧提示词给康丁定具体年代、容貌、《周礼》王服和白玉宫阙，并把修刑政、整王师作可见史实。《史记·殷本纪》作庚丁，记其继廪辛；出土文字研究讨论康丁读法，均不支持该具体画面。新图只沿用已验收 GPT 图 #761 的虚构人物形象另创独坐画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm", "https://fdgwz.org.cn/Web/Show/4279"]);

  accepted("JT-HF-XIANQIN-EMP-17008", "旧提示词把帝乙的确切面貌、后世礼制衣冠与“帝乙归妹安辑方国”场景当作可还原史实。《史记·殷本纪》提供继承顺序，却无真实肖像或可核定的联姻现场；新图仅作想象像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-18001", "旧提示词虚构武乙的面貌、宏丽王宫和征伐凯旋。《史记·殷本纪》虽载“射天”及死因等传世叙事，却不能据此重建真实容貌或现场。新图不演绎这些事件，只作想象人物。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-18002", "旧提示词为商末太丁编造具体面容、后世礼制服饰及“饬厉王政”场景。《史记·殷本纪》只支持武乙之子太丁继位、其子帝乙继位等关系。此人须与成汤之子、未即位的早期同名太丁区分；新图只作商末太丁想象像。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-19001", "旧提示词把太甲的精确年代、容貌、周礼冕服、汉白玉宫苑和指点舆图当作史实。《史记·殷本纪》仅可支持太甲居桐及归亳等叙事，不提供真实肖像或所画建筑。新图只沿用已验收 GPT 图 #729 的虚构人物另创画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-19002", "旧提示词把沃丁的具体容貌、周礼冕服、汉白玉宫阙及抽象政绩画作史实。《史记·殷本纪》记沃丁继位和伊尹卒，未保存其肖像或独坐场面。新图只以已验收 GPT 图 #745 的虚构人物为参照。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-19003", "旧提示词把太庚的精确年代、容貌、周礼冕服、汉白玉宫阙及守成政绩画作可考史实。《史记·殷本纪》仅记其继沃丁而立，未有真实肖像或该场面。新图只以已验收 GPT 图 #746 的虚构人物另创独立画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);

  accepted("JT-HF-XIANQIN-EMP-19004", "旧提示词把小甲的年代、容貌、周礼冕服、汉白玉宫阙和“遵承彝宪”政绩画作可考史实。《史记·殷本纪》记其继太庚、雍己继小甲，注释又存其与太庚亲属关系异文，均不提供真实肖像或该场面。新图只沿用已验收 GPT 图 #777 的虚构人物另创独坐画面。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-19005", "旧提示词把雍己的具体容貌、周礼王服、汉白玉宫苑和“和洽宗邦”画作可见史实；《史记·殷本纪》却记“殷道衰，诸侯或不至”，并无真实肖像或独坐空庭实录。新图只以已验收 GPT 图 #778 的虚构人物为参照。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-19006", "旧提示词把中丁排为雍己之后的“第九任”，漏了太戊，还虚构“拓平征伐”、确切面容、周礼王服和汉白玉宫阙。《史记·殷本纪》记雍己后太戊、太戊后中丁，并记中丁迁隞；没有肖像或河畔勘地实录。新图只沿用已验收 GPT 图 #749 的虚构人物。", ["https://www.chinakongzi.org/kzsf/wxxs/mingpian/shiji/200705/t20070524_25244.htm"]);
  accepted("JT-HF-XIANQIN-EMP-19007", "旧条目在中丁与河亶甲之间写“商王卜己（子发）”；《史记·殷本纪》该位明确为中丁之弟外壬，且旧条目的“子发”与本站已验收外壬条目一致。据序位和名字推断旧题误名，公开题名更正为外壬；不把旧题的奉祀政绩、容貌、冕服和宫殿当史实。画面只沿用 GPT 图 #750 的虚构人物。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-19008", "旧提示词把河亶甲的精确年代、容貌、周礼冕服、汉白玉宫殿和征讨四夷画作史实。《史记·殷本纪》记其继外壬、居相，未保存肖像或该施工、征讨场面。新图只沿用已验收 GPT 图 #751 的虚构人物，独立重绘。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-19009", "《史记·殷本纪》记祖乙继河亶甲、迁邢（耿）、殷复兴及巫贤任职；旧提示词的具体容貌、精确年表、周礼冕服、汉白玉宫阙与田间视角并无可证图像。新图只沿用已验收 GPT 图 #740 的虚构人物另创画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);

  accepted("JT-HF-XIANQIN-EMP-19010", "旧提示词把祖辛的精确年代、容貌、周礼冕服、雕龙宝座和“继业平政保宁宗周”写成可见史实，其中“宗周”尤其不合商王语境。《史记·殷本纪》只记祖乙崩后子祖辛立，未有真实肖像或这段政绩。新图只沿用已验收 GPT 图 #752 的虚构人物另创画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-19011", "旧提示词把沃甲的精确年代、容貌、周礼冕服、汉白玉宫阙和“统叙殷礼”写作史实。《史记·殷本纪》记祖辛崩后弟沃甲继立，并不提供真实肖像、服饰或该礼制创举。新图只以已验收 GPT 图 #753 的虚构人物作参照另创独行场面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-19012", "旧提示词把祖丁的精确年代、容貌、周礼冕服、雕龙宝座、御案诏册和“吉养苍生”功绩当作史实。《史记·殷本纪》记其为祖辛之子、继沃甲而立，未有真实肖像或该场面。新图只沿用已验收 GPT 图 #754 的虚构人物另创庭院场景。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-19013", "《史记·殷本纪》列南庚继位，未述迁奄；传世今本《竹书纪年》有迁奄记载，但不能据此复原迁徙现场、精确面貌或“抚安方夏”政绩。旧提示词的周礼冕服和宫阙也无证。新图只沿用 GPT 图 #755 的虚构人物，独立创作室内画面。", ["https://www.chinakongzi.org/content/2741_25244.html", "https://ctext.org/zhushu-jinian/nan-geng/zh"]);
  accepted("JT-HF-XIANQIN-EMP-19014", "旧提示词称阳甲“整饬朝政”，定制年代、容貌及周礼冕服；《史记·殷本纪》记其继南庚、阳甲之时殷衰，不能把旧题的赞誉当史实。新图只沿用 GPT 图 #756 的虚构人物另创庭门画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-19015", "旧提示词把小辛写作“守常安邦”并定制容貌、年代和冕服；《史记·殷本纪》记盘庚后小辛继立、殷复衰，不能沿用旧题的贤君政绩。新图只沿用 GPT 图 #799 的虚构人物另创庭院画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);

  accepted("JT-HF-XIANQIN-EMP-19016", "旧提示词把小乙的精确年代、容貌、周礼冕服及“抚养高宗肇启盛世”具象为可考场面。《史记·殷本纪》记小乙继小辛、其子武丁继位，未保存小乙肖像或具体教养场面。新图只沿用已验收 GPT 图 #800 的虚构人物另创独坐画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-20001", "《史记·殷本纪》称天乙为成汤并叙述伐夏，不能据此复原真实容貌、具体年表、后世《周礼》冠服、汉白玉宫苑或鸣条现场。新图只沿用已验收 GPT 图 #726 的虚构人物面貌，撤去原图祈雨人群，另创独立庭院画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-20002", "旧提示词把外丙的精确年代、容貌、周礼冕服和“保合太和”治绩写成史实。《史记·殷本纪》记太丁未立而卒、外丙继位且在位较短，未保存肖像或该政绩场面。新图只沿用已验收 GPT 图 #739 的虚构人物另创独坐画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-20003", "旧提示词把仲壬的具体容貌、精确年代、周礼式王服和“敷政万方”当史实。《史记·殷本纪》作中壬，列于外丙之后、太甲之前，并注明早期文献世系有异；不提供肖像或所画政绩。新图仅以已验收 GPT 图 #744 的虚构人物作连续性参照，独立生成。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21001", "《史记·殷本纪》记太甲居桐宫及后归政，不提供容貌、精确场景或衣冠实物。旧提示词把后世冕服、汉白玉宫殿和具体功业姿态画作实录；新图只沿用已验收 GPT 图 #808 的虚构人物，林径为现代想象。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21002", "《史记·殷本纪》记沃丁继太甲、伊尹卒于其时；旧提示词进一步把“遵伊尹成训”的个人事迹、精确容貌年代、周礼冕服和宫殿画作史实，文本不足以支持。新图只沿用已验收 GPT 图 #809 的虚构人物另创独立画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21003", "旧提示词称太庚“绥靖四方、勤修内政”并定制面容、年代及后世王服。《史记·殷本纪》仅记沃丁后太庚继立，不提供这些个人功绩或肖像。新图只沿用已验收 GPT 图 #810 的虚构人物另创独坐画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21004", "旧提示词把小甲“抚恤万民”的具体政绩、容貌、精确年代及周礼冕服当史实。《史记·殷本纪》列其继太庚，并在注中提示亲属关系有异文，未保存肖像或该政事场面。新图只沿用 GPT 图 #811 的虚构人物另创庭外画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21005", "旧提示词称雍己“克守商祀、保持邦基稳定”并定制容貌、年代和王服；《史记·殷本纪》记小甲后雍己继立、殷道衰，不能把稳定政绩当史实。新图只沿用 GPT 图 #812 的虚构人物另创田径画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);

  accepted("JT-HF-XIANQIN-EMP-21006", "旧提示词把太戊的定年、容貌及后世王服写成史实，并搭建宏大宫阙。《史记·殷本纪》载祥桑谷与修德复兴故事，未留下肖像或此独坐场面。新图仅沿用已验收 GPT 图 #768 的虚构人物另创画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21007", "旧提示词为仲丁配了精确生卒年、定型容貌、后世冕服与拓疆叙事；《史记·殷本纪》仅载继位与迁于隞，未保存肖像或此室内场面。新图只沿用 GPT 图 #813 的虚构人物另创。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21008", "旧提示词称外壬亲自平息争端，并配精确生卒年、容貌与后世王服；《史记·殷本纪》仅载仲丁后外壬继立，未给出这些个人事迹或肖像。新图只沿用 GPT 图 #814 中已纠正身份的虚构外壬另创土径画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21009", "旧提示词把“自嚣迁相、南征蓝夷”、精确容貌和后世王服画成可考实景；《史记·殷本纪》只记河亶甲居相，未提供此迁移路线、征战画面或真实肖像。新图仅沿用已验收 GPT 图 #815 的虚构人物另创墙外肖像。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21010", "旧提示词将祖乙确切年代、真实容貌、“商中宗”称号、后世王服及与巫贤议政的具体朝堂场景说成实录；《史记·殷本纪》传述其迁徙与殷复兴，不能据此复原人物肖像或画面。新图只沿用已验收 GPT 图 #816 的虚构人物，远处田地不指认为古都。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21011", "旧提示词把祖辛的具体年代与容貌、“抚和方国”等治绩和后世王服画作史实；《史记·殷本纪》仅支持其为祖乙之子并继位，未保存此人肖像或所画政事。新图只沿用已验收 GPT 图 #817 的虚构人物另创门前画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);

  accepted("JT-HF-XIANQIN-EMP-21012", "旧提示词把沃甲“恭行天命、敦睦百族”、精确生卒年、真实容貌与后世冕服当作史实；《史记·殷本纪》记祖辛后沃甲继位，未提供该功业、肖像或檐下场面。新图仅沿用已验收 GPT 图 #818 的虚构人物另创独坐画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21013", "旧提示词把祖丁“克保先王、保合和睦”、精确年代、真实容貌及后世王服画作可考场面；《史记·殷本纪》记其为祖辛之子、沃甲后继位，未保存此政绩画面或肖像。新图只沿用已验收 GPT 图 #819 的虚构人物另创墙旁独坐画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-21014", "旧提示词把南庚迁奄具象为可考都城与“经略东方”功业，另配精确年代、容貌及后世冕服。《史记·殷本纪》仅载继位，传世今本《竹书纪年》记迁于奄，均不能复原肖像、城貌或军事场面。新图只沿用已验收 GPT 图 #820 的虚构人物；远处屋舍不指认为奄都。", ["https://www.chinakongzi.org/content/2741_25244.html", "https://www.shidianguji.com/book/NGJ892411999004479107085/chapter/1lnmg0qtkg3yi"]);
  accepted("JT-HF-XIANQIN-EMP-21015", "旧题称阳甲“力图振衰起弊”，配精确年代、真实容貌、后世冕服和宫阙；《史记·殷本纪》记其继南庚而立，阳甲时殷衰，不能把旧题复兴功绩当史实。新图只沿用已验收 GPT 图 #821 的虚构人物，河畔不指认为史地。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-22005", "旧提示词实际写“栗陆氏”，与本条“小乙”身份错配，不能用于生成；《史记·殷本纪》只记小乙继小辛、其子武丁继位，未提供可考的教养场面或肖像。新图只沿用已验收 GPT 图 #823 的虚构人物另创土径画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-EMP-22006", "旧提示词实际写“骊连氏”，与本条“祖甲”身份错配；旧题又将“守成有德”当定论。《史记·殷本纪》记帝甲时殷复衰，《尚书·无逸》却有另一种正面记述，传世评价不能混成可考肖像。新图只沿用已验收 GPT 图 #802 的虚构人物另创中性树荫画面。", ["https://www.chinakongzi.org/content/2741_25244.html", "https://zh.wikisource.org/zh-hans/%E5%B0%9A%E6%9B%B8/%E7%84%A1%E9%80%B8"]);

  accepted("JT-HF-XIANQIN-EMP-22007", "本条冻结旧提示词实际写“赫胥氏”，与目录“微子启”完全错配，不能用作生图依据。《史记·宋微子世家》可证微子启的身份与传世叙事，不能重建其真实面貌或这处晨间场景。新图仅沿用已验收 GPT 原生图 #860 的虚构人物造型。", ["https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7038"]);
  accepted("JT-HF-XIANQIN-GEN-20012", "旧题“沚戩”释读未获所核甲骨研究支持；相关论著见“沚戓／沚戈”等写法，不能擅定同一人。旧图中的长城烽燧、铁骑和后世甲胄均不宜作商代依据。新图只为无名商代军人想象示意，发布前必须将公开标题改为“商代军人示意（旧题‘沚戩’释读待核）”。", ["https://ccs.ncl.edu.tw/files/current_chinese_studies/01_042_003_01_01.pdf", "https://chinese.nccu.edu.tw/upload/35/doc/3594/%E8%B3%93%E7%B5%84%E9%AA%A8%E9%A6%96%E5%88%BB%E8%BE%AD%E8%88%87%E5%B7%A6%E5%8F%B3%E8%83%9B%E9%AA%A8%E7%9A%84%E9%97%9C%E4%BF%82.pdf"]);
  accepted("JT-HF-XIANQIN-OFF-17010", "所核《史记·殷本纪》记傅说受武丁举用，未能证实旧题“傅德”为其子、承其官职；旧提示词的尚书省、纸本奏章及后世官服亦失据。新图只为无名商代人物示意，发布前必须改公开标题为“商代人物示意（旧题‘傅德’身份待核）”。", ["https://zh.wikisource.org/zh-hans/%E5%8F%B2%E8%A8%98/%E5%8D%B7003"]);
  accepted("JT-HF-XIANQIN-OFF-18004", "旧题误标微仲衍为商朝人物，旧提示词还有后世官署和纸本奏章。《史记·宋微子世家》记其在周封宋后继微子启为宋君；新图据此改标西周宋国，庭院、服饰及面貌均为现代想象。", ["https://zh.wikisource.org/zh-hans/%E5%8F%B2%E8%A8%98%E4%B8%89%E5%AE%B6%E8%A8%BB/%E5%AE%8B%E5%BE%AE%E5%AD%90%E4%B8%96%E5%AE%B6"]);
  accepted("JT-HF-XIANQIN-OFF-18006", "旧提示词将比干卒年写为无据且与商亡前后叙事冲突的具体年份。《史记·殷本纪》记其进谏并于周伐商前遇害，未留真实容貌或此庭院。新图仅沿用已验收 GPT 原生图 #853 的虚构人物造型重绘，不作死亡场景复原。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-OFF-18007", "旧题将“肜侯”作为已核身份，所核古文字研究主要讨论“肜”这一祭祀术语，不能据此认定旧题人物；旧提示词含后世官署、宣纸与家具。新图只为无名商代人物的现代示意，公开标题须注明旧题身份待核。", ["https://fdgwz.org.cn/Web/Show/1934"]);

  accepted("JT-HF-XIANQIN-OFF-22010", "本条冻结旧提示词的主体其实是传说人物吴回，与目录比干完全错配，且含后世官署、纸本与服章。《史记·殷本纪》记比干于商末进谏，未留真实容貌或此晨前行走场景。新图只沿用已验收 GPT 原生图 #862 的虚构比干造型另创新画面。", ["https://www.chinakongzi.org/content/2741_25244.html"]);
  accepted("JT-HF-XIANQIN-SCH-17011", "旧提示词错把巫贤写成佐武丁、祖庚的藏书校勘学者，并加入卷轴、砚台、宣纸和后世冠服。《尚书·君奭》将巫贤列于祖乙时，武丁时列甘盘，未提供容貌或具体日常场面。新图只沿用已验收 GPT 原生图 #869 的虚构巫贤造型。", ["https://zh.wikisource.org/wiki/%E5%B0%9A%E6%9B%B8/%E5%90%9B%E5%A5%AD"]);
  accepted("HL-SHANG-CO-0092", "旧提示词把絮棉、厚呢与整套冬季军服当作商代定制，缺乏逐件出土依据。国家博物馆所刊研究可证商代青铜戈，故宫博物院研究讨论青铜胄、皮甲；新图只借用材料类别作竖幅冬装想象示意，毛皮披肩、甲胄组合及人物均非一件实物的精确复原。首稿戈头出现额外上刺与后钩，已拒收并重生为单刃横置戈。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33281.shtml", "https://www.dpm.org.cn/Uploads/pdf/3717/T00011_00.pdf"]);
  accepted("HL-SHANG-FA-0015", "旧提示词把虚构人物的面容称为“真实容貌”，并将胄、甲、盾、戈组合写成可考定装。国博与殷墟展陈可证商代相关兵器、盔甲类别，不能据此得出此人五官及完整装具。新图仅为 GPT Image 现代范型示意，旧小图未输入。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33281.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/28/"]);
  accepted("HL-SHANG-CO-0021", "旧提示词前称双手抱网，尾句却写双手下垂，且具体鱼钩、网坠、服饰与场景未见同一出土组合支持。殷墟动物考古可证晚商鱼类资源利用，不能复原此人衣着。新图双手统一持网，其余均标为现代想象。", ["https://www.nopss.gov.cn/n1/2024/0628/c373410-40266536.html", "https://upload.wikimedia.org/wikipedia/commons/1/1d/SSID-10523208_%E4%B8%AD%E5%9C%8B%E8%80%83%E5%8F%A4%E5%AD%B8%E5%A0%B1_%E5%8D%B3%E7%94%B0%E9%87%8E%E8%80%83%E5%8F%A4%E5%A0%B1%E5%91%8A_4.pdf"]);
  accepted("HL-SHANG-CO-0022", "旧提示词既称双手托玉料与砂盘，又称双手下垂，动作自相矛盾；具体衣着和工坊亦不可从单件玉器复原。河南博物院资料可证商代晚期琢玉工艺与工具的发展。新图仅示意双手磨玉的合理动作，不称实地复原。", ["https://www.chnmus.net/sitesources/hnsbwy/page_pc/clzl/jbcl/dxzy-hngdwmgbz/tg/article53caeaef154f4d41baa69f771d24d804.html"]);

  accepted("HL-SHANG-CO-0024", "中国国家博物馆记录的商代漆木残片可证漆工艺存在，不能证明此工匠、漆刷、木碗或工坊的具体形制。旧提示词同时要求持物与双手垂放，且雕花木豆无本条出土依据。新图仅以 GPT Image 示意单一涂漆动作。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250889.shtml"]);
  accepted("HL-SHANG-CO-0027", "北京大学考古资料可支持鲁北早期制盐遗址及盔形器背景，不能复原此盐工的确切衣着和身份。旧提示词在抱陶器与双手垂放之间自相矛盾。首张候选的器形像桶，已剔除；现图仅示意宽口收尖的盔形器。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.cnsalt.cn/article/858.html"]);
  accepted("HT-N20261029-G026", "郑州市文物局资料记载书院街墓地扇贝形金覆面与一重兆沟；旧标题的河南博物院馆藏、人面具与双层壕沟说法缺乏依据。本图由 GPT Image 从文字生成，饰件纹样及墓地背景为推测性示意，不是文物实拍或精确复原。", ["https://wwj.zhengzhou.gov.cn/zsjg/8089872.jhtml"]);
  accepted("HT-N20261103-G006", "中国国家博物馆藏品资料对应妇好墓出土跽坐玉人；旧条目的殷墟博物馆馆藏归属及对镜梳妆宫廷场景无据。画面仅是 GPT Image 的推测性形制示意，不能视作文物实拍、原件复制或妇好本人肖像。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202104/t20210416_249761.shtml"]);
  accepted("HT-N20261103-G008", "四川考古数字文物库将青铜大立人列为三星堆二号坑出土，旧标题所称一号坑有误。画中头冠、衣纹和手势细节为 GPT Image 推测性示意，不是馆藏实拍、原件复制，也不主张其身份、仪式角色或原持物已获证实。", ["https://digicol.sckg.com/index.php?a=index&aid=315&c=View&m=home", "https://www.sckg.com/uploads/soft/20230728/2-230HQ05223W4.pdf"]);
  accepted("HL-SHANG-AC-0014", "鲁北早期盐业遗址与商代蚌饰分别有考古资料，但没有证据证明同一盐工佩戴此头巾与蚌串。旧小图另含提示词未写的现代厘米尺，未作为出图输入。首张候选性别不符已剔除；现图明确为现代搭配想象。", ["https://ir.pku.edu.cn/handle/20.500.11897/6557", "https://www.dpm.org.cn/journal/371023.html?_list=1"]);

  accepted("HL-SHANG-CO-0009", "旧提示词把十九岁、旧伤、服饰和陶器写成已知事实，并要求双手捧器却又垂下。甲骨文“奚”“妾”等词与女性服役／奴隶身份的解释见研究，但社会身份的细分仍有争议，也不能据此还原某一人的相貌与服装；本图为 GPT Image 人物想象。", ["https://ccj.pku.edu.cn/article/info?id=271016642", "https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml"]);
  accepted("HL-SHANG-CO-0011", "国家博物馆资料可证晚商甲骨契刻与贞人记录；旧题“史官”的职分、具体刻具和服饰缺少直接依据，旧提示词的持物与垂手也互相矛盾。首张 GPT Image 候选骨片像长方板而剔除；现图用宽扇形、骨嵴和一端关节示意牛肩胛骨，仍不冒充考古原件。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32392.shtml", "https://m.chnmuseum.cn/fw/zx_1010/gbxw/201911/t20191119_170999.shtml"]);
  accepted("HL-SHANG-CO-0015", "国家博物馆甲骨文展介绍甲骨的制作与贞人；贾海燕、王秦江的出土涉医文献研究指出，商周出土涉医材料多见疾病占卜、宁疾祭祷，商代疾病资料主要在殷墟甲骨占卜中。旧“巫医”提示词附加骨匕、草药、羽冠和牙饰，并非可证的个体服饰或治疗法。本图改为疾患占卜想象，不把角色职业和具体医疗技术当作考古事实。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/skgz/bwyc/202208/t20220803_5458770.shtml"]);

  accepted("HL-SHANG-CO-0016", "中国国家博物馆甲骨缀合研究识出“斿犬师”及与商王田猎相关的犬官语境，却不能复原犬官面容、犬种、服饰或牵绳。旧提示词无犬却配犬官，另加骨哨与精确制服，并把持绳和双手垂放并写。新图只以 GPT Image 示意人与犬的关系。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36561.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0018", "国博资料可证商与方国关系及商代遗址中的远方物料贡纳或交换，不能证明这名使者的身份、礼物、发辫、皮裘或靴服。旧提示词还同时要求双手捧匣与双手垂放。新图改为访客往来想象，木盒仅作视觉象征，不称出土原物。", ["https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0020", "殷墟聚落研究区分王邑与若干族邑及族墓地，国博论文讨论“伯”与族邦首领称谓习俗；这不能还原某位族邑主事者的长相或成套装束。旧提示词的骨箍、兽皮披肩、玉钺、海贝组合无本条出土依据。新图不设权力徽记，人物和建筑均为想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36653.shtml"]);
  accepted("HL-SHANG-CO-0023", "殷墟动物考古研究可证黄牛饲养和利用，不能复原这名牧人的年龄、伤疤、衣装、鞭绳或牧场。旧提示词要求双手持物又要求双手垂放，动作冲突。现图仅是 GPT Image 现代牵牛场景想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml", "https://cssn.cn/kgxc/kgxc_kgsb/202210/t20221031_5557337.shtml"]);
  accepted("HL-SHANG-CO-0025", "国博资料可证晚商用酒及青铜爵等器类，不能据此确认旧题“酒正”的具体职名、丝袍、帽、佩玉、铜斗与所在空间。旧提示词另有双手持物又垂放的矛盾。现图仅为无名人物持爵的 GPT Image 场景想象。", ["https://www.chnmuseum.cn/yj/xscg/xslw/202106/t20210608_250174.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/202010hdzg/"]);
  accepted("HL-SHANG-CO-0026", "国博甲骨展可证晚商卜辞关切生育，不能证成旧题“贵族乳母”的人物身份、高髻双骨笄、麻兜或襁褓细节。旧提示词同时要求双手抱婴又垂放。现图只是一名女性抱婴的 GPT Image 生活想象，不认定母子关系或职业。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);

  accepted("HL-SHANG-CO-0029", "商代卜辞研究讨论俘获人口及“羌”相关语词，但不能据此认定某位背柴人的族属、俘虏身份、容貌、伤疤、服装或蚌饰。旧提示词背柴与垂手互相矛盾；首张新图又误添城垛和瞭望塔，已剔除。现图仅为素背景的 GPT Image 劳作想象。", ["https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552597.shtml"]);
  accepted("HL-SHANG-CO-0031", "殷墟考古可证夯土建筑基址，不能核定旧题“监工”的职级、刻度木尺、墨斗状器、服饰或施工动作。旧提示词另有持物与垂手矛盾。内置工具首试被输出审核拦截而未产图；成功重试只示意普通劳作者双手持土筐。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230412_5619581.shtml", "https://www.cssn.cn/kgxc/kgxc_kgxl/202212/t20221227_5574475.shtml"]);
  accepted("HL-SHANG-CO-0038", "国博甲骨展可证晚商对农业收成的关注，不能认定某位老年农耕者的年龄、容貌、服饰、奴隶身份或木耒形制。旧提示词持耒与垂手互相冲突；新图首稿出现近似玉米的时代错误作物，已剔除。现图只在素土地示意双手扶木杆。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-CO-0047", "北京大学相关甲骨研究讨论“奚”“妾”等身份释读，不能还原旧题所称某位女奴的确切身份、年龄、伤痕、衣装或陶碗。旧提示词还同时要求双手捧碗与双手垂放。现图仅为无名年长女性服役者的 GPT Image 想象。", ["https://ccj.pku.edu.cn/article/info?id=271016642", "https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml"]);
  accepted("HL-SHANG-CO-0057", "中国国家博物馆甲骨展可证晚商疾患占卜与祈祷，不能核定旧题“巫医”青年个体的职称、羽冠、兽牙饰、骨匕、草药或服饰组合；旧提示词的持物与垂手也自相矛盾。现图只示意无名青年观察卜骨裂纹。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/skgz/bwyc/202208/t20220803_5458770.shtml"]);
  accepted("HL-SHANG-CO-0058", "国博甲骨展可证晚商疾病占卜与祈祷，不支持旧题中某位年长“巫医”个体的羽冠、兽牙饰、骨匕、草药及具体疗法。旧提示词同时让双手持物和垂放。新图仅为另一名无名年长者观察龟甲裂纹的 GPT Image 想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/skgz/bwyc/202208/t20220803_5458770.shtml"]);

  accepted("HL-SHANG-CO-0063", "学术研究可证商与部分方国有朝觐、进贡等往来，但不能核定旧题某位青年使者、翻毛裘、铜泡皮带、皮靴和木匣。旧提示词还同时要求双手捧匣与自然垂放。新图只示意一名无名访客双手托素布包，不冒充使职或礼仪复原。", ["https://cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0064", "方国与商的关系和往来有学术根据，但旧题年长使者的确切身份、辫发、翻毛裘、铜泡带、皮靴和木匣均无个体物证；旧提示词持匣与垂手矛盾。新图只示意年长访客扶一根素木杖。", ["https://cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0067", "殷墟发掘可讨论族邑聚落及居、产、葬关系，但不能核定旧题特定青年首领、骨箍、纹边厚衣、兽皮披肩、玉钺和海贝。新图只示意无名族邑成员，不以饰物暗示确定职级。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552611.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-CO-0068", "殷墟族邑组织有考古研究，旧题某位年长首领及骨箍、玉钺、海贝、兽皮衣等个体组合无据。新图只示意年长族邑成员，双手自然置膝。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552611.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-CO-0073", "动物考古与同位素研究支持中原养羊与放养延续到商周，但旧题某位青年牧人、伤疤、鞭绳、兽皮围腰、行縢和骨刀无个体物证；旧提示词持物与垂手矛盾。新图只示意无名养羊者与两羊。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202211/t20221102_5558324.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0074", "中国社科院动物考古研究可证殷墟黄牛遗存及役用，不能确定旧题这名老年牧人的年龄、疤痕、衣饰、鞭、绳、骨刀或牧场。旧提示词一边让双手持物、一边又要求自然垂放。新图是独立文字生成的牵牛场景想象，不是古人肖像复原。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml"]);
  accepted("HL-SHANG-CO-0077", "国博资料可证商代用酒与青铜爵器类，不能核定旧题青年“酒正”的职名、丝衣、平顶帽、玉饰、铜斗或所在室内。旧提示词又让双手持器同时垂放。新图只示意无名青年双手安放爵，人物与环境均属想象。", ["https://www.chnmuseum.cn/yj/xscg/xslw/202106/t20210608_250174.shtml"]);
  accepted("HL-SHANG-CO-0078", "国博资料可证商代用酒和青铜爵，不能证成旧题某位年长“酒正”的官职、年龄、丝袍、帽、佩玉、铜斗与院落。旧提示词要求双手持物又垂放。新图只画无名年长者持爵的现代想象。", ["https://www.chnmuseum.cn/yj/xscg/xslw/202106/t20210608_250174.shtml"]);

  accepted("HL-SHANG-CO-0079", "国博甲骨展记录晚商求生、受生、有子、分娩等生育占卜，不能核定旧题这名青年女性是贵族乳母、母亲或具体人物，也不能复原双骨笄、麻兜和室内陈设。旧提示词同时要求双手抱婴又垂放。新图仅是无名女性稳抱一名婴儿的现代想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0080", "国博甲骨展可证晚商关注生育，不能证明旧题所称年长贵族乳母、她与婴儿的亲属关系或高髻双骨笄、麻兜、服饰。旧提示词让双手抱婴又垂放。新图仅示意无名年长女性抱婴，身份与院落为想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0085", "社科院研究可证晚商卜辞存在羌、仆等类别与劳动、俘获语境，但不能从旧题复原某位年长俘属的族属、伤疤、蚌片、衣装或运柴现场。旧提示词还让双手扶柴又垂放。新图仅示意无名年长劳作者抱柴，不用外貌证明身份。", ["https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml"]);
  accepted("HL-SHANG-CO-0088", "殷墟发掘可证夯土建筑遗迹，不能确认旧题某位青年“监工”的职名、服饰、刻度木尺、墨斗状器或具体施工程序。旧提示词又把持尺挽绳与双手垂放并写。新图只示意无名劳作者端土筐，木框与人物均属现代想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230412_5619581.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-CO-0089", "殷墟考古资料支持夯土基址存在，不能核定旧题年长“监工”的身份、服饰、木杆刻度、麻绳卷、墨斗器或具体工序。旧提示词让双手持工具又垂放。新图仅作无名年长劳作者夯土想象，木夯与木框不能当作原址复原。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230412_5619581.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-CO-0093", "殷商考古可见劳作与社会差异，不能据此确认旧题中这名男子的奴隶身份、肤色、伤痕、绳索或具体寒季衣装。冻结提示词让双手同时持耒、拢袖又垂放，并混入缺乏该时代个体证据的絮棉和厚呢。现图只示意无名劳作者双手握木杆；首稿瞭望塔已拒收。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0095", "郑州商城高等级墓见青铜与玉器，不能据此还原这名“早期贵族”的容貌、爵位、佩玉方式或完整冬装。冻结提示词指定帽箍、右衽窄袖、柄形玉佩、絮棉厚呢，并让双手拢袖又垂放；首张新图误生近后世宽袖袍与现代皮鞋，已拒收。现图仅为较朴素的佩玉人物寒季想象。", ["https://wwj.zhengzhou.gov.cn/zsjg/6702831.jhtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0098", "晚商遗址可见陶器与社会差异，却不能核定旧题女性的奴隶身份、腿部旧伤、年龄或整套服饰。旧提示词让双手同时捧陶簋、拢袖又垂放，并混入无证的絮棉厚呢冬装。新图只以纯文字示意无名女性双手持一件普通陶碗，器型与衣装均非实物复刻。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0099", "殷墟博物馆资料可证商代车马坑与双轮单辕木车构件，不能核定旧题御者本人、服饰、青铜策或驾车现场。旧提示词双手持缰、拢袖、垂放互相冲突，并添絮棉厚呢。新图只示意无名人物在停放木车旁持绳，车体比例和细节不作出土车辆复刻。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0100", "国博甲骨资料可证商代龟甲兽骨契刻，相关研究谈及青铜刀或石锥，却不能核定旧题“史官”的具体职分、脸、刻具组合及冬装。旧提示词同时要求双手持刀甲、拢袖又垂放，并混入絮棉厚呢。新图只示意无名刻手用小尖具处理牛肩胛骨，不造可读卜辞。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32409.shtml", "https://www.cssn.cn/ztzl/ztxc/ztjy/zlzg/202308/t20230824_5681011.shtml"]);

  accepted("HL-SHANG-CO-0104", "国博甲骨展可证晚商疾患占卜与祈祷，不能认定旧题“巫医”的个体职分、草药骨匕、羽冠牙饰、冬季外袍材质或具体作法。旧提示词还让双手持物又垂放。新图只示意无名人物双手观察无字卜骨，披布及冬景属想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-CO-0105", "国博甲骨缀合研究识出“斿犬师”与田猎语境，但不能复原旧题个人容貌、犬种、骨哨、牵绳、制服或冬装。旧提示词有绳无犬，且持绳与双手垂放矛盾。新图只示意无名牵犬者与一只犬，披布材质和冬景都不当史实。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36561.shtml"]);
  accepted("HL-SHANG-CO-0107", "国博资料可证商与方国关系多变，不能确认旧题某位“来使”的使职、族属、木匣、发辫、皮裘铜泡带或冬季路线。旧提示词又让双手捧匣同时垂放，并混入无据絮棉厚呢。新图只示意开阔路径上的无名访客与素布包，披布为想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0109", "殷墟聚落考古可证族邑和墓群，不能凭旧题认定此人为“首领”，也不能复原骨箍、兽皮披肩、玉钺、海贝与絮棉厚呢冬衣。新图是无名族邑居民双手持素陶罐的现代想象，披布材质未定。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-CO-0112", "殷墟动物考古可证黄牛饲养及利用，不能复原旧题牧人的疤痕、鞭绳、骨刀、皮围腰、牛种或絮棉厚呢冬装。旧提示词让双手持鞭绳又垂放。新图只示意一人牵一牛，披布材质与冬景为现代想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml"]);
  accepted("HL-SHANG-CO-0114", "商代青铜酒器可由国博资料佐证，但旧题把后世‘酒正’官名、后世短褙与无据的絮棉厚呢冬装套入商代，且双手动作冲突。新图仅示意无名人物双手持一件青铜爵，不确认官职、衣装或具体器物原型。", ["https://www.chnmuseum.cn/yj/xscg/xslw/202106/t20210608_250174.shtml"]);
  accepted("HL-SHANG-CO-0115", "国博甲骨展材料涉及生育记载，不足以认定旧题人物是贵族乳母，也不能复原面容、母婴关系和具体冬衣。旧提示词的絮棉厚呢、棚拍白雾与手势冲突未沿用；新图只示意无名女性抱婴。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0118", "殷商材料可见俘虏与社会差异，不能凭旧图认定这位人物的‘羌人俘属’身份、疤痕、服饰或劳动任务。旧提示词的絮棉厚呢冬装和互斥手势已删；新图只示意无名年长运柴者。", ["https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-CO-0120", "商代夯土营建有考古依据，但不能核定旧题人物是‘监工’，也不能据旧提示词确认刻度木杆、墨斗状器、具体衣装和面容。絮棉厚呢与互斥手势未沿用；新图仅示意无名劳作者双手握木夯。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230412_5619581.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-FA-0002", "郑州商城考古可证明时期与聚落背景，不能据此推定旧题‘平民容貌范型’的面形、肤色、发式或具体个人。新图仅是无名人物肖像想象，不能从面貌判定社会阶层。", ["https://wwj.zhengzhou.gov.cn/zsjg/6702831.jhtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);
  accepted("HL-SHANG-FA-0005", "商代材料涉及俘虏，但不能以五官、肤色或颈部绳痕识别某人为‘羌俘’。旧题的族属和俘虏面相范型缺少个体证据；新图只示意无名青年，刻意不画束缚与伤痕。", ["https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml"]);
  accepted("HL-SHANG-FA-0006", "三星堆博物馆馆长指出多数青铜人像采用抽象夸张表现，并非真人写生；青铜头像不能直接推出旧题‘蜀地族群容貌范型’。新图仅作古蜀地区无名男子的现代想象，面形和发式不代表族群特征。", ["https://www.gdwsw.gov.cn/zjft/content/post_40640.html", "https://www.mct.gov.cn/wlbphone/wlbydd/xxfb/qglb/sc/202203/t20220322_932032.html"]);
  accepted("HL-SHANG-FA-0007", "商代墓葬差异不能核定旧题老年贵族本人的面容、白发玉笄、丝衣和玉串。新图只作无名长者肖像想象；木笄与素衣也非特定出土人物复原，更不能凭脸判断身份。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail2.html"]);

  accepted("HT-N20261104-G007", "国博资料支持晚商玉凤佩的高冠、弯体、勾喙、阴刻翎纹及穿孔等形制，不能据此复原旧题中妇好本人佩戴、宫廷陈设、后世礼服或“龙凤呈祥”情节。新图只示意单件玉凤类器，纹样、色泽和细部不是文物实录。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202104/t20210416_249765.shtml", "https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32176.shtml"]);
  accepted("HT-N20261105-G007", "故宫所载研究描述妇好墓所出玉鹿为回首卧伏、无角幼鹿，旧提示词的“双面透雕奔鹿”及妇好乘车佩戴场景缺乏依据。新图仅示意卧伏幼鹿形制，具体刀法和玉色属现代想象。", ["https://www.dpm.org.cn/Uploads/File/2020/02/16/u5e490960e0d37.pdf", "https://www.dpm.org.cn/classify_detail/258152.html"]);
  accepted("HT-W20261029-G015", "新干大洋洲考古文献列出双面人头形器、伏鸟双尾虎及犁类工具为不同出土器物，不能把三者合成一幅“虎方国农祭”实景。新图只示意伏鸟双尾青铜虎，锈色、比例、纹样非文物原貌断言。", ["https://img.dpm.org.cn/Uploads/pdf/1512/T00018_00.pdf", "https://www.xinganbwg.cn/"]);
  accepted("HT-W20261029D-G085", "国博确认其苏埠屯镂空人面纹铜钺直刃、双穿、两侧有扉；2026 年国博报道又明确它与山东博物馆藏亚醜钺是同墓分藏的两件器。旧题把器名、薄姑族属、四墓道与武士卤簿串成确定实景，超出证据。新图仅示意一件人面钺形制，不主张国博或山东馆原件精准复原。", ["https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250877.shtml", "https://www.chnmuseum.cn/zx/gbxw/202608/t20260806_281367.shtml"]);
  accepted("HL-SHANG-FA-0009", "晚商动物考古可见畜养活动，不能据此推出旧题“牧人容貌范型”的面形、肤色和日晒痕，也不能认定这名人物的职业。新图仅作无名青年肖像想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml"]);
  accepted("HL-SHANG-FA-0012", "鲁北晚商盐业遗址可证地区活动，不能据此认定旧题男子的“盐工”职业、唇裂、肤色或容貌范型。新图仅示意海滨地区无名男子，背景不作作坊复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552686.shtml", "https://www.cssn.cn/dfpd/gdjzz/sdjzz/202612/t20261202_6082376.shtml"]);
  accepted("HL-SHANG-FA-0016", "商代社会差异不能用五官判定某人为“奴隶”。旧题所谓“奴隶容貌范型”及身份化肤色、衣着无个体证据。新图仅作无名青年肖像；与既有图过像的首稿已拒收。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-FA-0018", "郑州商城墓葬可见玉器和社会差异，但不能由此考定旧题男子面容、年龄、衣装或“贵族”身份。新图佩玉和面貌均为现代想象，不作身份范型。", ["https://wwj.zhengzhou.gov.cn/zsjg/6702831.jhtml"]);
  accepted("HL-SHANG-FA-0021", "商代社会差异不能凭女性面容判定“女奴”。旧题身份和容貌范型没有个体证据；新图仅为无名女性的现代肖像想象，不画束缚或伤痕。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-FA-0022", "殷墟车马坑可证商代木车背景，不能核定旧题人物的御者身份、面相、服饰或车营现场。新图只示意车旁无名男子，模糊车轮不作出土车复原。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2"]);
  accepted("HL-SHANG-FA-0023", "国博甲骨资料可证兽骨龟甲契刻，却不能考定旧题“契刻史官”的职分、面容、衣装与工坊。新图只示意无名男子和无字牛肩胛骨，不造卜辞。", ["https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32409.shtml"]);
  accepted("HL-SHANG-FA-0027", "国博甲骨展可证商人疾病占卜，不能推定旧题“巫医”的具体职分、面貌或羽冠兽牙装束。新图仅为无名男性长者肖像；首稿人物性别与旧题不符已退回。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);

  accepted("HL-SHANG-FA-0028", "商代犬官见于卜辞整理，但不知这名男子的相貌、服饰或其本人是否驯犬；新图为虚构肖像，狗只作背景。", ["https://www.cssn.cn/skgz/bwyc/202509/t20250923_5916652.shtml", "https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230420_5623450.shtml"]);
  accepted("HL-SHANG-FA-0030", "卜辞可见商与方国的关系，不提供某位使者身份、族属、辫发或面相。新图为边地无名男子肖像想象；首稿与相邻肖像近似已退回。", ["https://www.chnmuseum.cn/zp/zpml/201812/t20181218_26025.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-FA-0032", "殷墟考古可证族邑聚居及社会差异，不能据此认定此人为首领，亦不能复原额骨箍、玉钺或面相。新图只作无名长者肖像。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-FA-0035", "晚商牛羊饲养有考古依据，不能从面容、旧疤或头巾认定此人职业。新图为牧群旁无名青年想象，与第 1080 条人物和构图不同。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230420_5623450.shtml", "https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml"]);
  accepted("HL-SHANG-FA-0037", "晚商青铜酒器可作为时代背景，不能据此复原旧题“酒正”的具体职官、面貌、服饰或玉璜。新图仅为无名中年男子肖像想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/202010hdzg/"]);
  accepted("HL-SHANG-FA-0038", "晚商骨笄有实物证据，但不能据此复原旧题“贵族乳母”的身份、面貌、抱婴麻兜和衣着。新图仅作无名女子肖像想象，骨笄也不是特定出土件复刻。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230420_5623450.shtml", "https://m.chnmuseum.cn/zp/zpml/kgdjp/index_63.html"]);
  accepted("HL-SHANG-FA-0041", "甲骨材料涉及羌与俘获关系，不能由面容推定旧题人物的族属、被俘身份或伤痕。新图只是一名无名青年的尊重性肖像想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552597.shtml"]);
  accepted("HL-SHANG-FA-0043", "殷墟夯土基址有考古证据，不能由此考定旧题“营建监工”的具体人像、衣帽和职务器具。新图只示意无名男子与夯土环境。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml", "https://www.cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-FA-0050", "商代社会差异有考古讨论，但面纹、肤色、衣着不能判定旧题人物为奴隶。新图只呈现无名老者，身份不作考定。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-FA-0053", "郑州商城与高等级墓葬有考古证据，不能据此复原旧题“贵族青年”的具体面容、帽箍和衣着。新图仅为无名青年肖像想象。", ["https://wwj.zhengzhou.gov.cn/country/3176001.jhtml", "https://wwj.zhengzhou.gov.cn/zsjg/6702831.jhtml"]);
  accepted("HL-SHANG-FA-0054", "郑州早商高等级墓葬不能证明旧题老年贵族的脸形、长须和服饰。新图只作无名老者肖像想象。", ["https://wwj.zhengzhou.gov.cn/country/3176001.jhtml", "https://wwj.zhengzhou.gov.cn/zsjg/6702831.jhtml"]);
  accepted("HL-SHANG-FA-0059", "旧题将皱纹、污衣、赤足和陶簋作为“女奴”外貌标志，缺乏个体证据。新图仅为无名老妇肖像想象，不认定奴役身份。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);

  accepted("HL-SHANG-FA-0060", "殷墟车马坑证明晚商有马车，但不能据此复原旧题青年御者的面貌、衣帽或职业身份。背景木轮仅是场景线索，新图为无名人物想象。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2"]);
  accepted("HL-SHANG-FA-0061", "殷墟马车实物不能推出旧题老年御者的确切脸形、年龄、服饰或个人身份。新图仅为无名老者肖像，远景木轮不作具体考古复原。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2"]);
  accepted("HL-SHANG-FA-0062", "甲骨刻辞和契刻工具有实物证据，但不能据此确认旧题“青年史官”的面貌、身份、帽箍或青铜刻刀。新图只是无名青年，背景不出现可读伪字。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/kgxc/kgxc_xccz/202207/t20220728_5430241.shtml"]);
  accepted("HL-SHANG-FA-0063", "殷墟贞人墓与甲骨材料不能认证旧题老年史官具体人像。首稿背景误生成伪甲骨文字与工具，已判退并重绘为纯色背景，避免误导。", ["https://www.cssn.cn/kgxc/kgxc_xccz/202207/t20220728_5430241.shtml", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/"]);
  accepted("HL-SHANG-FA-0069", "甲骨卜辞有疾病与祈祷内容，不能据此复原旧题青年巫医的面貌、双羽髻或兽牙饰。新图仅为无名青年肖像。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/skgz/bwyc/202208/t20220803_5458770.shtml"]);
  accepted("HL-SHANG-FA-0070", "疾病卜辞可证相关观念，不能确认旧题老年巫医人像、羽饰、牙饰与服装。新图仅作无名老者想象肖像，不暗示具体疗治活动。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.cssn.cn/skgz/bwyc/202208/t20220803_5458770.shtml"]);
  accepted("HL-SHANG-FA-0071", "甲骨研究可见商代犬官记载，却不能据此复原旧题“犬官驯犬人”的青年面貌、裹巾与衣着。新图仅为犬旁无名青年肖像想象。", ["https://www.cssn.cn/skgz/bwyc/202601/t20260126_5970704.shtml"]);
  accepted("HL-SHANG-FA-0072", "犬官一类职务的材料不能指认旧题老者本人，也无法推出其老年脸形、衣帽及与犬的关系。新图仅为无名老者肖像想象。", ["https://www.cssn.cn/skgz/bwyc/202601/t20260126_5970704.shtml"]);
  accepted("HL-SHANG-FA-0075", "晚商与周边方国的往来史料不能确定这名青年的使者身份、族属、面容或装束。旧 JPG 添加大块青铜胸甲，与旧提示词也不符；新图仅示意无名路人。", ["https://www.cssn.cn/skgz/bwyc/202601/t20260126_5970704.shtml"]);
  accepted("HL-SHANG-FA-0076", "方国往来史料不能考定旧题老年使者本人、容貌、皮裘或铜饰；旧 JPG 额外胸甲亦无据。新图只示意无名老者，并无身份考定。", ["https://www.cssn.cn/skgz/bwyc/202601/t20260126_5970704.shtml"]);
  accepted("HL-SHANG-FA-0079", "殷墟族邑及族墓地研究只提供聚落背景，不能据此复原“族邑首领”青年的本人面貌、骨箍、玉钺或衣着。首稿与相邻肖像过近已退回；新图仅为不同个体的想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552711.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);
  accepted("HL-SHANG-FA-0080", "殷墟族邑考古不能证明旧题老者本人是首领，也不能复原其骨箍、玉钺、面貌和服饰。新图仅作无名老者肖像想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552711.shtml", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"]);

  accepted("HL-SHANG-FA-0085", "商代动物考古材料可支持畜牧背景，不能复原旧题青年牧人的具体脸、服饰或职业。新图仅为无名人物想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml"]);
  accepted("HL-SHANG-FA-0086", "商代有畜牧活动的考古线索，不足以证成旧题老年牧人的具体身份与容貌。新图为独立虚构老者。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202210/t20221031_5556949.shtml"]);
  accepted("HL-SHANG-FA-0089", "商代青铜酒器有实物，但不能凭酒器断定旧题“酒正”是商代确切官名或此人的身份与衣着。新图只作无名青年想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/202010hdzg/"]);
  accepted("HL-SHANG-FA-0090", "馆藏商代酒器只提供器物背景，不证实旧题老年酒正的官职、面貌及装束。新图是无名老者肖像想象。", ["https://www.chnmuseum.cn/portals/0/web/zt/202010hdzg/"]);
  accepted("HL-SHANG-FA-0091", "妇好墓骨簪可作为材料线索，不能证明旧题青年贵族乳母的身份、容貌、衣着；旧提示词还误用了男性须貌模板。新图仅为无名女性想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230420_5623450.shtml"]);
  accepted("HL-SHANG-FA-0092", "出土骨簪不能证明旧题老年贵族乳母的真实脸、身份、年龄与衣服；旧提示词含男性“须发”模板错误。新图为无名年长女性肖像想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230420_5623450.shtml"]);
  accepted("HL-SHANG-FA-0097", "甲骨与研究讨论羌及俘属，不足以认证旧题这位老者的族属、俘属身份、瘦弱程度或面貌；新图仅作无名人物想象。", ["https://www.cssn.cn/lsx/lsx_zgs/202210/t20221021_5550929.shtml"]);
  accepted("HL-SHANG-FA-0100", "殷墟有夯土建筑基址，但不能据此考定旧题青年监工的本人容貌、职务、衣着与佩饰；新图仅示意建筑场景旁无名青年。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-FA-0101", "夯土基址仅支持建筑情境，不能复原旧题老年监工本人或其面容、服饰。首稿与另一老者肖像过近已退回，新图仅为无名老者想象。", ["https://cssn.cn/kgxc/kgxc_kgxl/202211/t20221120_5565364.shtml"]);
  accepted("HL-SHANG-LS-0003", "考古可证晚商殷墟分布洹河两岸，宫殿宗庙区在南岸、王陵区在北岸；旧提示词中的具体河道、田作、人物和牛车位置无从复原。新图只作宽幅地貌想象，不作遗址测绘图。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0017", "晚商洹河两岸聚落有考古依据，但旧题夜景的月相、灯火、河道与房舍位置无法考定；新图明确为夜间地貌想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0018", "考古可证洹河流域晚商聚落，不能复原旧题雨雾天的河道、植被、房舍与人物位置；旧提示词还允许油伞，已排除。新图仅作雨雾地貌想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);

  accepted("HL-SHANG-LS-0019", "洹河流域的晚商聚落有考古依据；图中河道走向、房屋、雪后景象、人物衣着和视点均为现代推想。旧提示词将隆冬与青黄粟田并置，已改为收获后枯茬。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230412_5619581.shtml", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0020", "洹河周边存在晚商聚落，但图中河道、茅屋、田块、人物及黄昏时刻不能据此精确复原，均作为现代场景想象。", ["https://www.cssn.cn/kgxc/kgxc_kgxl/202304/t20230412_5619581.shtml", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-SC-0044", "甲骨整治、钻凿、灼烧与卜兆有馆方依据，但夜间人物、房舍、衣着和细节动作均属推想。首稿后景误出高架屋顶与围栏，已退稿；重绘图屋外只有空地与夜空。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202108/t20210802_250929.shtml"]);
  accepted("HL-SHANG-SC-0045", "甲骨占卜为有据时代背景，雨雾、人物和堂舍是现代推想。旧提示词允许可能晚出的油伞，本图完全避开伞具，甲骨不写伪字。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202108/t20210802_250929.shtml"]);
  accepted("HL-SHANG-SC-0046", "商代甲骨占卜有据，但雪后日期、房舍、人物和衣物不可据此确证。图中裂纹是示意，不是馆藏甲骨实物复原。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202108/t20210802_250929.shtml"]);
  accepted("HL-SHANG-SC-0047", "甲骨占卜有考古依据，黄昏场面和人员房舍为现代想象。首稿误加显眼瞭望塔与栅栏，缺少对应证据，已退稿重绘为简素屋檐和空地。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202108/t20210802_250929.shtml"]);
  accepted("HL-SHANG-SC-0076", "殷墟出土车马坑与道路车辙支持双轮单辕、常见双马的基本形制，却不能证明旧题持弓持戈三人贵族夜行阵容、道路两侧居址及具体夜景。新图只作一御者夜行想象。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2", "https://www.cssn.cn/kgxc/kgxc_xccz/202211/t20221108_5562116.shtml"]);
  accepted("HL-SHANG-SC-0077", "车马坑与道路遗迹不能考定旧题雨雾天的贵族出行、三名武装乘员或油伞。新图仅示意无名御者驾双马车经过湿路。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2", "https://www.cssn.cn/kgxc/kgxc_xccz/202211/t20221108_5562116.shtml"]);
  accepted("HL-SHANG-SC-0078", "车马坑只支持车辆基本形制，不能证实旧题雪后武装贵族车队。首稿额外生成无据的高塔已退回，新图改为开阔雪后原野的一车两马想象。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2", "https://www.cssn.cn/kgxc/kgxc_xccz/202211/t20221108_5562116.shtml"]);
  accepted("HL-SHANG-SC-0079", "殷墟车马与道路发现不能认证旧题持弓持戈的贵族黄昏出行。新图只示意一名无名御者驾双马车，日落时间及环境为艺术想象。", ["https://www.yinxubwg.cn/yxgw/exhibitionIndex/exhibitionDetail?exhibitionId=2", "https://www.cssn.cn/kgxc/kgxc_xccz/202211/t20221108_5562116.shtml"]);
  accepted("HL-SHANG-SC-0108", "河南博物院资料可证龟甲、牛肩胛骨整治与背面钻凿，但不能复原旧题五人作坊、工具清单、开顶工房或夜间流程。新图仅示意无字骨料准备，不伪造甲骨文。", ["https://www.chnmus.net/ch/collection/appraise/details.html?id=512158170971602816"]);
  accepted("HL-SHANG-SC-0109", "馆藏材料支持牛肩胛骨整治与钻凿，不能认证旧题雨雾作坊、具体工具流程或人员。首稿龟甲腹背形制错配、次稿出现无据高塔均已退回；新图仅示意无字牛肩胛骨加工。", ["https://www.chnmus.net/ch/collection/appraise/details.html?id=512158170971602816"]);
  accepted("HL-SHANG-SC-0111", "晚商牛肩胛骨上的整治凹穴与灼裂有实物依据；图中工房、两名工匠、尖头工具、陶碗和黄昏时刻均为现代想象。旧题的五人作坊布局及工具组合缺乏逐项实证，未把旧 JPG 当作视觉输入。", ["https://english.chnmus.net/en/collection/details.html?id=7109454934331887616", "https://www.cambridge.org/core/journals/early-china/article/12-an-experiment-in-making-late-shang-oracle-bones/5EB119CF86C7904DB90CAD7BDB56CD6F"]);

  accepted("HL-SHANG-LS-0002", "教科文组织资料可证殷墟在洹河两岸并有夯土与木构遗迹，不能还原图中的河湾、秋景、房屋、人群或固定北岸俯望宫殿的画面。新图为现代场景想象。", ["https://whc.unesco.org/en/list/1114"]);
  accepted("HL-SHANG-LS-0005", "联合国教科文组织预备名单将三星堆归于古蜀青铜文明，博物馆确认其在鸭子河畔；旧题“商代三星堆”易误读为商王朝统属，旧提示词从北岸望南岸宫殿祭祀区及龙门山方位也不能据此确定画面。新图仅为古蜀河岸想象。", ["https://whc.unesco.org/en/tentativelists/5816/", "https://www.sxd.cn/Guide"]);
  accepted("HL-SHANG-LS-0013", "洹河与殷墟遗迹有据；月夜、河湾、低矮屋影及单点火光均为现代推想，不指称宫庙区的实际夜景或特定照明制式。", ["https://whc.unesco.org/en/list/1114"]);
  accepted("HL-SHANG-LS-0014", "殷墟洹河区位有据，图中雨雾、河湾、房屋和行人均为现代推想。旧提示词机械允许油伞，缺少商代依据，新图完全避开伞具。", ["https://whc.unesco.org/en/list/1114"]);
  accepted("HL-SHANG-LS-0015", "殷墟洹河位置与土木基址有据，但图中降雪、河道、屋顶、植被和日期均无法按实物精确复原。旧提示词的冬雪色彩和地上建筑组合应视为想象，已避免生长中的夏季植被。", ["https://whc.unesco.org/en/list/1114"]);
  accepted("HL-SHANG-LS-0016", "殷墟位于洹河两岸，宫殿宗庙遗址有考古依据；图中的河道、对岸台地与房舍、树木、人物和晚霞并非遗址实测复原。", ["https://whc.unesco.org/en/list/1114"]);
  accepted("HL-SHANG-LS-0025", "三星堆为鸭子河畔的古蜀遗址，与晚商大致同时；夜间村落、河岸视角与房舍为现代想象，旧题的“商代”辖属及宫祭分区不据此认定。", ["https://www.sckg.com/shangzhou/1575.html", "https://www.nature.com/articles/s40494-023-01105-0"]);
  accepted("HL-SHANG-LS-0026", "三星堆与鸭子河的地理关系有据；图中初夏雨雾、河道、植被、房舍及视角均为现代推想。旧题油纸伞和具体祭祀建筑未沿用。", ["https://www.sckg.com/shangzhou/1575.html", "https://www.nature.com/articles/s40494-023-01105-0"]);
  accepted("HL-SHANG-LS-0027", "鸭子河畔遗址有据，具体冬季降雪和图中村落布局无据，雪景明确标作假设。旧题雪后绿色稻田的矛盾已删除。", ["https://www.sckg.com/shangzhou/1575.html", "https://www.nature.com/articles/s40494-023-01105-0"]);
  accepted("HL-SHANG-LS-0028", "古蜀三星堆与鸭子河的地理关系有据；夕照河湾、远处房舍、岸线和人物均为现代推想，未复原旧题宫祭区布局。", ["https://www.sckg.com/shangzhou/1575.html", "https://www.nature.com/articles/s40494-023-01105-0"]);

  accepted("HL-SHANG-SC-0048", "国博甲骨资料可证晚商有田猎及事前卜问，不能证成此夜间停歇场面、人物、溪谷或木弓制式。旧题的两乘车、数十持矛徒卒、绳网、鹿猪猎获与灯烛夜猎没有被当作已证实场面。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36303.shtml"]);
  accepted("HL-SHANG-SC-0049", "晚商田猎有甲骨资料支持；这场雨、溪边地形、人物、木弓、远处鹿及衣着均是现代推想。旧提示词可能晚出的油伞和复杂围猎队形均未采用。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36303.shtml"]);
  accepted("HL-SHANG-SC-0050", "甲骨可证田猎活动，不能证明特定雪日、溪流、追踪者、蹄痕、冬衣或木弓外形。雪地和枯草为季节一致性处理，不宣称考古复原。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36303.shtml"]);
  accepted("HL-SHANG-SC-0051", "晚商有田猎记载，但此黄昏、两人、远鹿、溪流和地貌皆是现代想象，不对应某次可辨认的王室猎事；旧图两乘车、徒卒合围、绳网及高台均未复现。", ["https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36303.shtml"]);
  accepted("HL-SHANG-SC-0052", "王陵区大型墓道和木椁遗迹有考古依据；夜间施工、月光、火盆、人物、棺木及具体布置均为现代想象，不能当作某一座墓的真实下葬记录。", ["https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://shangkingtomb.archeodata.sinica.edu.tw/pages/rebuild/main_2a.html", "https://www.cssn.cn/kgxc/kgxc_kgxl/202212/t20221227_5574475.shtml"]);
  accepted("HL-SHANG-SC-0053", "墓坑、墓道与木构遗迹有据，但雨天、木棚、棺木、人物及作业次序均为现代想象；不宣称为真实王墓下葬实况。", ["https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://shangkingtomb.archeodata.sinica.edu.tw/pages/rebuild/main_2a.html", "https://www.cssn.cn/kgxc/kgxc_kgxl/202212/t20221227_5574475.shtml"]);
  accepted("HL-SHANG-SC-0054", "有大型墓道及木椁遗迹作为形制依据；积雪、运棺、人员、木梁位置与具体时序均为现代推想，不是考定史实。", ["https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://shangkingtomb.archeodata.sinica.edu.tw/pages/rebuild/main_2a.html", "https://www.cssn.cn/kgxc/kgxc_kgxl/202212/t20221227_5574475.shtml"]);
  accepted("HL-SHANG-SC-0055", "大型墓道与木椁形制有据；夕照、送棺人群、棺木运送方式及施工阶段均属现代想象，不对应已证实的具名王墓仪式。", ["https://museum.ihp.sinica.edu.tw/exhibitions/28/", "https://shangkingtomb.archeodata.sinica.edu.tw/pages/rebuild/main_2a.html", "https://www.cssn.cn/kgxc/kgxc_kgxl/202212/t20221227_5574475.shtml"]);

  accepted("HL-SHANG-SC-0056", "商代卜辞和相关研究可支持求雨、舞的主题，不能复原旧题“舞雩”的定式动作、夜间时刻、三名舞者、服饰或地火。旧图高坛木杆、羽饰、铜铃、举甲和数十跪众均未采用。", ["https://www.cssn.cn/zjzg/fzyj/xstt/202503/t20250304_5855573.shtml", "https://www.cssn.cn/wx/wx_wxcsx/202303/t20230331_5617296.shtml", "https://www.neac.gov.cn/seac/c103391/202212/1159927.shtml"]);
  accepted("HL-SHANG-SC-0057", "商代求雨与舞的主题有文字讨论，但图中在细雨里继续动作、人员服饰和场地均是现代推想。旧提示词的雨中干裂农田自相矛盾，已改为湿地；油伞、羽披肩、高坛不出现。", ["https://www.cssn.cn/zjzg/fzyj/xstt/202503/t20250304_5855573.shtml", "https://www.cssn.cn/wx/wx_wxcsx/202303/t20230331_5617296.shtml", "https://www.neac.gov.cn/seac/c103391/202212/1159927.shtml"]);
  accepted("HL-SHANG-SC-0058", "史料只支持商人关注雨水并有舞的线索，不能推出雪日求雨舞这一史实。此图仅沿旧分类做雪后季节想象，薄雪、枯草、冬衣和动作均不作考定；不再混入干裂农田。", ["https://www.cssn.cn/zjzg/fzyj/xstt/202503/t20250304_5855573.shtml", "https://www.cssn.cn/wx/wx_wxcsx/202303/t20230331_5617296.shtml", "https://www.neac.gov.cn/seac/c103391/202212/1159927.shtml"]);
  accepted("HL-SHANG-SC-0059", "卜辞相关研究可供求雨与舞的主题参考，无法确认黄昏、四人、步舞动作、服饰和场地。旧稿高坛、羽饰、铜铃与跪众等定式仪式细节未复现。", ["https://www.cssn.cn/zjzg/fzyj/xstt/202503/t20250304_5855573.shtml", "https://www.cssn.cn/wx/wx_wxcsx/202303/t20230331_5617296.shtml", "https://www.neac.gov.cn/seac/c103391/202212/1159927.shtml"]);
  accepted("HL-SHANG-SC-0064", "殷墟制陶遗存及刘家庄北地泥质豆、簋、盆有据；夜间作业、两名匠人、陶拍、工棚、小窑及照明均为现代想象。旧题三窑、快轮及成排陶鬲不据此复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552611.shtml", "https://paper.people.com.cn/rmrbwap/html/2021-02/06/nw.D110000renmrb_20210206_1-05.htm"]);
  accepted("HL-SHANG-SC-0065", "制陶作坊及部分陶器器型有据；雨晨、棚舍平面、匠人、手塑动作与远处窑形均是现代推想。未沿用旧题油伞与三座窑的确定性陈列。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552611.shtml", "https://paper.people.com.cn/rmrbwap/html/2021-02/06/nw.D110000renmrb_20210206_1-05.htm"]);
  accepted("HL-SHANG-SC-0066", "制陶遗存存在，但降雪、衣着、烧窑、棚内工作流程及人物均无法按考古遗物逐项确证；冬景属现代想象。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552611.shtml", "https://paper.people.com.cn/rmrbwap/html/2021-02/06/nw.D110000renmrb_20210206_1-05.htm"]);
  accepted("HL-SHANG-SC-0067", "作坊存在及泥质豆、盆类有考古依据；黄昏运坯、窑火、棚舍、人员和场地组合为现代想象，不是刘家庄北地实测复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552611.shtml", "https://paper.people.com.cn/rmrbwap/html/2021-02/06/nw.D110000renmrb_20210206_1-05.htm"]);
  accepted("HL-SHANG-SC-0080", "殷墟有宗庙遗址，卜辞涉及征伐、占卜与祖先祭祀；但无法由此复原旧题的“出师告庙”具体礼序、夜间场面、庙宇外形、旗列、兵车、牺牲与铜鼎。新图仅用无名人物、素朴屋舍和无铭肩胛骨作现代推想，非出土原物复刻。", ["https://whc.unesco.org/en/list/1114", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36517.shtml"]);
  accepted("HL-SHANG-SC-0081", "晚商征伐、宗庙与占卜可作宽泛背景，不能据此复原雨中“出师告庙”的礼序、人员、庙宇或装备。旧题王者、兵车、旗列、鼎列和油伞均未采用；新图仅是雨中整装的现代想象。", ["https://whc.unesco.org/en/list/1114", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36517.shtml"]);
  accepted("HL-SHANG-SC-0082", "史料只支撑晚商征行、宗庙与占卜的宽泛背景，不能确认雪天“出师告庙”事件。新图沿旧题做纯虚构季节变体：四名旅者、雪地、屋舍和路线均未考定；旧图庙门、王者、兵车、旗帜等未复现。", ["https://whc.unesco.org/en/list/1114", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36517.shtml"]);
  accepted("HL-SHANG-SC-0083", "殷墟宗庙基址与商代征伐卜辞提供背景，却无法考定黄昏“出师告庙”的动作、人物、庙宇立面或军阵。新图只保留无名人物、包袱和极简土基作现代推想；旧题王者、牺牲、铜鼎、兵车与旗列均舍去。", ["https://whc.unesco.org/en/list/1114", "https://www.chnmuseum.cn/portals/0/web/zt/20191022jiagu/", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36517.shtml"]);
  accepted("HL-SHANG-SC-0084", "甲骨研究可支持商代积贮与物资流动，史料亦有贡龟及贝的记载；图中夜间交接、布包、储物棚、人物与海贝组合均为现代想象，不是确切方国贡纳场景。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/13/", "https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247342.shtml"]);
  accepted("HL-SHANG-SC-0085", "商代物资积贮可作为宽泛背景；雨晨、棚舍、布包交接、盛贝陶碗与参与者均是推想，不宣称恢复殷都宫殿区库房实景。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/13/", "https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247342.shtml"]);
  accepted("HL-SHANG-SC-0086", "积贮与物资流动有文字背景，但雪日、四人、衣着、棚舍形制和海贝交接方式均非已证实画面。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/13/", "https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247342.shtml"]);
  accepted("HL-SHANG-SC-0087", "商代物资积贮和贝的价值有据；夕阳、交接人物、布包数量及房舍组合为现代想象，不等同方国使节清点贡物的纪实复原。", ["https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36571.shtml", "https://museum.ihp.sinica.edu.tw/exhibitions/13/", "https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200826_247342.shtml"]);
  accepted("HT-N20261104-G008", "旧题把顶尊跪坐人像作为八号坑单件完整器，又虚构王族大巫、神殿与礼仪。四川考古资料说明有关尊口、跪坐人和兽座构件跨二、三、八号坑拼对；本图只做分离构件的原创意象，绝非馆藏实物照片或精确复原。", ["https://www.sckg.com/dynamics/2752.html", "https://www.sckg.com/dynamics/2976.html"]);
  accepted("HT-N20261104-G009", "三号坑确有铜顶尊跪坐人像，论文记述大口尊、方形承板与双手前合。旧题把古蜀器物套入后世《周礼》服制、三跪九叩及神庙大殿，均不能当实证。新图只做造型意象，不冒充器物原照。", ["https://www.sckg.com/uploads/soft/20230728/2-230HQ05153910.pdf", "https://www.cssn.cn/kgxc/kgxc_kgxl/202209/t20220930_5545298.shtml"]);
  accepted("HT-N20261105-G008", "四川考古资料显示多级青铜神坛涉及二、三、七、八号坑跨坑拼对及研究性复原，旧题却写成二号坑完整三层器，并虚构神兽、神山、万人祭礼的确定场景。新图仅为原创结构意象；级数、人物与组合比例均不冒充考定。", ["https://www.sckg.com/dynamics/2976.html", "https://www.sckg.com/dynamics/2898.html", "https://www.sckg.com/dynamics/2890.html"]);
  accepted("HT-N20261106-G005", "三星堆二号坑有一号青铜神树；“太阳神鸟”金饰却于 2001 年出土成都金沙，不能挂到三星堆神树上。旧题还把十日神话、鸟数、巫祝和祭祀场面写成定论。新图仅作青铜树枝鸟意象，准确数量与神话含义不作考定。", ["https://www.sckg.com/dynamics/2976.html", "https://www.sckg.com/uploads/soft/20230728/2-230HQ51221O7.pdf", "https://www.jinshasitemuseum.com/seardetail/2151"]);

  accepted("HT-N20261108-G005", "四川考古资料记载三星堆青铜神坛跨多个祭祀坑拼对，馆方展示还涉及研究性数字复原。旧题写成三号坑完整单件、固定四层天宇结构，并虚构金袍大祭司与仪式；新图只做分离青铜构件的原创材质意象，不冒充实物或宇宙观定论。", ["https://www.sckg.com/dynamics/2890.html", "https://www.sckg.com/dynamics/2898.html", "https://digicol.sckg.com/index.php?a=index&aid=321&c=View&m=home"]);
  accepted("HT-W20261029D-G083", "孝民屯铸铜遗址的陶范、模芯与炉类遗存有发掘资料支撑，但不能据此指定后母戊鼎在该处铸造，也不能还原十余座高炉、数十赤膊工匠同步浇铸的场面。本图仅用两名无名人物查看陶范作现代想象；衣着、炉体和地面布局均不作考定。首稿多出整排围栏，已退稿。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552695.shtml", "https://archaeology.pku.edu.cn/info/1032/3371.htm", "https://www11.ihp.sinica.edu.tw/storage/w2_file/2817QjtCyDS.pdf"]);
  accepted("HL-SHANG-LS-0004", "旧提示词把河道方向、视点、夯土围聚落、捕鱼和牛群写成确定景况，缺少对该地点该时段的直接证据。新图仅呈现低平冲积河漫滩与远处小型聚落意象，不声称古河道精确位置。", ["https://html.rhhz.net/DSJYJ/20170305.htm", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0006", "旧提示词对山体方位、树种、聚落围墙和田地分布作精确断言。太行山东麓存在商代遗址，但本图只呈现秋季山麓丘陵与粟田意象，非某处遗址地貌复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552621.shtml", "https://whly.hebei.gov.cn/c/2025-09-29/582764.html"]);
  accepted("HL-SHANG-LS-0007", "旧提示词将南岸视角、东北地平线、柳榆成行、方形土垣和桑田视为确定细节。新图只做漳水地区低平河漫滩意象，不当作古河道位置或聚落形制证据。", ["https://html.rhhz.net/DSJYJ/20170305.htm", "https://wenwu.hebei.gov.cn/system/2023/09/24/030252697.shtml"]);
  accepted("HL-SHANG-LS-0008", "旧提示词把方形日晒盐田、海岸线、牛车道路与棚址布局写成确定事实。鲁北商周盐业考古可支持卤水坑井、盐灶、盔形器等要素；新图仅作煮盐场景意象，海岸位置与设施组合不作精确复原。", ["https://news.iqilu.com/shandong/shandonggedi/20181101/4096830.shtml", "https://www.cnsalt.cn/article/858.html", "https://ir.pku.edu.cn/handle/20.500.11897/6557"]);

  accepted("HL-SHANG-LS-0009", "殷墟位于洹河两岸及周围古湿地、河道演化有史源支持，无法考定图中的夜间河湾、月色、地火或人物。旧题对南岸宫殿、北岸作坊、成排草顶、耕田与独木舟的精确配置未沿用。", ["https://whc.unesco.org/en/list/1114/", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml", "https://www.cssn.cn/kgxc/lbt/202303/t20230303_5601006.shtml"]);
  accepted("HL-SHANG-LS-0010", "殷墟与洹河的大体地理关系可核实，但图中雨雾、河湾、湿岸台地和两名行人都是现代推想。旧题将宫殿、作坊固定在两岸并加入油伞、舟与完整建筑的做法未采用。", ["https://whc.unesco.org/en/list/1114/", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml", "https://www.cssn.cn/kgxc/lbt/202303/t20230303_5601006.shtml"]);
  accepted("HL-SHANG-LS-0011", "史料支持殷墟与洹河两岸、周边湿地的关系，但不能证明某次商代雪景或此处河岸。雪后场面仅沿旧题作季节想象；无绿田、独木舟、两岸定址宫殿及作坊。", ["https://whc.unesco.org/en/list/1114/", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml", "https://www.cssn.cn/kgxc/lbt/202303/t20230303_5601006.shtml"]);
  accepted("HL-SHANG-LS-0012", "殷墟跨洹河两岸这一背景可据考古确认，图中的夕照河曲、远处小型居住剪影和岸边行人均是现代想象，非实测复原。旧题固定宫殿/作坊岸位、冒烟棚屋、耕作与独木舟未复现。", ["https://whc.unesco.org/en/list/1114/", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml", "https://www.cssn.cn/kgxc/lbt/202303/t20230303_5601006.shtml"]);
  accepted("HL-SHANG-LS-0021", "旧提示词将古河道方向、视点、夯土围聚落、捕鱼和牛群当作特定时空的确定景况，月夜道具与活动细节亦无直接证据。本图仅是冲积平原的月夜现代场景意象，不作古河道、聚落和人物事件的精确复原。", ["https://html.rhhz.net/DSJYJ/20170305.htm", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0022", "旧提示词将古河道方向、视点、夯土围聚落、捕鱼和牛群当作特定时空的确定景况，雨雾道具与活动细节亦无直接证据。本图仅是冲积平原的雨雾现代场景意象，不作古河道、聚落和人物事件的精确复原。", ["https://html.rhhz.net/DSJYJ/20170305.htm", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0023", "旧提示词将古河道方向、视点、夯土围聚落、捕鱼和牛群当作特定时空的确定景况，冬雪道具与活动细节亦无直接证据。本图仅是冲积平原的冬雪现代场景意象，不作古河道、聚落和人物事件的精确复原。", ["https://html.rhhz.net/DSJYJ/20170305.htm", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0024", "旧提示词将古河道方向、视点、夯土围聚落、捕鱼和牛群当作特定时空的确定景况，黄昏道具与活动细节亦无直接证据。本图仅是冲积平原的黄昏现代场景意象，不作古河道、聚落和人物事件的精确复原。", ["https://html.rhhz.net/DSJYJ/20170305.htm", "https://www.cssn.cn/skgz/bwyc/202405/t20240531_5755936.shtml"]);
  accepted("HL-SHANG-LS-0029", "旧提示词把西向镜位、林木种类、聚落夯土墙、粟田位置及月夜道具作确定性呈现。太行山东麓确有商代遗址分布，但本图仅为该区域月夜地貌的原创想象，不是遗址复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552621.shtml", "https://whly.hebei.gov.cn/c/2025-09-29/582764.html"]);
  accepted("HL-SHANG-LS-0030", "旧提示词把西向镜位、林木种类、聚落夯土墙、粟田位置及雨雾道具作确定性呈现。太行山东麓确有商代遗址分布，但本图仅为该区域雨雾地貌的原创想象，不是遗址复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552621.shtml", "https://whly.hebei.gov.cn/c/2025-09-29/582764.html"]);
  accepted("HL-SHANG-LS-0031", "旧提示词把西向镜位、林木种类、聚落夯土墙、粟田位置及冬雪道具作确定性呈现。太行山东麓确有商代遗址分布，但本图仅为该区域冬雪地貌的原创想象，不是遗址复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552621.shtml", "https://whly.hebei.gov.cn/c/2025-09-29/582764.html"]);
  accepted("HL-SHANG-LS-0032", "旧提示词把西向镜位、林木种类、聚落夯土墙、粟田位置及黄昏道具作确定性呈现。太行山东麓确有商代遗址分布，但本图仅为该区域黄昏地貌的原创想象，不是遗址复原。", ["https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552621.shtml", "https://whly.hebei.gov.cn/c/2025-09-29/582764.html"]);

  const acceptedTitles=Object.freeze({
    'HT-E20261023-G001':'二里头3号基址M3绿松石龙形器与铜铃·发掘示意',
    'HT-W20261028B-G002':'二里头3号基址M3绿松石龙形器与铜铃·清理研究示意',
    'HT-W20261030F-G001':'二里头M11镶嵌绿松石兽面纹铜牌饰·器形示意',
    'HT-N20261028-G010':'二里头宫殿庭院陶质排水管·营造示意',
    'HT-W20261028B-G001':'二里头宫殿区南侧早期道路双轮车辙·使用示意',
    'HT-W20261029B-G121':'二里头宫殿区南侧道路双轮车辙·发掘示意',
    'HT-W20261029D-G077':'新砦三重壕沟与浅穴式大型建筑·营造示意',
    'HT-W20261029-G018':'新砦猪首形陶器盖·艺术示意',
    'HT-W20261028B-G003':'二里头文化一、二号宫殿基址·营造示意',
    'HT-W20261031A-G004':'二里头文化一号宫殿基址·院落建筑推拟',
    'HT-W20261028B-G007':'王城岗龙山晚期东西小城·夯土营造示意',
    'HT-W20261029-G016':'王城岗西小城灰坑青铜残片·发掘情境示意',
    'HT-W20261028B-G028':'曾侯乙编钟与建鼓铜座·艺术示意（史实全套65件）',
    'AR-20261020-0635':'二里头文化半地穴居址与窖穴·营造示意',
    'AR-20261021-0054':'二里头文化4号夯土基址·营造示意',
    'AR-20261021-0070':'荥阳大师姑二里头文化城垣与城壕·艺术示意',
    'AR-20261020-0779':'二里头文化二期3号多进院落·营造示意',
    'AR-20261020-0785':'二里头文化二期3号多进院落·集会想象场景',
    'AR-20261020-0632':'二里头文化宫城南墙与7号门塾基址·艺术示意',
    'HT-N20261028-G006':'二里头文化二期5号基址·夯土房址营造示意',
    'AR-20261020-0716':'二里头文化铸铜作坊·工棚营造示意',
    'AR-20261020-0720':'二里头文化铸铜作坊·深秋作业示意',
    'AR-20261020-0722':'二里头文化铸铜作坊·工匠检视陶范示意',
    'JT-HF-XIANQIN-OFF-15021':'比干（另一条目）·商朝',
    'JT-HF-XIANQIN-OFF-16003':'微子启（帝乙长子）·商末周初',
    'JT-HF-XIANQIN-OFF-18008':'甘盘（另一条目）·商朝',
    'JT-HF-XIANQIN-OFF-20004':'伊尹（负鼎俎说汤，传世叙事）·商朝',
    'JT-HF-XIANQIN-OFF-20008':'巫贤（祖乙时期）·商朝',
    'JT-HF-XIANQIN-OFF-20010':'傅说（《说命》传世叙事）·商朝',
    'JT-HF-XIANQIN-SCH-20009':'甘盘（聚落事务场景）·商朝',
    'JT-HF-XIANQIN-SCH-22009':'箕子·商末周初（《洪范》传世叙事）',
    'HL-SHANG-AC-0006':"殷墟玉人所见发式推拟",
    "HL-SHANG-AC-0010":"商晚期铜胄与皮甲残件（甲领铜泡组合待证）",
    "HL-SHANG-AC-0011":"商代童子束发推拟与骨笄（骨环用途未证）",
    "HL-SHANG-AC-0013":"商代老者束发推拟与骨笄",
    "HL-SHANG-CO-0017":"商代农人（协田卜辞启发；耤田身份待证）",
    "HL-SHANG-CO-0061":"商代农人·青年（协田卜辞启发；耤田身份待证）",
    "HL-SHANG-CO-0062":"商代农人·老年（协田卜辞启发；耤田身份待证）",
    "HL-SHANG-CO-0106":"商代农人·冬装（协田卜辞启发；耤田身份待证）",
    "HL-XIA-SC-0116":"二里头聚落礼仪活动想象场景·黄昏",
    "HL-SHANG-FA-0026":"商代女性军事贵族·容貌示意（非妇好定像）",
    "HL-SHANG-FA-0029":"商代农人·容貌示意（耤田身份待证）",
    "HL-SHANG-FA-0031":"商代磬师·容貌示意",
    "HL-SHANG-FA-0033":"商代渔人·容貌示意",
    "HL-SHANG-FA-0034":"商代玉工·容貌示意",
    "HL-SHANG-FA-0036":"商代漆器工匠·容貌示意",
    "HL-SHANG-FA-0039":"商代鲁北煮盐工·容貌示意",
    "HL-SHANG-FA-0040":"商代鼓师·容貌示意",
    "HL-SHANG-FA-0044":"商代贵族男子服饰·青年示意",
    "HL-SHANG-FA-0045":"商代贵族男子服饰·老年示意",
    "HL-SHANG-FA-0088":"商代漆器工匠·老年容貌示意",
    "HL-SHANG-FA-0093":"商代鲁北盐工·青年容貌示意",
    "HL-SHANG-FA-0094":"商代鲁北盐工·老年容貌示意",
    "HL-SHANG-FA-0095":"商代鼓师·青年容貌示意",
    "HL-SHANG-FA-0096":"商代鼓师·老年容貌示意",
    "HL-SHANG-FA-0046":"商代贞人·青年容貌示意",
    "HL-SHANG-FA-0047":"商代贞人·老年容貌示意",
    "HL-SHANG-FA-0051":"商代贵族妇女·青年容貌示意",
    "HL-SHANG-FA-0052":"商代贵族妇女·老年容貌示意",
    "HL-SHANG-FA-0057":"商代田猎贵族·青年容貌示意",
    "HL-SHANG-FA-0058":"商代田猎贵族·老年容貌示意",
    "HL-SHANG-FA-0064":"商代舞人·老年容貌示意",
    "HL-SHANG-FA-0065":"商代小臣·青年容貌示意",
    "HL-SHANG-FA-0066":"商代小臣·老年容貌示意",
    "HL-SHANG-FA-0067":"商代女性军事贵族·青年容貌示意（非妇好定像）",
    "HL-SHANG-FA-0081":"商代渔人·青年容貌示意",
    "HL-SHANG-FA-0082":"商代渔人·老年容貌示意",
    "HL-SHANG-FA-0083":"商代玉工·青年容貌示意",
    "HL-SHANG-FA-0084":"商代玉工·老年容貌示意",
    "HL-SHANG-FA-0087":"商代漆器工匠·青年容貌示意",
    "HL-XIA-SC-0117":"二里头时期伊洛渡河想象场景·夜",
    "HL-XIA-SC-0119":"二里头时期伊洛渡河想象场景·冬雪",
    "HL-SHANG-FA-0068":"商代女性军事贵族·老年容貌示意（非妇好定像）",
    "HL-SHANG-FA-0073":"商代农人·青年容貌示意（耤田身份待证）",
    "HL-SHANG-FA-0074":"商代农人·老年容貌示意（耤田身份待证）",
    "HL-SHANG-FA-0077":"商代磬师·青年容貌示意",
    "HL-SHANG-FA-0078":"商代磬师·老年容貌示意",
    "HT-N20261101-G007":"三星堆青铜大立人与聚集场景·解释性复原",
    "HT-N20261106-G014":"苏埠屯亚醜钺与聚集场景·解释性复原",
    "HT-N20261109-G005":"三星堆青铜大立人双手环握·解释性复原（所持物待证）",
    "AR-20261020-0026":"陶寺遗址观象台夯土台基·营造示意",
    "HT-W20261028B-G023":"战国中山王厝《兆域图》铜版与未完成陵园·规划想象示意",
    "HT-E20261023-G002":"二里头乳钉纹铜爵、网格纹铜鼎与七孔玉刀·器物示意",
    "HT-W20261028B-G004":"二里头乳钉纹铜爵与网格纹铜鼎·作坊陈设示意",
    "HT-W20261028B-G025":"中山王厝墓四龙四凤铜方案与十五连盏灯·分置示意",
    "HT-W20261030F-G002":"陶寺彩绘蟠龙盘与二里头乳钉纹铜爵·跨遗址比较示意",
    "HT-W20261028B-G024":"中山王厝墓山字形器与错银双翼神兽·陈设想象",
    "HT-W20261028B-G017":"滇国石寨山诅盟场面铜贮贝器·器盖微雕示意",
    "HT-E20261023-G003":"陶寺M3072蟠龙盘与晚期M11铜齿环·分期对照",
    "HT-E20261023-G004":"陶寺H3403朱书陶扁壶残片与礼乐器·分期对照",
    "HT-W20261028B-G011":"三星堆二号坑一号青铜神树与五芒太阳形器·分置示意",
    "HT-W20261029-G017":"禹州瓦店磨光黑陶觚、白陶与玉铲·器物示意",
    "HT-W20261029D-G080":"登封王城岗东西并列小城·发掘示意",
    "HT-N20261029-G033":"方城八里桥多网格环壕与夯土基址·发掘示意",
    "HT-W20261028B-G008":"新砦城址防御设施与猪首形陶器盖·比较示意",
    "HT-W20261028B-G009":"陶寺中期观象台基址与晚期墓葬铜齿环·分期比较",
    "HT-W20261028B-G014":"金沙太阳神鸟金饰与十节玉琮·分置示意",
    "HT-W20261028B-G015":"成都商业街船棺葬·发掘示意",
    "HT-W20261028B-G021":"江川李家山骑士猎鹿铜扣饰·器物示意",
    "HT-W20261028B-G027":"中山国六号墓铜山字形器与帐构件·馆陈推拟",
    "HT-W20261028B-G029":"曾侯乙墓二十八宿漆衣箱与彩绘内棺·器物示意",
    "HT-W20261029B-G122":"二里头宫城东北一号巨型坑·考古发掘示意",
    "HT-W20261029B-G123":"新砦外壕地层与城址防御设施·发掘示意",
    "HT-W20261029B-G124":"陶寺早中期仓储区大型窖穴·发掘示意",
    "HT-W20261029B-G125":"二里头绿松石作坊原料与磨制工序·艺术示意",
    "HT-W20261029D-G076":"陶寺观象台夯土基址与朱书扁壶残片·异期对照示意",
    "HT-W20261029D-G079":"二里头宫城南路双轮车辙·发掘示意",
    "HT-W20261029E-G105":"陶寺观象台夯土基址与山地日出·研究示意",
    "HT-W20261029E-G106":"二里头中心区两纵两横路网·模型示意",
    "HT-W20261030A-G001":"陶寺观象台夯土柱基残段·发掘示意",
    "HT-W20261031A-G007":"陶寺彩漆木杆与红色立表·异墓对照示意",
    "HT-W20261031A-G008":"二里头绿松石作坊遗物与VM3龙形器·分开展示示意",
    "HT-W20261103C-G001":"二里头道路网、围垣与车辙·发掘示意",
    "HT-W20261105A-G002":"二里头绿松石与铸铜作坊遗迹·分区发掘示意",
    "HT-W20261028B-G006":"二里头七孔玉刀与牙璋·器物对照示意",
    "HT-W20261028B-G010":"盘龙城宫殿基址与玉戈铜鼎·馆藏对照示意",
    "HT-W20261028B-G026":"中山王厝铁足铜鼎与虎噬鹿屏风座·器物示意",
    "HT-W20261029D-G081":"城子崖多期叠压城墙·考古发掘示意",
    "HT-W20261030G-G019":"夏启钧台之享·传世文献想象场景",
    "HT-W20261031A-G021":"陶寺观日遗迹·日出观测解释示意",
    "HT-W20261102B-G002":"二里头铸铜作坊·工艺活动想象场景",
    "HT-W20261103B-G008":"鸣条之战·传世文献想象场景",
    "HT-W20261105A-G009":"景亳之命·传世文献想象场景",
    "JT-EV-0005-MJ-01":"大禹治水·过家门民间传说想象",
    "JT-EV-0005-ZS-01":"大禹治水·《史记》山川勘察叙事想象",
    "HT-W20261029E-G110":"周原齐家石玦作坊遗物与庄白史墙盘·分开展示示意",
    "AR-20261020-0004":"良渚莫角山大型台基木作营造·假设示意",
    "AR-20261020-0010":"良渚莫角山大型台基聚集场面·假设示意",
    "AR-20261020-0012":"石峁皇城台门址与大台基南护墙·遗址示意",
    "AR-20261020-0015":"石峁皇城台大台基木柱营造·假设示意",
    "AR-20261020-0021":"石峁皇城台门址人群聚集·假设示意",
    "AR-20261020-0022":"石峁皇城台门址月夜火光·假设示意",
    "AR-20261021-0024":"牛河梁女神庙土木营造·假设示意",
    "AR-20261021-0029":"牛河梁女神庙土木建筑雪夜·假设示意",
    "AR-20261021-0030":"牛河梁女神庙陶器供献聚集·假设示意",
    "AR-20261021-0032":"大地湾F901大型房址·木茅建筑新建假设示意",
    "AR-20261021-0040":"大地湾F901前院普通聚集·假设示意",
    "AR-20261021-0041":"双槐树遗址三重环壕与夯土基址·地貌示意",
    "AR-20261021-0044":"双槐树二号院落木柱营造·假设示意",
    "AR-20261021-0050":"双槐树二号院落三道门前人群·假设示意",
    "HT-N20261029-G038":"尚义四台第一期半地穴房址与细石叶·发掘示意",
    "HT-W20261029E-G104":"石峁皇城台石砌护坡与大台基·考古推拟",
    "HT-W20261031A-G001":"石峁皇城台南护墙嵌石雕·发掘示意",
    "HT-W20261031A-G003":"良渚莫角山人工土台与房屋基址·考古推拟",
    "HT-W20261101A-G001":"河姆渡第二文化层木构水井·考古推拟",
    "HT-W20261101A-G002":"大何庄齐家文化7号白灰面房址·发掘示意",
    "HT-W20261102A-G001":"石家河印信台黄土台基与套缸·发掘示意",
    "HT-E20261020-G045":"马家窑文化旋纹彩陶罐·GPT Image 形制示意",
    "HT-E20261020-G049":"马家窑半山期鸟形瓮·GPT Image 形制示意",
    "HT-E20261020-G164":"甘肃新石器双耳菱格纹陶瓶·GPT Image 形制示意",
    "HT-E20261020-G175":"马家窑文化三角纹彩陶罐·GPT Image 形制示意",
    "HT-E20261022-G012":"良渚反山M12玉琮王·GPT Image 形制示意",
    "HT-E20261022-G018":"昌都卡若朱墨彩绘双体陶罐·GPT Image 形制示意",
    "HT-E20261024-G001":"上孙家寨马家窑舞蹈纹彩陶盆·GPT Image 形制示意",
    "HT-E20261024-G008":"河姆渡双鸟朝阳象牙蝶形器·GPT Image 形制示意",
    "HT-E20261024-G056":"马家窑半山期曲线纹陶罐·GPT Image 形制示意",
    "HT-E20261024-G064":"红山文化蛇纹石玉钺·GPT Image 形制示意",
    "HT-E20261025-G052":"新石器时代素面穿孔玉璧·GPT Image 形制示意",
    "HT-E20261026-G005":"越国伎乐铜屋·GPT Image 器物示意",
    "HT-E20261026-G006":"商代苏埠屯亚醜铜钺·GPT Image 形制示意",
    "HT-E20261026-G056":"齐家文化双耳磨光陶杯·GPT Image 形制示意",
    "HT-E20261026-G064":"新石器时代素面穿孔玉璧 1915.628·GPT Image 示意",
    "HT-E20261026-G071":"新石器至商时期玉璋·GPT Image 形制示意",
    "HT-E20271027-G142":"新石器至商时期玉戈·GPT Image 形制示意",
    "HT-W20261019-G002":"红山文化碧玉C形龙·GPT Image 形制示意",
    "HT-W20261019-G003":"良渚反山M12玉琮王·斜上视角 GPT Image 形制示意",
    "HT-W20261019-G111":"东北新石器牛首四角坐姿玉人·GPT Image 形制示意",
    "HT-W20261019-G125":"齐家文化三孔玉刀·GPT Image 形制示意",
    "HT-W20261019-G177":"良渚文化素面大玉璧 1917.974·GPT Image 形制示意",
    "HT-N20261029-G035":"壳丘头遗址贝丘与石锛·考古示意",
    "HT-N20261029-G036":"仙居下汤上山文化环壕与土台·考古推拟",
    "HT-N20261029-G037":"安徽郎溪磨盘山遗址地层·考古示意",
    "HT-N20261029-G042":"常州寺墩土墩与环水·考古推拟",
    "HT-W20261029B-G130":"周原齐家制石玦作坊·西周工艺示意",
    "HT-W20261029E-G101":"良渚老虎岭水坝草裹泥坝芯·GPT Image 考古推拟",
    "HT-W20261029E-G102":"良渚钟家港古河道巨型木构件·考古示意",
    "HT-W20261029E-G103":"平粮台南门倒品字形陶排水管·剖面示意",
    "HT-W20261029E-G116":"新津宝墩古城双重土墙与外壕·GPT Image 考古推拟",
    "HT-W20261030G-G005":"良渚古城外围高坝低坝与塘山长堤·GPT Image 水系示意",
    "HT-W20261030G-G009":"西周云塘制骨作坊骨笄磨制·GPT Image 工艺示意",
    "HT-W20261031A-G006":"石峁皇城台骨针制作链·GPT Image 工艺推拟",
    "HT-W20261101A-G009":"河姆渡牛肩胛骨耜与木柄·GPT Image 形制示意",
    "HT-W20261103B-G001":"良渚古城外围高低坝与水网·地貌推拟",
    "HT-W20261105A-G001":"良渚山谷高坝与草裹泥·GPT Image 场景推拟",
    "HT-W20261031A-G020":"石峁皇城台南护墙石雕·GPT Image 遗址推拟",
    "HT-W20261101A-G010":"陵阳河大汶口刻符大口陶尊·GPT Image 器形推拟",
    "HT-W20261101A-G011":"皇娘娘台齐家文化玉石璧·GPT Image 形制示意",
    "HT-W20261102A-G011":"贾湖七孔骨笛·GPT Image 形制示意",
    "HT-W20261102B-G001":"良渚莫角山土台与宫殿基址·地貌推拟",
    "HF-20261015-0119":"伊陟·传世文献人物的 GPT Image 想象肖像",
    "HF-20261015-0120":"巫咸·传世文献人物的 GPT Image 想象肖像",
    "HF-20261015-0125":"祖甲·传世文献人物的 GPT Image 想象肖像",
    "HF-20261022-0001":"外丙·传世文献人物的 GPT Image 想象肖像",
    "HF-20261022-0002":"祖乙·传世文献人物的 GPT Image 想象肖像",
    "HF-20261022-0003":"武乙·传世文献人物的 GPT Image 想象肖像",
    "HF-20261022-0004":"帝乙·传世文献人物的 GPT Image 想象肖像",
    "HF-20261023-0001":"成汤之子太丁（未即位）·GPT Image 想象肖像",
    "HF-20261023-0010":"祖辛·传世文献人物的 GPT Image 想象肖像",
    "HF-20261023-0013":"南庚·GPT Image 想象肖像",
    "HF-20261023-0017":"祖庚·GPT Image 想象肖像",
    "HF-20261023-0018":"廪辛·GPT Image 想象肖像",
    "HF-20261023-0020":"妇妌（母戊）·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-12004":"祖乙·GPT Image 想象肖像（立姿）",
    "JT-HF-XIANQIN-EMP-13024":"祖乙·GPT Image 想象肖像（河畔坐姿）",
    "JT-HF-XIANQIN-EMP-14015":"雍己·传世文献人物的 GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-15001":"祖乙·GPT Image 想象肖像（室内近景）",
    "JT-HF-XIANQIN-EMP-13026":"武丁·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-15007":"盘庚·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-15008":"小辛·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-15010":"武丁·GPT Image 想象肖像（庭院）",
    "JT-HF-XIANQIN-EMP-15011":"祖庚·GPT Image 想象肖像（檐下）",
    "JT-HF-XIANQIN-EMP-15012":"祖甲·GPT Image 想象肖像（田野旁）",
    "JT-HF-XIANQIN-EMP-15014":"康丁（《史记》作庚丁）·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-17002":"小辛·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-17004":"祖庚·GPT Image 想象肖像（独立）",
    "JT-HF-XIANQIN-EMP-17005":"祖甲·GPT Image 想象肖像（独立站姿）",
    "JT-HF-XIANQIN-EMP-17006":"廪辛·GPT Image 想象肖像（独立站姿）",
    "JT-HF-XIANQIN-EMP-17007":"康丁（《史记》作庚丁）·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-17008":"帝乙·传世文献人物的 GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-18001":"武乙·传世文献人物的 GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-18002":"商末太丁（武乙之子）·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-19001":"太甲·GPT Image 想象肖像（庭门）",
    "JT-HF-XIANQIN-EMP-19002":"沃丁·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-19003":"太庚·GPT Image 想象肖像（庭院）",
    "JT-HF-XIANQIN-EMP-19004":"小甲·GPT Image 想象肖像（庭院独坐）",
    "JT-HF-XIANQIN-EMP-19005":"雍己·GPT Image 想象肖像（空庭）",
    "JT-HF-XIANQIN-EMP-19006":"中丁（亦作仲丁）·GPT Image 想象肖像（河畔）",
    "JT-HF-XIANQIN-EMP-19007":"外壬（旧条目误作“卜己”）·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-19008":"河亶甲·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-19009":"祖乙·GPT Image 想象肖像（田间）",
    "JT-HF-XIANQIN-EMP-19010":"祖辛·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-19011":"沃甲·GPT Image 想象肖像（独行）",
    "JT-HF-XIANQIN-EMP-19012":"祖丁·GPT Image 想象肖像（庭院）",
    "JT-HF-XIANQIN-EMP-19013":"南庚·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-19014":"阳甲·GPT Image 想象肖像（庭门）",
    "JT-HF-XIANQIN-EMP-19015":"小辛·GPT Image 想象肖像（庭院）",
    "JT-HF-XIANQIN-EMP-19016":"小乙·GPT Image 想象肖像（雨后）",
    "JT-HF-XIANQIN-EMP-20001":"成汤·GPT Image 想象肖像（庭院）",
    "JT-HF-XIANQIN-EMP-20002":"外丙·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-20003":"仲壬（《史记》作中壬）·GPT Image 想象肖像",
    "JT-HF-XIANQIN-EMP-21001":"太甲·GPT Image 想象肖像（林径）",
    "JT-HF-XIANQIN-EMP-21002":"沃丁·GPT Image 想象肖像（庭外）",
    "JT-HF-XIANQIN-EMP-21003":"太庚·GPT Image 想象肖像（独坐）",
    "JT-HF-XIANQIN-EMP-21004":"小甲·GPT Image 想象肖像（庭外）",
    "JT-HF-XIANQIN-EMP-21005":"雍己·GPT Image 想象肖像（田径）",
    "JT-HF-XIANQIN-EMP-21006":"太戊·GPT Image 想象肖像（野外独坐）",
    "JT-HF-XIANQIN-EMP-21007":"仲丁·GPT Image 想象肖像（室内独坐）",
    "JT-HF-XIANQIN-EMP-21008":"外壬·GPT Image 想象肖像（土径行走）",
    "JT-HF-XIANQIN-EMP-21009":"河亶甲·GPT Image 想象肖像（墙外）",
    "JT-HF-XIANQIN-EMP-21010":"祖乙·GPT Image 想象肖像（檐下）",
    "JT-HF-XIANQIN-EMP-21011":"祖辛·GPT Image 想象肖像（门前）",
    "JT-HF-XIANQIN-EMP-21012":"沃甲·GPT Image 想象肖像（檐下独坐）",
    "JT-HF-XIANQIN-EMP-21013":"祖丁·GPT Image 想象肖像（墙旁独坐）",
    "JT-HF-XIANQIN-EMP-21014":"南庚·GPT Image 想象肖像（野外）",
    "JT-HF-XIANQIN-EMP-21015":"阳甲·GPT Image 想象肖像（河畔棚下）",
    "JT-HF-XIANQIN-EMP-22005":"小乙·GPT Image 想象肖像（土径）",
    "JT-HF-XIANQIN-EMP-22006":"祖甲·GPT Image 想象肖像（树荫）",
    "JT-HF-XIANQIN-EMP-22007":"微子启·GPT Image 想象肖像（晨间独立像）",
    "JT-HF-XIANQIN-GEN-20012":"商代军人示意（旧题“沚戩”释读待核）",
    "JT-HF-XIANQIN-OFF-17010":"商代人物示意（旧题“傅德”身份待核）",
    "JT-HF-XIANQIN-OFF-18004":"微仲衍·西周宋国·GPT Image 想象肖像",
    "JT-HF-XIANQIN-OFF-18006":"比干·商末谏臣·GPT Image 想象肖像",
    "JT-HF-XIANQIN-OFF-18007":"商代人物示意（旧题“肜侯”身份待核）",
    "JT-HF-XIANQIN-OFF-22010":"比干·商末谏臣·GPT Image 想象肖像（晨前行）",
    "JT-HF-XIANQIN-SCH-17011":"巫贤·祖乙时期·GPT Image 想象肖像",
    "HL-SHANG-CO-0092":"商代武士冬装·GPT Image 服饰示意",
    "HL-SHANG-FA-0015":"商代武士·GPT Image 容貌与装备示意",
    "HL-SHANG-CO-0021":"商代渔人·GPT Image 生活示意",
    "HL-SHANG-CO-0022":"商代玉工·GPT Image 制玉示意",
    "HL-SHANG-CO-0024":"商代漆器工匠·GPT Image 工艺示意",
    "HL-SHANG-CO-0027":"商代鲁北盐工·GPT Image 器形示意",
    "HT-N20261029-G026":"郑州书院街墓地金覆面与饰件·GPT Image 形制示意（非实物照）",
    "HT-N20261103-G006":"殷墟妇好墓跽坐玉人·GPT Image 形制示意（非实物照）",
    "HT-N20261103-G008":"三星堆二号坑青铜大立人·GPT Image 形制示意（非实物照）",
    "HL-SHANG-AC-0014":"商代盐工麻巾与蚌饰·GPT Image 搭配想象",
    "HL-SHANG-CO-0009":"商代女性服役者（旧题女奴）·GPT Image 人物想象",
    "HL-SHANG-CO-0011":"殷墟卜骨契刻者（旧题史官）·GPT Image 作业想象",
    "HL-SHANG-CO-0015":"商代疾患占卜者（旧题巫医）·GPT Image 人物想象",
    "HL-SHANG-CO-0016":"晚商犬官·GPT Image 人物与犬只想象",
    "HL-SHANG-CO-0018":"晚商方国访客·GPT Image 往来想象（旧题来使）",
    "HL-SHANG-CO-0020":"殷墟族邑主事者·GPT Image 人物想象（旧题首领）",
    "HL-SHANG-CO-0023":"商代牧人·GPT Image 畜牧场景想象",
    "HL-SHANG-CO-0025":"商代用酒侍者（旧题酒正）·GPT Image 场景想象",
    "HL-SHANG-CO-0026":"商代抱婴女性（旧题贵族乳母）·GPT Image 生活想象",
    "HL-SHANG-CO-0029":"商代背柴劳作者（旧题羌人俘属）·GPT Image 人物想象",
    "HL-SHANG-CO-0031":"殷墟夯土营建劳作者（旧题监工）·GPT Image 作业示意",
    "HL-SHANG-CO-0038":"商代年长农耕者（旧题奴隶）·GPT Image 人物想象",
    "HL-SHANG-CO-0047":"晚商年长女性服役者（旧题女奴）·GPT Image 人物想象",
    "HL-SHANG-CO-0057":"商代青年疾患占卜参与者（旧题巫医）·GPT Image 想象",
    "HL-SHANG-CO-0058":"商代年长疾患占卜参与者（旧题巫医）·GPT Image 想象",
    "HL-SHANG-CO-0063":"晚商方国青年访客（旧题来使）·GPT Image 人物想象",
    "HL-SHANG-CO-0064":"晚商方国年长访客（旧题来使）·GPT Image 人物想象",
    "HL-SHANG-CO-0067":"晚商族邑青年成员（旧题首领）·GPT Image 人物想象",
    "HL-SHANG-CO-0068":"晚商族邑年长成员（旧题首领）·GPT Image 人物想象",
    "HL-SHANG-CO-0073":"晚商养羊者（旧题牧人）·GPT Image 场景想象",
    "HL-SHANG-CO-0074":"商代年长牧人·GPT Image 畜牧场景想象",
    "HL-SHANG-CO-0077":"商代青年用酒侍者（旧题酒正）·GPT Image 场景想象",
    "HL-SHANG-CO-0078":"商代年长用酒侍者（旧题酒正）·GPT Image 场景想象",
    "HL-SHANG-CO-0079":"商代青年抱婴女性（旧题贵族乳母）·GPT Image 生活想象",
    "HL-SHANG-CO-0080":"商代年长抱婴女性（旧题贵族乳母）·GPT Image 生活想象",
    "HL-SHANG-CO-0085":"晚商年长运柴劳作者（旧题羌人俘属）·GPT Image 人物想象",
    "HL-SHANG-CO-0088":"殷墟青年夯土营建劳作者（旧题监工）·GPT Image 作业想象",
    "HL-SHANG-CO-0089":"殷墟年长夯土营建劳作者（旧题监工）·GPT Image 作业想象",
    "HL-SHANG-CO-0093":"晚商寒季劳作者（旧题奴隶）·GPT Image 人物想象",
    "HL-SHANG-CO-0095":"郑州商城时期佩玉人物（旧题早期贵族）·GPT Image 寒季想象",
    "HL-SHANG-CO-0098":"晚商寒季持陶碗女性（旧题女奴）·GPT Image 生活想象",
    "HL-SHANG-CO-0099":"晚商车旁执辔者（旧题御者）·GPT Image 寒季场景想象",
    "HL-SHANG-CO-0100":"晚商卜骨契刻者（旧题史官）·GPT Image 寒季作业想象",
    "HL-SHANG-CO-0104":"晚商疾患占卜参与者（旧题巫医·冬装）·GPT Image 想象",
    "HL-SHANG-CO-0105":"晚商牵犬者（旧题犬官·冬装）·GPT Image 冬景想象",
    "HL-SHANG-CO-0107":"晚商方国访客（旧题来使·冬装）·GPT Image 冬景想象",
    "HL-SHANG-CO-0109":"殷墟族邑居民（旧题首领·冬装）·GPT Image 冬景想象",
    "HL-SHANG-CO-0112":"晚商牵牛牧人（旧题冬装）·GPT Image 冬景想象",
    "HL-SHANG-CO-0114":"晚商寒季持爵者（旧题酒正）·GPT Image 场景想象",
    "HL-SHANG-CO-0115":"晚商寒季抱婴女性（旧题贵族乳母）·GPT Image 生活想象",
    "HL-SHANG-CO-0118":"晚商寒季年长运柴者（旧题羌人俘属）·GPT Image 人物想象",
    "HL-SHANG-CO-0120":"晚商寒季夯土劳作者（旧题营建监工）·GPT Image 作业想象",
    "HL-SHANG-FA-0002":"郑州商城时期无名男子（旧题平民容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0005":"晚商无名青年（旧题羌俘容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0006":"古蜀地区无名男子（旧题蜀地族群容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0007":"晚商无名长者（旧题老年贵族容貌范型）·GPT Image 肖像想象",
    "HT-N20261104-G007":"妇好墓相关商代玉凤佩形制示意·GPT Image 想象",
    "HT-N20261105-G007":"妇好墓相关卧伏幼鹿玉雕形制示意·GPT Image 想象",
    "HT-W20261029-G015":"新干大洋洲伏鸟双尾青铜虎形制示意·GPT Image 想象",
    "HT-W20261029D-G085":"苏埠屯镂空人面纹铜钺形制示意·GPT Image 想象",
    "HL-SHANG-FA-0009":"晚商无名青年（旧题牧人容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0012":"鲁北晚商无名男子（旧题盐工容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0016":"晚商无名青年（旧题奴隶容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0018":"郑州商城时期无名男子（旧题早期贵族容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0021":"晚商无名女性（旧题女奴容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0022":"晚商车旁无名男子（旧题御者容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0023":"晚商卜骨旁无名男子（旧题史官容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0027":"晚商无名长者（旧题巫医容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0028":"晚商犬旁无名男子（旧题犬官驯犬人容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0030":"晚商边地无名男子（旧题方国来使容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0032":"晚商无名长者（旧题族邑首领容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0035":"晚商牧群旁无名青年（旧题牧人容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0037":"晚商无名中年男子（旧题酒正容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0038":"晚商无名女子（旧题贵族乳母容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0041":"晚商北方无名青年（旧题羌人俘属容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0043":"晚商无名中年男子（旧题营建监工容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0050":"晚商无名老者（旧题奴隶老年版容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0053":"郑州早商无名青年（旧题贵族青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0054":"郑州早商无名老者（旧题贵族老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0059":"晚商无名老妇（旧题女奴老年版容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0060":"晚商无名青年（旧题车马御者青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0061":"晚商无名老者（旧题车马御者老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0062":"晚商无名青年（旧题契刻史官青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0063":"晚商无名老者（旧题契刻史官老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0069":"晚商无名青年（旧题巫医青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0070":"晚商无名老者（旧题巫医老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0071":"晚商犬旁无名青年（旧题犬官青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0072":"晚商犬旁无名老者（旧题犬官老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0075":"晚商道路旁无名青年（旧题方国来使青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0076":"晚商道路旁无名老者（旧题方国来使老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0079":"晚商族邑无名青年（旧题族邑首领青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0080":"晚商族邑无名老者（旧题族邑首领老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0085":"晚商无名青年（旧题牧人青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0086":"晚商无名老者（旧题牧人老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0089":"晚商无名青年（旧题酒正青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0090":"晚商无名老者（旧题酒正老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0091":"晚商无名女性（旧题贵族乳母青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0092":"晚商无名年长女性（旧题贵族乳母老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0097":"晚商无名老者（旧题羌人俘属老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0100":"晚商夯土遗址旁无名青年（旧题营建监工青年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-FA-0101":"晚商夯土遗址旁无名老者（旧题营建监工老年容貌范型）·GPT Image 肖像想象",
    "HL-SHANG-LS-0003":"晚商洹河两岸原野·GPT Image 地貌想象",
    "HL-SHANG-LS-0017":"晚商洹河原野夜景·GPT Image 地貌想象",
    "HL-SHANG-LS-0018":"晚商洹河原野雨雾·GPT Image 地貌想象",
    "HL-SHANG-LS-0019":"晚商洹河原野·冬雪（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0020":"晚商洹河原野·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0044":"晚商甲骨占卜问事·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0045":"晚商甲骨占卜问事·雨雾天（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0046":"晚商甲骨占卜问事·冬雪（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0047":"晚商甲骨占卜问事·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0076":"晚商双马车夜间行路·GPT Image 情境想象",
    "HL-SHANG-SC-0077":"晚商双马车雨雾行路·GPT Image 情境想象",
    "HL-SHANG-SC-0078":"晚商双马车雪后行路·GPT Image 情境想象",
    "HL-SHANG-SC-0079":"晚商双马车黄昏行路·GPT Image 情境想象",
    "HL-SHANG-SC-0108":"晚商甲骨整治夜间示意·GPT Image 情境想象",
    "HL-SHANG-SC-0109":"晚商牛肩胛骨整治雨雾示意·GPT Image 情境想象",
    "HL-SHANG-SC-0111":"晚商甲骨整治钻凿·黄昏（现代工艺想象）·GPT Image",
    "HL-SHANG-LS-0002":"晚商殷墟洹河畔·秋日（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0005":"古蜀三星堆附近鸭子河畔（青铜时代·现代场景想象）·GPT Image",
    "HL-SHANG-LS-0013":"晚商殷墟洹河畔·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0014":"晚商殷墟洹河畔·雨雾天（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0015":"晚商殷墟洹河畔·冬雪（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0016":"晚商殷墟洹河畔·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0025":"古蜀三星堆鸭子河畔·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0026":"古蜀三星堆鸭子河畔·雨雾（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0027":"古蜀三星堆鸭子河畔·假设雪景·GPT Image",
    "HL-SHANG-LS-0028":"古蜀三星堆鸭子河畔·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0048":"晚商田猎郊野·夜间停歇（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0049":"晚商田猎郊野·雨雾天（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0050":"晚商田猎郊野·冬雪（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0051":"晚商田猎郊野·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0052":"晚商殷墟王陵区墓葬营建·夜景（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0053":"晚商殷墟王陵区墓葬准备·雨雾（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0054":"晚商殷墟王陵区墓葬营建·冬雪（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0055":"晚商殷墟王陵区墓葬准备·黄昏（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0056":"晚商求雨舞意象·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0057":"晚商求雨舞意象·雨雾天（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0058":"晚商求雨舞意象·雪后（旧题季节变体·现代想象）·GPT Image",
    "HL-SHANG-SC-0059":"晚商求雨舞意象·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0064":"晚商殷墟制陶作坊·夜景（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0065":"晚商殷墟制陶作坊·雨晨（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0066":"晚商殷墟制陶作坊·冬雪（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0067":"晚商殷墟制陶作坊·黄昏（现代考古想象）·GPT Image",
    "HL-SHANG-SC-0080":"晚商出征前聚会意象·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0081":"晚商出征前聚会意象·雨雾天（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0082":"晚商出行意象·雪天（旧题季节变体·现代想象）·GPT Image",
    "HL-SHANG-SC-0083":"晚商出征前聚会意象·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0084":"晚商物资往来·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0085":"晚商物资往来·雨晨（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0086":"晚商物资往来·冬雪（现代场景想象）·GPT Image",
    "HL-SHANG-SC-0087":"晚商物资往来·黄昏（现代场景想象）·GPT Image",
    "HT-N20261104-G008":"三星堆跨坑拼对青铜组合器·构件意象（非实物复刻）·GPT Image",
    "HT-N20261104-G009":"三星堆三号坑顶尊跪坐铜人·造型意象（非实物复刻）·GPT Image",
    "HT-N20261105-G008":"三星堆跨坑拼对多级青铜神坛·结构意象（非实物复刻）·GPT Image",
    "HT-N20261106-G005":"三星堆一号青铜神树·造型意象（金沙金饰另属他址）·GPT Image",
    "HT-N20261108-G005":"三星堆多级青铜神坛·分离构件意象（非实物复刻）·GPT Image",
    "HT-W20261029D-G083":"殷墟孝民屯铸铜陶范制作意象（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0004":"商代滹沱河下游平原·地貌意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0006":"商代太行山东麓丘陵·秋景意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0007":"商代漳水沿岸平原·河漫滩意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0008":"商代鲁北渤海湾盐滩·煮盐意象（非遗址复原）·GPT Image",
    "HL-SHANG-LS-0009":"殷墟洹水河岸意象·夜景（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0010":"殷墟洹水河岸意象·雨雾天（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0011":"殷墟洹水河岸意象·雪后（旧题季节变体·现代想象）·GPT Image",
    "HL-SHANG-LS-0012":"殷墟洹水河岸意象·黄昏（现代场景想象）·GPT Image",
    "HL-SHANG-LS-0021":"商代滹沱河下游平原·月夜意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0022":"商代滹沱河下游平原·雨雾意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0023":"商代滹沱河下游平原·冬雪意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0024":"商代滹沱河下游平原·黄昏意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0029":"商代太行山东麓丘陵·月夜意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0030":"商代太行山东麓丘陵·雨雾意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0031":"商代太行山东麓丘陵·冬雪意象（非实景记录）·GPT Image",
    "HL-SHANG-LS-0032":"商代太行山东麓丘陵·黄昏意象（非实景记录）·GPT Image"
  });

  function apply(record){
    if(record&&acceptedTitles[record.id]){
      if(!record._gpt2000FrozenTitle)record._gpt2000FrozenTitle=record.title;
      record.title=acceptedTitles[record.id];
    }
    if(record&&record.id==='JT-HF-XIANQIN-EMP-13026'){
      if(!record._gpt2000FrozenTitle)record._gpt2000FrozenTitle=record.title;
      record.title=(record.title||'').replaceAll('谥高宗','庙号高宗');
      record.brief=(record.brief||'').replaceAll('谥高宗','庙号高宗');
      record.sub=(record.sub||'').replaceAll('谥高宗','庙号高宗');
      record.correction_note='《史记·殷本纪》记武丁崩后尊为高宗；高宗是庙号，不是谥号。';
      record.correction_sources=[yinBenji];
    }
    const acceptedCorrection=record&&acceptedCorrections[record.id];
    if(acceptedCorrection){
      if(!record._gpt2000FrozenBrief)record._gpt2000FrozenBrief=record.brief||'';
      record.brief=acceptedCorrection.note;
      record.correction_note=acceptedCorrection.note;
      record.correction_sources=acceptedCorrection.sourceUrls;
      record.src=acceptedCorrection.sourceUrls.join('；');
    }
    const correction=record&&corrections[record.id];
    if(!correction)return record;
    if(!record._gpt2000FrozenTitle)record._gpt2000FrozenTitle=record.title;
    if(!record._gpt2000FrozenBrief)record._gpt2000FrozenBrief=record.brief||'';
    record.title=correction.title;
    record.brief=correction.note;
    record.correction_note=correction.note;
    record.correction_sources=correction.sourceUrls;
    record.metadata_hold=true;
    record.hold='史实待校正；GPT Image 暂缓生成';
    record.src=correction.sourceUrls.join('；');
    return record;
  }
  window.JINTAI_GPT_2000_CORRECTIONS=corrections;
  window.applyJintaiGpt2000Correction=apply;
  const previous=window.applyJintaiSourceCorrection;
  window.applyJintaiSourceCorrection=function(record){
    if(previous)previous(record);
    return apply(record);
  };
})();
