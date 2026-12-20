// Exact timestamps include UTC+8; endAt is the exclusive closing instant.
// A boundaryDate marks a maintenance day, never an invented exact cutoff.
const GAMES=[
  {
    "id": "wow",
    "name": "魔兽世界",
    "short": "魔兽",
    "en": "WORLD OF WARCRAFT",
    "color": "#dbb878",
    "region": "国服 · 正式服",
    "checked": "2026-10-18",
    "source": "https://wow.blizzard.cn/",
    "note": "10月18日复核国服12.1.5上线、冒险手册与中秋规则，补入上海无限派对及联名借记卡福利开放日；星光兑换仍至10月21日23:59:59并关联主体。实际读取WoWDB LIVE既有11个周常窗口，周四05:00截止与洛杉矶夏令时记录保留。暗月按每月首个周日持续一周，补入12月6–12日；万圣节仍为美服日期参考。下个更新的紊乱时间流未公布国服日期。"
  },
  {
    "id": "ff14",
    "name": "最终幻想14",
    "short": "FF14",
    "en": "FINAL FANTASY XIV",
    "color": "#82b9ef",
    "region": "国服",
    "checked": "2026-10-18",
    "source": "https://ff.web.sdo.com/web8/index.html#/newstab/newslist",
    "note": "已直接复核国服官方近期新闻、活动专题与黄金的试炼第85期配置；本期西格玛幻境3挑战至10月18日23:59:59，网页登记至22日13:00。新增守护天节往年道具赠券与第三站周边预售；FF15及成都转播抽选已结束。莫古第2阶段、8.05指南书领奖与8.1兑换的准确日期仍待公告，未推算下期试炼。"
  },
  {
    "id": "endfield",
    "name": "明日方舟：终末地",
    "short": "终末地",
    "en": "ARKNIGHTS: ENDFIELD",
    "color": "#d6dd79",
    "region": "国服",
    "checked": "2026-10-18",
    "source": "https://endfield.hypergryph.com/news",
    "note": "已读取10月15日丹青渡国服更新说明及万物更新、篆玉申领、版本创作征集公告，补齐签到、拍照、引入、演武、网页、重构寻访/申领、危机合约与商店等当前及未来窗口。丰碑刻影仍至10月19日04:00。下次版本维护日期未公布，不推算烟火生缘、明河寻访/签到与危机合约关闭日期；武器申领相对期数不换算日期。TapTap/知乎创作征集已实际核对，其他平台截止仍待核实。"
  },
  {
    "id": "arknights",
    "name": "明日方舟",
    "short": "方舟",
    "en": "ARKNIGHTS",
    "color": "#edaa76",
    "region": "国服",
    "checked": "2026-10-18",
    "source": "https://ak.hypergryph.com/",
    "note": "2026-10-18读取国服官网与TapTap官方栏，复核昨日海、矢量突破及寻访，新增国家图书馆联动与已公告后续时装/剿灭/直播；新一期寻访仅列已公布更新节点，不猜完整排期。"
  },
  {
    "id": "fgo",
    "name": "Fate/Grand Order",
    "short": "FGO",
    "en": "FATE / GRAND ORDER",
    "color": "#b9a7eb",
    "region": "国服 · 简中",
    "checked": "2026-10-18",
    "source": "https://game.bilibili.com/fgo/news.html",
    "note": "10月18日实际读取国服官网公开新闻列表及最新正文，补齐Assassin开幕限时福利、万圣节预热和奏章IV限时任务；任务、领奖与道具期限分开关联。万圣节主体仅确认10月22日开幕，不推算结束；3300万纪念十次登录继续保留10月11日官博转载核对，未将本次概要复核冒充登录正文复核。"
  },
  {
    "id": "genshin",
    "name": "原神",
    "short": "原神",
    "en": "GENSHIN IMPACT",
    "color": "#78d5c1",
    "region": "国服 · 天空岛 / 世界树",
    "checked": "2026-10-18",
    "source": "https://ys.mihoyo.com/main/news",
    "note": "10月18日实际读取国服官方第二期活动速递及祈愿预告图，新增无忧无虑大雪仗（10月21日10:00—11月2日03:59）、祝圣移涌（10月26日04:00—11月2日03:59）、独立面具赠礼和两项官方社区活动。周年拾光册10月18日23:59截止，周年签到10月19日03:59截止；判测预测与论坛抽奖截止不同。复核砺行修远、挑战节点、千星奇域装扮/商城/创作与网页活动；纪行、纪游和例行赛季仍排除。"
  },
  {
    "id": "hsr",
    "name": "崩坏：星穹铁道",
    "short": "崩铁",
    "en": "HONKAI: STAR RAIL",
    "color": "#375b72",
    "region": "国服",
    "checked": "2026-10-10",
    "source": "https://sr.mihoyo.com/news",
    "note": "核对 TapTap 崩坏：星穹铁道官方账号的4.6版本说明、速览排期图和活动公告，收录限时玩法、签到、双倍掉落与网页活动。跃迁、挑战轮换和无名勋礼不列为活动。版本更新后开启的条目不推算精确开服时刻；常驻星际碰碰不设截止。领奖与兑换随主体活动说明。"
  }
];
const GAME_EVENTS=EVENTS.map(e=>({...e,game:'wow',type:e.type||(e.milestone?'版本节点':'活动'),verification:e.verification||(e.confirmed?'国服公告核对':'国服排期待核实')}));
for(const e of GAME_EVENTS)if(['autumn','autumn-wishes'].includes(e.id)){e.rewards=e.id==='autumn'?'星光、优惠券、许愿金币':'随机宠物、礼包等奖励';e.condition='拥有符合活动规则的有效游戏时间';}
const SOURCES={ff14:'https://actff1.web.sdo.com/project/20260928ff14fallguys/4kkmxknj3rno/index.html',endfield:'https://endfield.hypergryph.com/news/2653',arknights:'https://prts.wiki/w/昨日海/活动公告',fgo:'https://fgo.wiki/w/幕末武斗神话_唠唠叨叨新选组_THE_END_REVENGE_OF_MAKOTO',genshin:'https://www.taptap.cn/app/168332/topic?type=official',hsr:'https://www.taptap.cn/moment/853326330178046059'};
function addEvent(game,id,name,short,type,startAt,endAt,desc,detail,rewards,condition,extra={}){
 const e={game,id,name,short,type,startAt,endAt,start:startAt.slice(0,10),end:endAt?endAt.slice(0,10):null,desc,detail,rewards,condition,confirmed:true,checked:'2026-10-09',source:SOURCES[game],verification:game==='fgo'?'国服 Wiki 核对':game==='arknights'?'官方公告转载核对':'国服官方公告',...extra};
 GAME_EVENTS.push(e);
}
addEvent("ff14","ff14-fallguys","Fall Guys 糖豆人联动","糖豆人联动","联动","2026-10-07T16:00:00+08:00","2026-10-27T23:00:00+08:00","在金碟巨豆中心参加障碍赛，积累金碟声誉兑换联动道具。","完成“前往游乐场”和“抓紧胜利的王冠！”后参加。以前完成过联动任务的角色无需重做；声誉获取与兑换均限活动期间。","糖豆人服装、糖豆犀牛坐骑、表情、宠物与家具","任意职业15级，完成对应主线与“前往游乐场”",{"start":"2026-10-07","end":"2026-10-27","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/project/20260928ff14fallguys/4kkmxknj3rno/index.html","verification":"国服官方专题","dateLabel":"10月7日 16:00 — 10月27日 22:59"});
addEvent("ff14","ff14-ff15","FF15 联动 · 献给英雄的夜曲","FF15联动","联动","2026-09-24T16:00:00+08:00","2026-10-13T23:00:00+08:00","与诺克提斯并肩作战，完成联动任务并兑换四人坐骑等奖励。","从乌尔达哈现世回廊（X:8.5，Y:9.7）的琪琵·嘉奇亚处接取“黑衣青年”。往届未完成的任务可继续推进；开启“季节活动再现”后，须在活动结束前重新完成任务，才能恢复相关商店兑换资格。","四人坐骑雷迦利亚G型、路西斯王子套装、诺克提斯发型与管弦乐琴乐谱","战斗职业50级（设限特职除外），完成主线“超越幻想，究极神兵”",{"start":"2026-09-24","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/project/20260915ffxv/index.html","verification":"国服官方专题与公告核对","dateLabel":"9月24日 16:00 — 10月13日 22:59","official":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393210","timing":"结束当天10月13日14:00—18:00预计维护，官方联动截止仍为22:59；建议提前完成任务及兑换。"});
addEvent("ff14","ff14-moogle","莫古莫古★大收集 · 天文的行路 第1阶段","莫古莫古大收集","收集","2026-09-09T16:00:00+08:00","2026-10-19T23:00:00+08:00","攻略指定副本、出海垂钓或机遇临门，完成指南书任务，收集稀少神典石：天文1章。","每周任务和每周小莫古挑战于周二16:00切换。兑换呜噜怪角笛需100个稀少神典石与10张票据；小莫古挑战每周给1张，活动期间一次的莫古莫古挑战给5张。票据可留到第2阶段使用，第二阶段日期待公告。","呜噜怪角笛及交换票据、坐骑、饰品等兑换道具","与旅行莫古力对话获取指南书，满足所参加玩法的解锁条件",{"start":"2026-09-09","end":"2026-10-19","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/project/20260826mogmog/0by196dc8ija/index.html","verification":"国服官方专题","dateLabel":"9月9日 16:00 — 10月19日 22:59","timing":"此日期为第1阶段活动期。专题另列：8.05版本后无法从指南书领奖，8.1版本更新前可向旅行莫古力兑换；这两个版本的准确截止时间尚未公布，不能按10月19日一并结束。"});
addEvent("ff14","ff14-monthcard-gifts","月卡礼赠 · 随身神典石肖像教材","月卡礼赠","网页领奖","2026-07-25T18:00:00+08:00","2026-11-21T00:00:00+08:00","达到月卡天数要求后，在活动页面领取肖像教材。","按活动期间账号已消耗月卡天数与剩余月卡天数之和计算资格；各档天数要求与领奖操作见官方页面。请在领奖截止前领取。","肖像教材：随身神典石1与随身神典石2","账号累计月卡天数达到对应领奖要求",{"start":"2026-07-25","end":"2026-11-21","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/20260704_CardBill/gift/index.html#/index","verification":"国服官方公告","dateLabel":"7月25日 18:00 — 11月20日 23:59","official":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/391232"});
addEvent("ff14","ff14-monthcard-offer","月卡启航计划","月卡启航计划","月卡优惠","2026-07-25T18:00:00+08:00","2027-02-01T14:00:00+08:00","活动页面首次购买30天月卡仅需4500点券；符合条件的月卡账号可享续购折扣。","首次特惠与持有月卡时长的账号折扣资格不同，购买前查看活动页面规则。此条目记录优惠期限。","首次30天月卡特惠及符合条件的月卡折扣","通过官方活动页面购买，满足账号对应优惠条件",{"start":"2026-07-25","end":"2027-02-01","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/20260704_CardBill/index.html#/index","verification":"国服官方公告","dateLabel":"7月25日 18:00 — 2027年2月1日 14:00","deadlineLabel":"2/1 14:00","official":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/391233"});
addEvent("ff14","ff14-halloween","守护天节 · 奇妙的捉迷藏","守护天节","季节活动","2026-10-15T16:00:00+08:00","2026-11-02T23:00:00+08:00","前往米·凯特露天剧场参加守护天节任务，获取节日防具和家具。","从格里达尼亚旧街的南瓜头女人处接取“守护天节与奇妙的人偶们”。活动任务只能在活动期间接取和推进，结束后无法完成；部分往届道具可在季节商店购买。","守护天节主题防具与家具","任意职业15级",{"start":"2026-10-15","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/project/20261005All_Saints_Wake/hjwff6jkcti4/index.html","verification":"国服官方专题与公告核对","dateLabel":"10月15日 16:00 — 11月2日 22:59","official":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393960"});
addEvent("ff14","ff14-yokai","妖怪手表联动 · 艾欧泽亚大集合啦喵","妖怪手表联动","联动","2026-08-04T16:00:00+08:00","2026-10-05T23:00:00+08:00","收集妖怪徽章，兑换联动宠物、武器、坐骑和家具。","本期已于10月5日22:59结束，不能再按进行中活动安排。复刻新增三种家具；联动详细玩法见国服专题。","地缚猫与维斯帕等宠物、武器、坐骑、肖像教材和家具","具体任务与收集前置见国服专题",{"start":"2026-08-04","end":"2026-10-05","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/project/20260715youkai-watch/vaz1gqm16a3h/index.html","verification":"国服官方公告","dateLabel":"8月4日 16:00 — 10月5日 22:59","official":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/391316"});
addEvent("ff14","ff14-monthcard-lottery","大鲶鱼保佑 · 第三站粉丝节资格期","粉丝节抽奖资格","月卡活动","2026-07-25T18:00:00+08:00","2026-10-31T00:00:00+08:00","活动期间购买过月卡的账号可参与第三站粉丝节特别版抽奖。","每个账号仅计一次。10月30日24点为月卡购买资格截止，抽奖在第三站粉丝节转播时进行；不能将资格截止视作抽奖时间。","官方奖品表中的实物周边，抽选获得","活动开始后至10月30日24点前购买过月卡",{"start":"2026-07-25","end":"2026-10-31","confirmed":true,"checked":"2026-10-11","source":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/391233","verification":"国服官方公告","dateLabel":"7月25日 18:00 — 10月30日 24:00 · 资格截止"});
addEvent("ff14","ff14-pailifang","FF14 × 拍立方 · 糖糖之魂","拍立方联动","线下联动","2026-08-18T00:00:00+08:00","2027-01-01T00:00:00+08:00","在拍立方设备使用三款糖糖之魂主题相框合拍。","通过拍立方小程序查找附近设备，在设备首页的“动漫”分类选择“最终幻想14”相框。活动发生在线下拍照设备。","三款联动主题相框拍照体验","到支持本次联动的拍立方设备参与",{"start":"2026-08-18","end":"2027-01-01","confirmed":true,"checked":"2026-10-11","source":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/392085","verification":"国服官方公告","dateLabel":"8月18日 — 12月31日 · 公告仅列日期","datePrecision":"day","lastDay":"2026-12-31","timing":"官方仅给出起止日期，日历按整日覆盖；具体开启与结束时刻未公布。"});
addEvent("ff14","ff14-maintenance","7.57 全区全服更新维护","7.57维护","服务器维护","2026-10-13T14:00:00+08:00","2026-10-13T18:00:00+08:00","预计停机维护四小时，更新至7.57版本。","相关活动页面、后勤补给站和道具商城13:00暂停服务，维护结束后陆续恢复。开服时间可能提前或延后。当天也是FF15联动截止日。","客户端更新至7.57版本","国服全区全服",{"start":"2026-10-13","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393993","verification":"国服官方公告","dateLabel":"10月13日 14:00 — 18:00 · 预计","deadlineLabel":"10/13 18:00 · 预计"});
const gold84={source:'https://actff1.web.sdo.com/20241130_GoldTrial/#/index',verification:'国服官方第84期配置与规则核对'};
addEvent("ff14","ff14-gold84-duty","黄金的试炼 第84期 · 黑涡传说破舰岛","黄金试炼挑战","网页活动挑战","2026-10-09T13:00:00+08:00","2026-10-12T00:00:00+08:00","以等级同步方式通关黑涡传说破舰岛，获得本期试炼登记资格。","须在10月11日23:59:59前以等级同步方式完成黑涡传说破舰岛。完成后通常5—30分钟同步到活动页面；还必须在10月15日13:00前用对应角色进行网页登记，副本通关不会自动完成领奖。每账号每期登记一次；额外奖励于10月15日13:00起抽取，抽中实物者须在7天内查看并填写收货信息。","登记后可领取金碟币铜卡×2，并参与额外奖励抽取","正式账号，解锁60级副本黑涡传说破舰岛，以等级同步方式完成",{"start":"2026-10-09","end":"2026-10-12","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/20241130_GoldTrial/#/index","verification":"国服官方第84期配置与规则核对","dateLabel":"10月9日 13:00 — 10月11日 23:59"});
addEvent("ff14","ff14-gold84-register","黄金的试炼 第84期 · 网页登记","黄金试炼登记","网页领奖","2026-10-09T13:00:00+08:00","2026-10-15T13:00:00+08:00","使用已完成指定副本的角色，在专题页面查询并登记试炼成功。","每个账号每期仅可登记一次。10月11日挑战期结束后仍可登记至15日13:00；超出登记期视为放弃本期试炼。虚拟奖励发至道具仓库。","金碟币铜卡×2及额外奖励抽取资格","在本期挑战期内完成黑涡传说破舰岛，并用对应角色登记",{"start":"2026-10-09","end":"2026-10-15","confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/20241130_GoldTrial/#/index","verification":"国服官方第84期配置与规则核对","dateLabel":"10月9日 13:00 — 10月15日 13:00","deadlineLabel":"10/15 13:00","parentEvent":"ff14-gold84-duty"});
addEvent("ff14","ff14-gold84-draw","黄金的试炼 第84期 · 幸运奖励抽取","黄金试炼开奖","开奖节点","2026-10-15T13:00:00+08:00",null,"系统从当期成功登记的账号中抽取额外奖励。","抽取持续数分钟，官方建议开奖30分钟后查看记录。虚拟奖励自动进入奖励仓库；获得实物奖励者须在7天内查看并填写收货信息。","黄金坐骑、黄金大河狸、实物与其他幸运奖品，按抽取结果获得","在第84期登记截止前成功登记",{"start":"2026-10-15","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://actff1.web.sdo.com/20241130_GoldTrial/#/index","verification":"国服官方第84期配置与规则核对","milestone":true,"dateLabel":"10月15日 13:00 起抽取"});
addEvent("endfield","end-runners","跑者运动会","跑者运动会","趣味活动","2026-10-01T12:00:00+08:00",null,"完成赛道、收集气球并达成跑者节点，领取奖励。","以三星成绩完成赛道，收集指定气球。截止于版本维护前，具体关服时刻待公告。","1200嵌晶玉、冠军跑者头像框与活动特饮","具体解锁前置见游戏内活动页面",{"start":"2026-10-01","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"10月1日 12:00 — 下一版本维护前","official":"https://endfield.hypergryph.com/news/2653"});
addEvent("endfield","end-signin","陵水渡秋 · 七日签到","七日签到","签到","2026-10-01T12:00:00+08:00",null,"活动期间累计签到七日，领取奖励。","累计七日签到后领取对应奖励，截止于下一版本维护前。","1500嵌晶玉、跑动行进头像与活动特饮","活动期间累计完成七日签到",{"start":"2026-10-01","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"10月1日 12:00 — 下一版本维护前","official":"https://endfield.hypergryph.com/news/2653"});
addEvent("endfield","end-sanity","理智补给","理智补给","日常福利","2026-10-08T04:00:00+08:00","2026-10-15T04:00:00+08:00","每天完成指定任务，领取理智补给。","在本期活动时间内完成指定任务，并及时领取。","理智消耗许可、应急理智加强剂","完成游戏内指定任务",{"start":"2026-10-08","end":"2026-10-15","confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","dateLabel":"10月8日 04:00 — 10月15日 04:00","official":"https://endfield.hypergryph.com/news/2653"});
addEvent("endfield","end-monument","丰碑留名 · 刻影","刻影挑战","挑战","2026-10-05T12:00:00+08:00","2026-10-19T04:00:00+08:00","完成影拓丰碑“幽影刻形”对应挑战，领取限时奖励。","新系列包含四个关卡；关卡首通与限时活动领奖为不同事项。","1200嵌晶玉、高阶培养自选箱Ⅰ等","解锁对应玩法并完成挑战",{"start":"2026-10-05","end":"2026-10-19","confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","dateLabel":"10月5日 12:00 — 10月19日 04:00","official":"https://endfield.hypergryph.com/news/2653"});
addEvent("endfield","end-patch","丹青渡 · 新版本开启","丹青渡更新","版本节点","2026-10-15",null,"新版本与云·终末地上线，加入工业、战斗和养成体验调整。","前瞻导览页可领取节目奖励。当期活动精确起止时间需继续核对公告；这里只标上线日期。","前瞻导览：1000嵌晶玉及养成物资","导览领奖与版本内容资格见官方页面",{"start":"2026-10-15","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/3805","verification":"国服官方公告","milestone":true,"dateLabel":"10月15日维护后开放","startPrecision":"day","startAt":null});
const sea={official:'https://ak.hypergryph.com/news/5101.html'};
addEvent("arknights","ark-sea","昨日海 · 活动关卡","昨日海关卡","SideStory","2026-10-09T12:00:00+08:00","2026-10-23T04:00:00+08:00","开放雷亚-伊比利亚关卡，完成打捞方案并收集代币。","公告整体活动页延续至10月30日，但关卡10月23日03:59关闭。","活动干员旅骨、家具、模组材料与代币","通关主线1-10",{"start":"2026-10-09","end":"2026-10-23","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/5101.html","verification":"国服官方公告","official":"https://ak.hypergryph.com/news/5101.html","dateLabel":"10月9日 12:00 — 10月23日 03:59"});
addEvent("arknights","ark-sea-ex","昨日海 · 后半关卡开启","昨日海后半","解锁节点","2026-10-16T16:00:00+08:00",null,"“我们的伊比利亚”关卡解锁。","关卡同样于10月23日03:59关闭；节点只标解锁日，不表示只开放一天。","关卡与活动任务奖励","完成对应活动前置",{"start":"2026-10-16","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/5101.html","verification":"国服官方公告","official":"https://ak.hypergryph.com/news/5101.html","milestone":true,"dateLabel":"10月16日 16:00 开放"});
addEvent("arknights","ark-sea-shop","昨日海 · 劳工配给所兑换","昨日海兑换","兑换","2026-10-09T12:00:00+08:00","2026-10-30T04:00:00+08:00","消耗“未来瞻望镜”兑换物品，商店比关卡晚一周关闭。","先在关卡关闭前取得足够代币，再完成商店兑换。","旅骨信物、流星时装、寻访凭证与材料","持有活动代币",{"start":"2026-10-09","end":"2026-10-30","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/5101.html","verification":"国服官方公告","official":"https://ak.hypergryph.com/news/5101.html","dateLabel":"10月9日 12:00 — 10月30日 03:59","parentEvent":"ark-sea"});
addEvent("arknights","ark-sea-banner","海渊巡游 · 限时寻访","海渊巡游","寻访","2026-10-09T12:00:00+08:00","2026-10-23T04:00:00+08:00","克莱门莎、德·托莱多与火哨概率提升。","本池为标准寻访。对应专用寻访凭证也在10月23日03:59过期。","概率提升：克莱门莎 / 德·托莱多 / 火哨","使用对应寻访道具；保底规则见公告",{"start":"2026-10-09","end":"2026-10-23","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/5101.html","verification":"国服官方公告","official":"https://ak.hypergryph.com/news/5101.html","dateLabel":"10月9日 12:00 — 10月23日 03:59"});
const vector={source:'https://wiki.biligame.com/arknights/【活动预告】矢量突破3「拟生态」限时活动即将开启',official:'https://ak.hypergryph.com/news/1455'};
addEvent("arknights","ark-vector","矢量突破#3 · 拟生态","拟生态关卡","矢量突破","2026-09-29T16:00:00+08:00","2026-10-20T04:00:00+08:00","参与关卡获取“小心地滑”，提高突破里程碑等级。","关卡20日凌晨关闭，里程碑领奖另有截止时间。","空构时装、家具与材料（通过里程碑领取）","通关主线2-10",{"start":"2026-09-29","end":"2026-10-20","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/1455","verification":"国服官方公告","official":"https://ak.hypergryph.com/news/1455","dateLabel":"9月29日 16:00 — 10月20日 03:59"});
addEvent("arknights","ark-vector-reward","拟生态 · 突破里程碑领奖","拟生态领奖","领奖","2026-09-29T16:00:00+08:00","2026-10-23T04:00:00+08:00","领取已达成的里程碑奖励，比关卡晚三天关闭。","10月23日为领奖截止，不代表关卡仍开放。","空构“慵怠哼唱”时装、家具与材料","在关卡开放期达成对应里程碑",{"start":"2026-09-29","end":"2026-10-23","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/1455","verification":"国服官方公告","official":"https://ak.hypergryph.com/news/1455","dateLabel":"9月29日 16:00 — 10月23日 03:59","parentEvent":"ark-vector"});
const fgoOfficial={official:'https://game.bilibili.com/fgo/news.html'};
addEvent("fgo","fgo-gudaguda","幕末武斗神话 · 唠唠叨叨新选组 THE END","新选组活动","剧情活动","2026-09-24T19:00:00+08:00","2026-10-15T14:00:00+08:00","推进活动剧情、完成任务并刷取商店材料。","完成活动第十二话后原田左之助正式加入；关卡与特别次数登录奖励10月15日13:59关闭，商店兑换10月22日13:59关闭。活动登录最多21次，每日04:00刷新；高难挑战还需完成所有活动限定任务并通关终局特异点。","四星活动从者原田左之助、魔术礼装浅葱的队服、活动礼装、从者币、灵衣和材料","通关特异点F 冬木",{"start":"2026-09-24","end":"2026-10-15","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18397","verification":"国服官方公告（公开新闻接口核对）","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18397","dateLabel":"9月24日 19:00 — 10月15日 13:59","timing":"关卡与登录奖励至10月15日13:59；商店至10月22日13:59，兑换结束后活动货币删除。河上彦斋召唤同样延续至10月22日13:59，近藤勇与召唤2至10月15日13:59，召唤4至10月12日13:59。"});
addEvent("fgo","fgo-gudaguda-shop","新选组 THE END · 商店兑换","新选组兑换","兑换","2026-09-24T19:00:00+08:00","2026-10-22T14:00:00+08:00","关卡结束后仍有一周兑换期，先刷材料再清代币。","商店包含原田左之助从者币、河上彦斋简易灵衣开放权、活动礼装与养成素材。","活动礼装、原田左之助从者币、简易灵衣与材料","持有活动兑换材料",{"start":"2026-09-24","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18397","verification":"国服官方公告（公开新闻接口核对）","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18397","dateLabel":"9月24日 19:00 — 10月22日 13:59","parentEvent":"fgo-gudaguda"});
addEvent("fgo","fgo-assassin","冠位戴冠战：Assassin · 开幕前夕","Assassin应援","养成应援","2026-10-04T19:00:00+08:00","2026-10-22T14:00:00+08:00","Assassin养成加成及任务，按需安排种火与素材。","Assassin强化经验两倍，大成功与极大成功率三倍，指定种火与修炼场每日开放且AP减半。每日任务追加兑换券的任务期为10月5日00:00—10月18日23:59，奖励领取至10月25日23:59，兑换券使用至11月1日23:59；到期删除。","Assassin育成兑换券与养成加成","各子项目解锁条件以游戏内为准",{"start":"2026-10-04","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18411","verification":"国服官方公告（公开新闻接口核对）","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18411","dateLabel":"10月4日 19:00 — 10月22日 13:59","timing":"活动总期至10月22日13:59；每日任务必须在各自当日完成，追加报酬最晚10月25日23:59领取。暗匿者养成兑换券交换至11月1日23:59，超时删除。"});

addEvent("fgo","fgo-3300-downloads","3300万下载突破纪念活动","3300万下载纪念","纪念活动","2026-10-08","2026-10-22T14:00:00+08:00","领取特别次数登录奖励，并利用限时养成与AP消耗优惠。","特别次数登录奖励需在10月9日04:00—10月23日03:59期间累计登录10次（每天最多计一次），可获30圣晶石、传承结晶、稀有魔力棱镜等。活动总期与登录期不同；种火、幕间、强化关卡及其他养成优惠具体窗口以国服说明为准。","圣晶石30、传承结晶、稀有魔力棱镜、果实、种火与QP等","登录奖励及各类关卡的具体资格，以国服活动页面与玩法解锁条件为准",{"start":"2026-10-08","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://fgo.wiki/w/3300万下载突破纪念活动","verification":"国服 Wiki 与官方微博公告转载核对","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18433","dateLabel":"10月8日维护后 — 10月22日 13:59","timing":"纪念活动总窗口10月8日维护后—10月22日13:59；累计10次登录奖励单独至10月23日03:59。永久新增职阶星图任务、风暴罐月度交换不会随本期活动结束消失。官网纪念正文接口暂返回空内容，登录细节由认证国服官博公告转载核对。","crossSource":"https://www.sina.cn/news/detail/5351068138996166.html","startPrecision":"maintenance","startAt":null});
addEvent("fgo","fgo-3300-summon","3300万下载纪念 · 梅塔特隆·贞德推荐召唤","3300万下载召唤","推荐召唤","2026-10-08T19:00:00+08:00","2026-10-22T14:00:00+08:00","3300万下载纪念的限时推荐召唤。","五星梅塔特隆·贞德与四星阿育王概率提升；奔赴战场、花落之时、狩猎三张常驻概念礼装先行登场，其出现概率不提升。保底与从者币规则以召唤详情为准。","概率提升：梅塔特隆·贞德、阿育王","使用圣晶石或呼符，具体召唤规则见游戏内",{"start":"2026-10-08","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18434","verification":"国服官方公告（公开新闻接口核对）","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18434","dateLabel":"10月8日 19:00 — 10月22日 13:59"});

// A version-opening date covers the calendar day; it is not an announced midnight start.
const genshinVersionStart={startAt:null,startPrecision:'version',timing:'9月23日按版本更新日覆盖月历；实际随7.1维护完成开放，公告未列固定开服时刻。',verification:'国服官方入驻账号公告'};
const genshinOfficial={official:'https://ys.mihoyo.com/main/news',verification:'国服官方入驻账号公告'};
addEvent("genshin","gs-moon","银翎溯月，玄鸟结璘 · 逐月节","逐月节","主题活动","2026-09-24T10:00:00+08:00","2026-10-12T04:00:00+08:00","参与逐月节任务与三种玩法，积累庆典氛围。","驱邪追巡传、纸映幡旗祓祟演义、符箓灵弹巧阵已全部开放；完成佳节要务和妙遇逸事获取奖励。","四星单手剑银釭及精炼材料、原石、智识之冕","冒险等阶≥20级，完成序章第三幕“巨龙与自由之歌”",{"start":"2026-09-24","end":"2026-10-12","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851171335571768168","verification":"国服官方入驻账号公告 · 已读取官方图片排期","official":"https://ys.mihoyo.com/main/news","dateLabel":"9月24日 10:00 — 10月12日 03:59"});
const genshinWish={...genshinOfficial,...genshinVersionStart,source:'https://www.taptap.cn/moment/851175040782174930',dateLabel:'9月23日 7.1版本更新后 — 10月13日 17:59'};
addEvent("genshin","gs-wish-characters","7.1上半 · 煦风欢舞时 / 涌浪叙歌","上半角色祈愿","祈愿","2026-09-23","2026-10-13T18:00:00+08:00","薇斯纳与沃雅妮莎的角色活动祈愿概率提升。","上半五星概率提升薇斯纳、沃雅妮莎；四星为迪奥娜、珐露珊、重云。两项角色祈愿共享保底计数，具体概率与规则见游戏内。","概率提升：薇斯纳 / 沃雅妮莎","解锁祈愿功能，使用纠缠之缘或原石",{"start":"2026-09-23","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851175040782174930","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"9月23日按版本更新日覆盖月历；实际随7.1维护完成开放，公告未列固定开服时刻。","dateLabel":"9月23日 7.1版本更新后 — 10月13日 17:59","startAt":null});
addEvent("genshin","gs-wish-weapons","7.1上半 · 神铸赋形","上半武器祈愿","武器祈愿","2026-09-23","2026-10-13T18:00:00+08:00","蝶变与漩流颂歌的武器活动祈愿概率提升。","上半五星单手剑蝶变、法器漩流颂歌概率提升；四星为新枝、凝雪沉心、柔风游弦、西风大剑、匣里灭辰。定轨与保底以游戏内说明为准。","概率提升：单手剑蝶变 / 法器漩流颂歌","解锁祈愿功能，使用纠缠之缘或原石",{"start":"2026-09-23","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851175040782174930","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"9月23日按版本更新日覆盖月历；实际随7.1维护完成开放，公告未列固定开服时刻。","dateLabel":"9月23日 7.1版本更新后 — 10月13日 17:59","startAt":null});
addEvent("genshin","gs-anniversary-login","耀星烁熠 · 累计登录","周年累计登录","签到","2026-10-01T04:00:00+08:00","2026-10-19T04:00:00+08:00","在周年累计登录活动中领取各档奖励。","活动内累计登录7天领取各档奖励；当天对应纠缠之缘数量为1、0、2、0、2、0、5。第2天为摩拉80000，第4天为启圣之尘1，第6天为大英雄的经验8。邮件答谢另有收取窗口。","累计登录7天：纠缠之缘10、摩拉80000、大英雄的经验8、启圣之尘1","冒险等阶≥5级",{"start":"2026-10-01","end":"2026-10-19","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850784339179343138","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"10月1日 04:00 — 10月19日 03:59"});
addEvent("genshin","gs-anniversary-mail","佳礼来信 · 感恩答谢","周年邮件答谢","周年赠礼","2026-09-28T00:00:00+08:00",null,"登录收取六周年答谢邮件。","9月28日至10月1日依次开放四封答谢邮件，每封含原石400；其他附件依次为“呀吼号”列车长、脆弱树脂2、祝圣之霜、迷你列车难题。可收取至7.1版本结束，精确时刻待公告；收取后邮件有效期30天。","原石1600、脆弱树脂2、祝圣之霜1、“呀吼号”列车长1、迷你列车难题1","冒险等阶≥2级",{"start":"2026-09-28","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850784339179343138","verification":"国服官方入驻账号公告 · 已读取官方奖励表","official":"https://ys.mihoyo.com/main/news","dateLabel":"9月28日 00:00 — 7.1版本结束 · 截止待公告"});
addEvent("genshin","gs-anniversary-web","周年拾光册 · 六周年网页活动","周年拾光册","网页活动","2026-09-28","2026-10-19T00:00:00+08:00","与派蒙回顾旅程，测一测自己的冒险风格。","通过官方公告进入周年拾光册，完成回顾与星旅鉴语任务；开始仅公布日期，不代表0点开放。","原石180、大英雄的经验、祝圣油膏","登录活动页面，具体资格以网页说明为准",{"start":"2026-09-28","end":"2026-10-19","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/853583446612642962","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"day","dateLabel":"9月28日 — 10月18日 23:59","startAt":null});
addEvent("genshin","gs-theatre-invite","桌上剧团 · 冒险的前夜会","限定五星自选","角色邀请","2026-09-23","2026-11-03T15:00:00+08:00","推进魔神任务后，自选邀请一名限定五星角色。","达达利亚、妮露、白术、千织、克洛琳德、瓦雷莎六选一；活动期间只能邀请一次。","自选限定五星角色与其等级突破材料","冒险等阶≥18级，完成第七章第四幕“往冥府的安魂歌”",{"start":"2026-09-23","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850789386164372042","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"9月23日按版本更新日覆盖月历；实际随7.1维护完成开放，公告未列固定开服时刻。","dateLabel":"9月23日 7.1版本更新后 — 11月3日 14:59","startAt":null});
addEvent("genshin","gs-standard-invite","巡历雪境，凝铸锋锐","常驻五星自选","角色邀请","2026-09-23","2026-11-03T15:00:00+08:00","自选邀请一名常驻祈愿五星角色。","通过活动界面邀请角色，活动期间只能邀请一次；新注册账号的后续安排以公告为准。","自选常驻五星角色与其等级突破材料","解锁祈愿功能",{"start":"2026-09-23","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850788740455467399","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"9月23日按版本更新日覆盖月历；实际随7.1维护完成开放，公告未列固定开服时刻。","dateLabel":"9月23日 7.1版本更新后 — 11月3日 14:59","startAt":null});
addEvent("genshin","gs-archon-bonus","往冥府的安魂歌 · 魔神任务限时奖励","魔神任务限时奖励","剧情奖励","2026-09-23","2026-11-03T15:00:00+08:00","在时限内完成第七章第三、第四幕，获取额外奖励。","魔神任务永久开放，本条截止额外奖励窗口。完成第四幕后可接取限时系列尾声任务，尾声任务同样于11月3日14:59关闭，请提前体验。","原石620、角色突破与培养素材、至冬区域特产","冒险等阶≥18级，完成第七章第二幕“死魂灵的夜曲”",{"start":"2026-09-23","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850787632630729565","verification":"国服官方入驻账号公告 · 已读取官方图片排期","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"9月23日按版本更新日覆盖月历；实际随7.1维护完成开放，公告未列固定开服时刻。","dateLabel":"9月23日 7.1版本更新后 — 11月3日 14:59","startAt":null});
const genshinOnslaught={...genshinOfficial,source:'https://www.taptap.cn/moment/853584114496833713'};
addEvent("genshin","gs-onslaught","幽境危战 · 本期挑战","幽境危战","战斗挑战","2026-09-30T10:00:00+08:00","2026-11-03T04:00:00+08:00","选择难度，连续完成三场限时战斗。","本期敌人为历经百战的矮灵雕刻师、秘源机兵统御械、游雪的护刃。挑战可至多四人联机；无畏与绝境奖励须单人通关，较高难度通关可一并领取较低难度奖励。","原石、启圣之尘等挑战奖励","冒险等阶≥20级，完成序章第三幕“巨龙与自由之歌”",{"start":"2026-09-30","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/853584114496833713","verification":"国服官方入驻账号公告 · 已读取官方图片排期","official":"https://ys.mihoyo.com/main/news","dateLabel":"9月30日 10:00 — 11月3日 03:59","timing":"紊乱爆发期10月10日03:59结束，此后无法消耗树脂获取该阶段秘境奖励。"});
addEvent("genshin","gs-onslaught-burst","幽境危战 · 紊乱爆发期","紊乱爆发期","限时阶段","2026-09-30T10:00:00+08:00","2026-10-10T04:00:00+08:00","在困难及以上难度完成战斗后，消耗树脂获取秘境奖励。","这是幽境危战的限时玩法阶段；结束后仍可进行普通挑战，但无法继续积累本阶段危战勋望。","自选祝圣秘境奖励、额外圣遗物与启圣之尘","冒险等阶≥45级，完成幽境危战相应挑战",{"start":"2026-09-30","end":"2026-10-10","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/853584114496833713","verification":"国服官方入驻账号公告 · 已读取官方图片排期","official":"https://ys.mihoyo.com/main/news","dateLabel":"9月30日 10:00 — 10月10日 03:59"});
addEvent("genshin","gs-battlepass","溯月纪行","溯月纪行","纪行","2026-09-23","2026-11-02T04:00:00+08:00","完成纪行任务，提升等级并领取对应奖励。","大地纪行默认解锁；付费档可获得纠缠之缘与指定四星武器。珍珠之歌另含溯月名片、游鱼与水中歌图纸和启圣之尘。购买在11月2日02:59关闭，关闭后仍可完成任务及领取奖励至03:59。","纪行奖励；付费档含纠缠之缘与指定四星武器","冒险等阶≥20级",{"start":"2026-09-23","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850786644997964006","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"珍珠纪行、珍珠之歌及纪行成歌购买于11月2日02:59关闭，任务及奖励领取至11月2日03:59；不要把购买截止当成全部关闭。","dateLabel":"9月23日 7.1版本更新后 — 11月2日 03:59","startAt":null});
addEvent("genshin","gs-training","砺行修远 · 勤修馈赠","砺行修远","长期活动","2026-08-10T04:00:00+08:00","2026-11-02T04:00:00+08:00","完成每日与每周砺行目标，积累进度。","当日领取4次委托奖励且消耗120树脂完成每日目标；当周完成5次每日目标计1次周进度，累计8次周进度可兑换命星。不能选择未获得的角色或过去已兑换过的角色；未兑换机会不跨期。达到8次周目标后次周开启砺行复礼，额外赠礼每周重置。","可选角色命星、阶段奖励与砺行复礼","冒险等阶≥14级，完成“西风骑士团”解锁祈愿，完成“欢迎来到冒险家协会”解锁冒险之证",{"start":"2026-08-10","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/834936462678953391","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"8月10日 04:00 — 11月2日 03:59"});
const genshinFestival={...genshinOfficial,source:'https://www.taptap.cn/moment/851174639563443486'};
addEvent("genshin","gs-miliastra-selection","绮星盛会 · 奇域佳选","奇域佳选","千星奇域","2026-10-01T12:00:00+08:00","2026-10-22T04:00:00+08:00","游玩收录奇域，完成聚会目标并参与年度奇域评选。","游玩收录奇域完成聚会目标，积累盛会人气；可投票评选20个年度奇域。玩法10月22日03:59关闭，网页独立任务延续至11月3日04:00；绮星盛会的奇怪丘丘面具赠礼也可在主体入口查看。","冰史莱姆圆帽、原石、重现晶簇、奇丽凝晶、动作与表情","活动入口与具体目标以千星奇域界面为准",{"start":"2026-10-01","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851174639563443486","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"10月1日 12:00 — 10月22日 03:59"});
addEvent("genshin","gs-miliastra-web","绮星盛会 · 网页特别活动","绮星盛会网页","网页活动","2026-10-01T12:00:00+08:00","2026-11-03T04:00:00+08:00","通过官方网页完成盛会任务，领取额外奖励。","完成网页独立任务领取奖励；11月3日04:00活动及网页领奖同时关闭，奖励邮件有效期30天。统计进度可能延迟1—2小时。","原石、重现晶簇与千星奇域道具","冒险等阶≥1级，登录米哈游通行证并绑定游戏角色",{"start":"2026-10-01","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/854673845603273392","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"10月1日 12:00 — 11月3日 04:00","timing":"入口：https://act.mihoyo.com/ys/event/e20261001ugc-ali0ea/index.html?game_biz=hk4e_cn；结束后不可领取网页奖励，游戏内邮件附件请在30天内领取。"});
addEvent("genshin","gs-miliastra-create","千星之约 · 奇域创作大赛投稿","奇域创作投稿","创作活动","2026-09-23","2026-11-02T12:00:00+08:00","创作并首次发布参赛奇域，参与官方作品评选。","制作投稿期内，在千星沙箱上传界面选择赛事报名并发布参赛奇域；最多投稿2次，投稿后不可更换。评审期11月2日12:00—12月4日23:59，获奖公示12月5日00:00—12月12日23:59，可能由后续公告调整，不另列活动。","一号创作票券、原石与官方宣传机会","按赛事规则发布原创奇域",{"start":"2026-09-23","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851522363970290890","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","startPrecision":"version","timing":"投稿：7.1更新后—11月2日11:59；评审：11月2日12:00—12月4日23:59；获奖公示：12月5日00:00—12月12日23:59。","dateLabel":"9月23日 7.1版本更新后 — 11月2日 11:59","startAt":null});
addEvent("genshin","gs-miliastra-season","霄练赛季 · 游玩期","霄练赛季","千星奇域","2026-09-24T10:00:00+08:00","2026-11-03T04:00:00+08:00","参与拥有段位或排行榜的奇域，提升赛季成绩。","11月3日04:00进入展示期；届时仍可游玩，但不再获得竞技积分或排行榜分数。","竞技积分与排行榜成绩，具体内容取决于各奇域","唤醒千星奇域奇偶",{"start":"2026-09-24","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851174464136676617","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"9月24日 10:00 — 11月3日 03:59"});
addEvent("genshin","gs-verdict","判测胜券本征","判测胜券本征","限时活动","2026-10-12T10:00:00+08:00","2026-10-20T10:00:00+08:00","根据双方阵容预测八轮战斗的胜负，获取参与奖励与预测评分奖励。","每轮预测持续24小时，轮次截止后不能补领该轮参与奖励；预测评分达到目标可获得物资。结果公示期为10月20日10:00至10月23日09:59，保留在主体详情；请以活动界面的本轮预测剩余时间安排参与。","原石、大英雄的经验、武器培养素材等；数量以游戏内为准","冒险等阶≥20级，完成序章第三幕“巨龙与自由之歌”；完成第七章第四幕后体验更佳",{"start":"2026-10-12","end":"2026-10-20","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/857663957001830972","verification":"国服官方入驻账号公告 · 已读取官方图片排期","official":"https://ys.mihoyo.com/main/news","dateLabel":"预测10月12日 10:00 — 10月20日 09:59","timing":"赛事预测：2026/10/12 10:00—2026/10/20 09:59；结果公示：2026/10/20 10:00—2026/10/23 09:59。每轮预测截止后不能补领该轮参与奖励。"});
addEvent("genshin","gs-imaginarium-oct","幻想真境剧诗 · 10月轮换","10月幻想真境剧诗","月度挑战","2026-10-01",null,"本期限定元素为水、冰、风。","10月本期限定水、冰、风。开幕角色为那维莱特、芭芭拉、茜特菈莉、凯亚、流浪者、布伦妮；新一期11月1日更新。只核对轮换日期，不生成准确时刻倒计时。","挑战奖励与新增表演诀窍，详见游戏内","满足幻想真境剧诗解锁条件",{"start":"2026-10-01","end":"2026-11-01","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851520146462737868","verification":"国服官方更新说明 · 仅列日期","official":"https://ys.mihoyo.com/main/news","startPrecision":"day","datePrecision":"day","lastDay":"2026-10-31","dateLabel":"10月1日 — 10月31日 · 重置时刻待核对","startAt":null});

// Honkai: Star Rail CN notices. Version-only starts retain their calendar date without inventing an opening time.
const hsrOfficial={checked:'2026-10-10',official:'https://sr.mihoyo.com/news',verification:'国服官方公告'};
const hsrSpeed={...hsrOfficial,source:'https://www.taptap.cn/moment/852209345755090727',verification:'国服官方速览排期图'};
const hsrVersionStart={startAt:null,startPrecision:'version',timing:'9月28日4.6版本更新后开启，官方未列精确开放时刻；日历按日期覆盖。'};
function addHsr(id,name,short,type,startAt,endAt,desc,rewards,condition,extra={}){
 addEvent('hsr',id,name,short,type,startAt,endAt,desc,'活动规则、奖励领取与解锁条件以对应国服公告和游戏内活动页面为准。',rewards,condition,{...hsrOfficial,...extra});
}
addHsr('hsr-ghost-robot','爱，幽灵与机器人','幽灵与机器人','限时活动','2026-09-28','2026-11-11T04:00:00+08:00','参与本期主题活动，完成玩法与任务领取限时奖励。','活动限时奖励','开拓等级≥21；支持终末视界，推荐先完成对应千星城主线',{...hsrVersionStart,dateLabel:'4.6版本更新后 — 11月11日 03:59'});
addHsr('hsr-peace-festival','星际和平盛典：一镜到底','一镜到底','限时活动','2026-10-21T12:00:00+08:00','2026-11-11T04:00:00+08:00','完成盛典活动任务，获取星琼与养成奖励。','星琼、命运的足迹、遗器残骸与纪念奖章','开拓等级≥21',{dateLabel:'10月21日 12:00 — 11月11日 03:59'});
addHsr('hsr-pet-warp','星际潮玩 · 幻宠抽取','星际潮玩','幻宠活动','2026-09-28','2026-11-11T06:00:00+08:00','使用潮玩礼券参与幻宠抽取；游园伴手礼登录福利合并在此条目。','猫猫狸、奇美拉等幻宠；登录可领取潮玩礼券×6','开拓等级≥4',{...hsrVersionStart,dateLabel:'4.6版本更新后 — 11月11日 06:00',detail:'游园伴手礼在同一期间开放，登录领取6张潮玩礼券。抽取奖励与礼券获取规则见游戏内；登录领奖不重复列活动。'});
addHsr('hsr-gather-wishes','镇伏「贪饕」，汇聚愿力','汇聚愿力','限时活动','2026-09-28','2026-11-11T06:00:00+08:00','击败被侵蚀的敌人汇聚愿力，达成活动目标。','潮玩礼券×18、星琼×500与纪念奖章','解锁金色拟造花萼「回忆之蕾」',{...hsrVersionStart,dateLabel:'4.6版本更新后 — 11月11日 06:00'});
addHsr('hsr-stellar-gift','巡星之礼 · 七日签到','巡星之礼','签到','2026-09-28','2026-11-10T04:00:00+08:00','活动期间累计签到七日，领取跃迁道具。','星轨专票×10','满足游戏内活动开放条件',{...hsrVersionStart,...hsrSpeed,dateLabel:'4.6版本更新后 — 11月10日 03:59'});
addHsr('hsr-nameless-honor','无名勋礼 · 4.6期','无名勋礼','纪行','2026-09-28','2026-11-09T04:00:00+08:00','完成本期任务提升勋礼等级，并在截止前领取已解锁奖励。','各等级勋礼奖励；付费档按购买情况领取','解锁无名勋礼',{...hsrVersionStart,...hsrSpeed,dateLabel:'4.6版本更新后 — 11月9日 03:59'});
addHsr('hsr-planar-fissure','位面分裂 · 双倍位面饰品','位面分裂','双倍掉落','2026-10-12T04:00:00+08:00','2026-10-25T04:00:00+08:00','在活动规定次数内获取双倍位面饰品奖励。','双倍位面饰品掉落','解锁对应位面饰品获取玩法',{...hsrSpeed,dateLabel:'10月12日 04:00 — 10月25日 03:59'});
addHsr('hsr-garden-plenty','花藏繁生 · 双倍拟造花萼','花藏繁生','双倍掉落','2026-10-30T04:00:00+08:00','2026-11-11T04:00:00+08:00','在活动规定次数内挑战拟造花萼，获取双倍材料奖励。','金色、赤色拟造花萼双倍掉落','解锁对应拟造花萼',{...hsrSpeed,dateLabel:'10月30日 04:00 — 11月11日 03:59'});
addHsr('hsr-pearl-warp','真珠 / 献给明日的色彩 · 活动跃迁','真珠跃迁','跃迁','2026-09-28','2026-11-10T15:00:00+08:00','真珠角色与「献给明日的色彩」光锥分别在对应活动跃迁中概率提升。','活动角色与光锥的概率提升机会','解锁跃迁；角色与光锥池独立消耗道具',{...hsrVersionStart,source:'https://www.taptap.cn/moment/852211155802787824',dateLabel:'4.6版本更新后 — 11月10日 15:00',deadlineLabel:'11/10 15:00'});
addHsr('hsr-feiying-warp','绯英 / 邂逅于下一个花季 · 活动跃迁','绯英跃迁','跃迁','2026-09-28','2026-10-21T12:00:00+08:00','绯英角色与「邂逅于下一个花季」光锥分别在对应活动跃迁中概率提升。','活动角色与光锥的概率提升机会','解锁跃迁；角色与光锥池独立消耗道具',{...hsrVersionStart,source:'https://www.taptap.cn/moment/852211155802787824',dateLabel:'4.6版本更新后 — 10月21日 11:59'});
addHsr('hsr-blade-warp','千冶·刃 / 灼尽炼狱的新骸 · 活动跃迁','千冶·刃跃迁','跃迁','2026-10-21T12:00:00+08:00','2026-11-10T15:00:00+08:00','千冶·刃角色与「灼尽炼狱的新骸」光锥分别在对应活动跃迁中概率提升。','活动角色与光锥的概率提升机会','解锁跃迁；角色与光锥池独立消耗道具',{...hsrSpeed,dateLabel:'10月21日 12:00 — 11月10日 15:00',deadlineLabel:'11/10 15:00'});
addHsr('hsr-pure-fiction-boundary','虚构叙事 · 立界开篇','立界开篇','挑战轮换','2026-09-14T04:00:00+08:00','2026-10-19T04:00:00+08:00','完成本期虚构叙事挑战，领取对应进度奖励。','本期挑战奖励','解锁虚构叙事',{source:'https://www.taptap.cn/moment/841375445998898274',dateLabel:'9月14日 04:00 — 10月19日 03:59'});
addHsr('hsr-moc-afterlife','混沌回忆 · 来生泅渡','来生泅渡','挑战轮换','2026-09-28','2026-11-02T04:00:00+08:00','完成本期混沌回忆挑战，领取对应进度奖励。','本期挑战奖励','解锁混沌回忆',{...hsrVersionStart,dateLabel:'4.6版本更新后 — 11月2日 03:59'});
addHsr('hsr-apocalyptic-forgetting','末日幻影 · 支配遗忘','支配遗忘','挑战轮换','2026-10-05T04:00:00+08:00','2026-11-16T04:00:00+08:00','完成本期末日幻影挑战，领取对应进度奖励。','本期挑战奖励','解锁末日幻影',{dateLabel:'10月5日 04:00 — 11月16日 03:59'});
addHsr('hsr-pure-fiction-images','虚构叙事 · 取象为文','取象为文','挑战轮换','2026-10-19T04:00:00+08:00','2026-11-30T04:00:00+08:00','本期虚构叙事于10月19日轮换开放。','本期挑战奖励','解锁虚构叙事',{dateLabel:'10月19日 04:00 — 11月30日 03:59'});
addHsr('hsr-moc-selection','混沌回忆 · 物竞天择','物竞天择','挑战轮换','2026-11-02T04:00:00+08:00','2026-12-14T04:00:00+08:00','本期混沌回忆于11月2日轮换开放。','本期挑战奖励','解锁混沌回忆',{dateLabel:'11月2日 04:00 — 12月14日 03:59'});
addHsr('hsr-currency-war-double','货币战争·零和博弈 · 双倍晋升点','双倍晋升点','赛季活动','2026-09-28','2026-11-11T06:00:00+08:00','4.6版本更新后开放双倍晋升点模式，本期零和博弈于11月11日结束。','命运的足迹、星轨通票、星琼等本期奖励','解锁货币战争',{...hsrVersionStart,source:'https://www.taptap.cn/moment/851522315148593252',dateLabel:'4.6版本更新后 — 11月11日 06:00',detail:'双倍模式开启时间来自4.6官方速览；此条目的起点是双倍模式开启，并非零和博弈赛季的首次开放。请在11月11日06:00赛季关闭前领取已达成奖励。'});
addHsr('hsr-outfit-offer','4.6时装限时特惠 · 月待花时 / 云边拾暖','时装限时特惠','商城优惠','2026-09-28','2026-11-11T04:00:00+08:00','绯英与风堇时装在活动期间提供限时优惠价格。','月待花时：2680星琼；云边拾暖：1350古老梦华','通过游戏内指定商城购买',{...hsrVersionStart,...hsrSpeed,dateLabel:'4.6版本更新后 — 11月11日 03:59',detail:'两款时装使用不同货币，价格与购买条件见游戏内。此条目记录特惠截止，不能将其视作优惠结束后时装下架。'});
addHsr('hsr-web-joy','乐子神智取米哈游','乐子神网页活动','网页活动','2026-09-28T10:00:00+08:00','2026-11-11T06:00:00+08:00','参与网页小队集结、回归邀请与愿力集结任务。','星琼、实物周边抽选机会等，以网页规则为准','登录官方活动页面，满足各项任务要求',{source:'https://www.taptap.cn/moment/853596636167801477',dateLabel:'9月28日 10:00 — 11月11日 06:00'});

addEvent("genshin","gs-wish-characters-second","7.1下半 · 虚星临渡 / 莓色香颂","下半角色祈愿","祈愿","2026-10-13T18:00:00+08:00","2026-11-03T15:00:00+08:00","丝柯克与爱可菲的角色活动祈愿概率提升。","丝柯克与爱可菲分别进入角色活动祈愿、角色活动祈愿-2；两者共享保底计数。四星概率提升角色同为塔利雅、坎蒂丝、米卡。同步开启且试身手角色试用，完成试用可领取奖励。","概率提升：丝柯克 / 爱可菲；塔利雅、坎蒂丝、米卡","解锁祈愿功能，使用纠缠之缘或原石",{"start":"2026-10-13","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/857214405664835491","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告 · 已读取官方图片排期","dateLabel":"10月13日 18:00 — 11月3日 14:59","timing":"爱可菲同一期官方公告：https://www.taptap.cn/moment/857212584774861889"});

addEvent("genshin","gs-wish-weapons-second","7.1下半 · 神铸赋形","下半武器祈愿","武器祈愿","2026-10-13T18:00:00+08:00","2026-11-03T15:00:00+08:00","苍耀与香韵奏者的武器活动祈愿概率提升。","五星概率提升武器为单手剑苍耀、长柄武器香韵奏者；四星为弥坚骨、祭礼大剑、西风长枪、流浪乐章、祭礼弓。神铸定轨与保底规则以游戏内详情为准。","概率提升：单手剑苍耀 / 长柄武器香韵奏者","解锁祈愿功能，使用纠缠之缘或原石",{"start":"2026-10-13","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/857214131231526663","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告 · 已读取官方图片排期","dateLabel":"10月13日 18:00 — 11月3日 14:59"});

addEvent("genshin","gs-tcg-hot-battle","七圣召唤 · 热斗模式：自行巧局","自行巧局","七圣召唤","2026-10-10T10:00:00+08:00","2026-10-26T04:00:00+08:00","随机选择角色牌与支援，以自动战斗规则连续挑战。","角色牌具有攻击力、等级和等阶；重复挑选可提升等级，达到条件后可突破。每场战斗前打出事件牌或装备牌、调整站位，战斗后双方角色依序自动行动。前往猫尾酒馆邀请板参与。","幸运牌币；数量以活动界面为准","冒险等阶≥32级，完成序章第三幕“巨龙与自由之歌”和世界任务“骰子、猫与卡牌的战场”",{"start":"2026-10-10","end":"2026-10-26","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/857211203124986045","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告 · 已读取官方图片排期","dateLabel":"10月10日 10:00 — 10月26日 03:59"});

addEvent("arknights","ark-directional","定向甄选 · 自选概率提升寻访","定向甄选","寻访","2026-09-29T16:00:00+08:00","2026-10-13T04:00:00+08:00","从当期范围中选择3名六星和3名五星干员作为概率提升对象。","六星候选：Mon3tr、圣聆初雪、贝洛内、真言、锏、烛煌。本池六星只会出现已选的3名干员；五星候选与规则见公告。","自选六星与五星干员概率提升","选定并锁定当期概率提升干员，使用寻访道具",{"start":"2026-09-29","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/1455","official":"https://ak.hypergryph.com/news/1455","verification":"国服官方公告","dateLabel":"9月29日 16:00 — 10月13日 03:59"});

addEvent("arknights","ark-resource-open","资源收集 · 关卡全天开放","资源全天开放","养成应援","2026-09-29T16:00:00+08:00","2026-10-20T04:00:00+08:00","活动期间资源收集所有关卡全天开放。","仅取消本期开放日限制；仍须满足对应关卡解锁与理智要求。","资源收集关卡的养成材料","解锁对应资源收集关卡",{"start":"2026-09-29","end":"2026-10-20","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/1455","official":"https://ak.hypergryph.com/news/1455","verification":"国服官方公告","dateLabel":"9月29日 16:00 — 10月20日 03:59"});

addEvent("arknights","ark-sea-creation","昨日海 · 多平台创作征集","昨日海征集","创作活动","2026-10-09","2026-11-01T00:00:00+08:00","在已公布统一截止的平台投稿或参与互动，争取创作与抽奖奖励。","本条仅覆盖哔哩哔哩、抖音、微博、快手及QQ频道，均截至10月31日23:59。各平台话题、投稿、直播及互动门槛不同，须查对应活动页。小红书在该公告中写10月8日23:59，早于10月9日公告，日期矛盾待核实；微信游戏圈未给出截止日期，均不纳入本条截止。","现金、游戏礼包和实物周边，依平台评选或抽奖规则","按所选平台规定话题、分区、挂载或互动任务参与",{"start":"2026-10-09","end":"2026-11-01","confirmed":true,"checked":"2026-10-11","source":"https://ak.hypergryph.com/news/3033","official":"https://ak.hypergryph.com/news/3033","verification":"国服官方公告","startPrecision":"day","dateLabel":"10月9日公告后 — 10月31日 23:59 · 已核对平台","startAt":null});

addEvent("endfield","end-web-fusion","融合！山团团！","融合山团团","网页活动","2026-10-01T12:00:00+08:00",null,"融合山团团获取积分，完成指定网页任务。","期限为下次版本更新维护前。丹青渡更新日已公布为10月15日，维护时刻仍待官方公告。","300嵌晶玉、折金票","通过活动网页登录账号，完成指定任务",{"start":"2026-10-01","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"10月01日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-npu-gift","我们的大菲林！来袭！","大菲林馈赠","登录福利","2026-09-24T12:00:00+08:00",null,"登录并参与各类玩法，领取干员与武器馈赠。","各项领取条件按游戏内活动要求；截止于10月15日版本维护前，具体时刻待公告。","五星干员噗切娜、其信物×5、五星单手剑点心时刻×6","登录并完成对应玩法任务",{"start":"2026-09-24","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"09月24日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-oldcity","于钟鸣的旧城","钟鸣旧城","引入活动","2026-09-24T12:00:00+08:00",null,"前往武陵遂明完成指定引入任务。","引入活动奖励截止于10月15日版本维护前，具体时刻待公告。","1200嵌晶玉、存续的痕迹","达到遂明对应任务解锁前置",{"start":"2026-09-24","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"09月24日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-war-misvision","战争回响 · 错视赛季","错视赛季","挑战赛季","2026-09-24T12:00:00+08:00",null,"挑战错视赛季的轮换关卡，领取赛季首通奖励。","官方说明分3个轮换周期，每期3关；未公开具体轮换边界，不自行推算。赛季截至10月15日维护前。","新增关卡普通难度全部完成可获300嵌晶玉等","解锁战争回响并完成关卡",{"start":"2026-09-24","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"09月24日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-yvonne-banner","绚丽异彩 · 重构寻访#1","伊冯重构寻访","寻访","2026-09-24T12:00:00+08:00",null,"六星干员伊冯获取概率提升。","重构寻访与其他寻访类型规则不同；本系列前120次必获伊冯仅生效一次，计数继承本系列后续寻访。结束于10月15日维护前。","概率提升：伊冯","完成第一章进程Ⅰ主线任务“基地解围”",{"start":"2026-09-24","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2651","official":"https://endfield.hypergryph.com/news/2651","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"09月24日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-art-weapon","点绘申领 · 重构申领#1","艺术暴君申领","武器申领","2026-09-24T12:00:00+08:00",null,"六星手铳艺术暴君获取概率提升。","重构申领规则与其他武库申领不同，具体次数奖励及规则以公告和游戏内为准；10月15日维护前结束。","概率提升：艺术暴君（手铳）","完成第一章进程Ⅰ主线任务“基地解围”",{"start":"2026-09-24","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2651","official":"https://endfield.hypergryph.com/news/2651","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"09月24日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-preview-gift","丹青渡 · 新版本导览奖励","丹青渡导览奖励","独立领奖","2026-10-06T21:00:00+08:00",null,"登录新版本导览网页领取前瞻节目奖励。","网页长期可浏览且内容随版本替换，奖励领取按钮只保留至对应版本更新维护前；领取后发放至角色邮箱。同一期每个账号仅领一次。","1000嵌晶玉、折金票×10000、初级认知载体×8、武器检查套组×4","在页面登录游戏账号，且在游戏内已创建角色",{"start":"2026-10-06","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/4774","official":"https://endfield.hypergryph.com/news/4774","verification":"国服官方公告","boundaryDate":"2026-10-15","dateLabel":"10月6日 21:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("fgo","fgo-3300-login","3300万下载纪念 · 十次登录领奖","3300万登录领奖","签到","2026-10-09T04:00:00+08:00","2026-10-23T04:00:00+08:00","在登录窗口内累计十次登录，领取纪念奖励。","一天最多计一次，与纪念活动总窗口的截止不同。","30圣晶石、传承结晶、稀有魔力棱镜等","累计登录10次",{"start":"2026-10-09","end":"2026-10-23","confirmed":true,"checked":"2026-10-11","source":"https://www.sina.cn/news/detail/5351068138996166.html","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18433","verification":"认证国服官博公告转载核对","parentEvent":"fgo-3300-downloads","dateLabel":"10月9日 04:00 — 10月23日 03:59"});

addEvent("fgo","fgo-assassin-tickets","Assassin应援 · 暗匿者养成兑换券交换","暗匿者兑换券","兑换","2026-10-05T00:00:00+08:00","2026-11-02T00:00:00+08:00","兑换已获得的暗匿者养成兑换券。","任务10月18日23:59结束、报酬10月25日23:59停止领取；兑换券11月1日23:59停止交换并在到期后删除。","暗阶银棋、暗阶金像、暗之辉石、暗之魔石、暗之秘石中选择","持有暗匿者养成兑换券",{"start":"2026-10-05","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18411","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18411","verification":"国服官方公告","parentEvent":"fgo-assassin","dateLabel":"10月5日 00:00 — 11月1日 23:59"});

addEvent("fgo","fgo-assassin-summon","冠位戴冠战：Assassin · 推荐召唤","Assassin召唤","推荐召唤","2026-10-04T19:00:00+08:00","2026-10-22T14:00:00+08:00","13种卡池同时推荐包含限定从者在内的32骑Assassin职阶从者。","各卡池计数独立，不能互相继承；本期也可能抽到其他职阶从者。对象测试关卡与幕间物语同期开放。具体每池从者见公告图片及游戏内详情。","Assassin从者概率提升，测试与幕间体验","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-10-04","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18412","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18412","verification":"国服官方公告","dateLabel":"10月4日 19:00 — 10月22日 13:59"});

addEvent("fgo","fgo-guda-kawakami","新选组 THE END · 河上彦斋推荐召唤","河上彦斋召唤","推荐召唤","2026-09-24","2026-10-22T14:00:00+08:00","河上彦斋、藤堂平助及3张活动礼装概率提升。活动关卡结束后卡池仍延续一周。","各独立卡池的开启日及推荐对象按国服召唤详情区分，召唤计数不互相继承。卡池整体关闭不等于剧情活动或商店关闭。","概率提升：河上彦斋、藤堂平助及活动礼装","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-09-24","end":"2026-10-22","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18398","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18398","verification":"国服官方公告","dateLabel":"9月24日维护后 — 10月22日 13:59","startPrecision":"version","startAt":null});

addEvent("fgo","fgo-guda-kondo","新选组 THE END · 近藤勇推荐召唤","近藤勇召唤","推荐召唤","2026-09-30T19:00:00+08:00","2026-10-15T14:00:00+08:00","近藤勇、藤堂平助及3张活动礼装概率提升。","各独立卡池的开启日及推荐对象按国服召唤详情区分，召唤计数不互相继承。卡池整体关闭不等于剧情活动或商店关闭。","概率提升：近藤勇、藤堂平助及活动礼装","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-09-30","end":"2026-10-15","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18406","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18406","verification":"国服官方公告","dateLabel":"09-30 19:00 — 10-15 13:59"});

addEvent("fgo","fgo-guda-summon2","新选组 THE END · 土方岁三推荐召唤","土方岁三召唤","推荐召唤","2026-09-26T19:00:00+08:00","2026-10-15T14:00:00+08:00","土方岁三、斋藤一、永仓新八及3张活动礼装概率提升。","已读取国服官方排期图片。本独立卡池9月26日19:00开启、10月15日13:59结束；与同期冲田总司卡池的召唤计数不互相继承。","概率提升：土方岁三、斋藤一、永仓新八及活动礼装","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-09-26","end":"2026-10-15","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18399","verification":"国服官方公告及排期图核对","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18399","dateLabel":"9月26日 19:00 — 10月15日 13:59"});

addEvent("fgo","fgo-guda-summon4","新选组 THE END · 坂本龙马（Lancer）推荐召唤","坂本龙马召唤","推荐召唤","2026-10-05T19:00:00+08:00","2026-10-12T14:00:00+08:00","坂本龙马（Lancer）、冈田以藏及3张活动礼装概率提升。","已读取国服官方排期图片。本独立卡池10月5日19:00开启、10月12日13:59结束；魔王信长卡池已于10月10日13:59关闭，各卡池的召唤计数不互相继承。","概率提升：坂本龙马（Lancer）、冈田以藏及活动礼装","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-10-05","end":"2026-10-12","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18407","verification":"国服官方公告及排期图核对","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18407","dateLabel":"10月5日 19:00 — 10月12日 13:59"});

addEvent("fgo","fgo-fop-oc1","Final Order Project · 奏章Ⅰ通关应援限定任务","奏章Ⅰ限定任务","主线限定任务","2026-09-29T19:00:00+08:00","2026-10-06T19:00:00+08:00","在限定任务完成期内推进对应主线，领取通关应援任务奖励。","限定任务只到10-06 18:59，奖励领取到10-13 18:59。推进对象主线1、2、3关分别得1圣晶石；已全通主线者可自动完成但须登录领取。新增奏章特殊通关任务为常驻，不在12月20日消失；灵脉石特价交换和使用各至12月31日23:59。 本条首页截止采用限时任务完成期；公告总应援窗口延续至12月20日13:59，相关永久特殊通关任务继续保留。主线AP减免与灵脉石优惠另按共同应援窗口记录，持续至12月31日23:59。","限定推进任务合计3圣晶石；永久奏章通关任务含五星芙芙、种火、巡灵之叶与QP","限定任务不含亚种特异点、第2部5.5/6.5章和主线物语；永久任务须通关对应奏章章节",{"start":"2026-09-29","end":"2026-10-06","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18400","verification":"国服官方公告","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18400","dateLabel":"09-29 19:00 — 10-06 18:59","timing":"本期限定任务完成至10-06 18:59；领取至10-13 18:59。灵脉石优惠兑换与道具使用至12月31日23:59。特殊通关任务为永久新增，活动总窗口不代表这些任务到期。"});


addEvent("fgo","fgo-fop-oc1-claim","奏章Ⅰ应援 · 限定任务领奖","奏章Ⅰ领奖","领奖","2026-09-29T19:00:00+08:00","2026-10-13T19:00:00+08:00","领取已完成的本期主线推进任务奖励。","领奖截止比任务完成截止晚一周。","最多3圣晶石","在对应任务期达成任务并登录领取",{"start":"2026-09-29","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18400","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18400","verification":"国服官方公告","parentEvent":"fgo-fop-oc1","dateLabel":"09-29 19:00 — 10-13 18:59"});

addEvent("fgo","fgo-fop-oc2","Final Order Project · 奏章Ⅱ通关应援限定任务","奏章Ⅱ限定任务","主线限定任务","2026-10-06T19:00:00+08:00","2026-10-13T19:00:00+08:00","在限定任务完成期内推进对应主线，领取通关应援任务奖励。","限定任务只到10-13 18:59，奖励领取到10-20 18:59。推进对象主线1、2、3关分别得1圣晶石；已全通主线者可自动完成但须登录领取。新增奏章特殊通关任务为常驻，不在12月20日消失；灵脉石特价交换和使用各至12月31日23:59。 本条首页截止采用限时任务完成期；公告总应援窗口延续至12月20日13:59，相关永久特殊通关任务继续保留。主线AP减免与灵脉石优惠另按共同应援窗口记录，持续至12月31日23:59。","限定推进任务合计3圣晶石；永久奏章通关任务含五星芙芙、种火、巡灵之叶与QP","限定任务不含亚种特异点、第2部5.5/6.5章和主线物语；永久任务须通关对应奏章章节",{"start":"2026-10-06","end":"2026-10-13","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18413","verification":"国服官方公告","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18413","dateLabel":"10-06 19:00 — 10-13 18:59","timing":"本期限定任务完成至10-13 18:59；领取至10-20 18:59。灵脉石优惠兑换与道具使用至12月31日23:59。特殊通关任务为永久新增，活动总窗口不代表这些任务到期。"});


addEvent("fgo","fgo-fop-oc2-claim","奏章Ⅱ应援 · 限定任务领奖","奏章Ⅱ领奖","领奖","2026-10-06T19:00:00+08:00","2026-10-20T19:00:00+08:00","领取已完成的本期主线推进任务奖励。","领奖截止比任务完成截止晚一周。","最多3圣晶石","在对应任务期达成任务并登录领取",{"start":"2026-10-06","end":"2026-10-20","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18413","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18413","verification":"国服官方公告","parentEvent":"fgo-fop-oc2","dateLabel":"10-06 19:00 — 10-20 18:59"});

addEvent("fgo","fgo-fop-oc3","Final Order Project · 奏章Ⅲ通关应援限定任务","奏章Ⅲ限定任务","主线限定任务","2026-10-13T19:00:00+08:00","2026-10-20T19:00:00+08:00","在限定任务完成期内推进对应主线，领取通关应援任务奖励。","限定任务只到10-20 18:59，奖励领取到10-27 18:59。推进对象主线1、2、3关分别得1圣晶石；已全通主线者可自动完成但须登录领取。新增奏章特殊通关任务为常驻，不在12月20日消失；灵脉石特价交换和使用各至12月31日23:59。 本条首页截止采用限时任务完成期；公告总应援窗口延续至12月20日13:59，相关永久特殊通关任务继续保留。主线AP减免与灵脉石优惠另按共同应援窗口记录，持续至12月31日23:59。","限定推进任务合计3圣晶石；永久奏章通关任务含五星芙芙、种火、巡灵之叶与QP","限定任务不含亚种特异点、第2部5.5/6.5章和主线物语；永久任务须通关对应奏章章节",{"start":"2026-10-13","end":"2026-10-20","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18439","verification":"国服官方公告","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18439","dateLabel":"10-13 19:00 — 10-20 18:59","timing":"本期限定任务完成至10-20 18:59；领取至10-27 18:59。灵脉石优惠兑换与道具使用至12月31日23:59。特殊通关任务为永久新增，活动总窗口不代表这些任务到期。"});


addEvent("fgo","fgo-fop-oc3-claim","奏章Ⅲ应援 · 限定任务领奖","奏章Ⅲ领奖","领奖","2026-10-13T19:00:00+08:00","2026-10-27T19:00:00+08:00","领取已完成的本期主线推进任务奖励。","领奖截止比任务完成截止晚一周。","最多3圣晶石","在对应任务期达成任务并登录领取",{"start":"2026-10-13","end":"2026-10-27","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18439","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18439","verification":"国服官方公告","parentEvent":"fgo-fop-oc3","dateLabel":"10-13 19:00 — 10-27 18:59"});

addEvent("fgo","fgo-assassin-opening","冠位戴冠战：Assassin · 开幕","Assassin开幕","开放节点","2026-10-15",null,"Assassin职阶冠位戴冠战预定10月15日开幕。","官方预告只公布开幕日期，未列精确开启时刻；开放前先强化所需Assassin从者。","常驻冠位战玩法与养成奖励","冠位从者选定和玩法解锁条件以游戏内为准",{"start":"2026-10-15","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18411","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18411","verification":"国服官方公告","milestone":true,"startPrecision":"day","dateLabel":"10月15日预定开幕 · 时刻待公告","startAt":null});

addEvent("genshin","gs-exploration-bonus","无神怜爱的冻土 · 至冬探索限时奖励","至冬探索奖励","探索奖励","2026-08-12","2026-11-03T15:00:00+08:00","完成指定至冬探索任务，领取额外原石奖励。","覆盖古兽冰原、永凝冻土、霜殛寒峰、焰羽谷、白桦雪葬地；地区永久开放，截止的是额外探索任务奖励。","原石400","在活动界面完成指定探索任务；公告未单列等级条件",{"start":"2026-08-12","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/835831203461334278","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"8月12日 7.0版本更新后 — 11月3日 14:59","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","startAt":null});

addEvent("genshin","gs-miliastra-free-outfit","绮衣珍赏·晴暖","午后蜜果装扮","千星奇域","2026-09-23","2026-11-04T06:00:00+08:00","完成珍赏任务，积累珍赏见闻领取装扮。","每周可得奖励次数有上限；首次领取部件前可切换奖励套装，领取后不能再改。","自选午后蜜果装扮套装一套、重现晶簇","唤醒千星奇域奇偶后",{"start":"2026-09-23","end":"2026-11-04","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851174279427917260","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月23日 7.1版本更新后 — 11月4日 05:59","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","startAt":null});

addEvent("genshin","gs-miliastra-dress-wishes","奇域秘藏 · 暄霁霄练 / 幻夜游烛","装扮活动颂愿","装扮颂愿","2026-09-23","2026-11-03T15:00:00+08:00","两类活动颂愿提供限定奇偶装扮。","桂影霄练与烛影狂欢夜分别进入装扮活动颂愿及活动颂愿-2；同一性别5星装扮再次获得可解锁升炼效果，具体出率见游戏内。","限定5星桂影霄练 / 烛影狂欢夜及相应4星装扮","唤醒千星奇域奇偶，消耗颂愿道具；具体出率见游戏内",{"start":"2026-09-23","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851173745778230617","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月23日 7.1版本更新后 — 11月3日 14:59","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","relatedSource":"https://www.taptap.cn/moment/851173940167443550","startAt":null});

addEvent("genshin","gs-miliastra-battlepass","霄练纪游","霄练纪游","千星纪游","2026-09-23","2026-11-02T04:00:00+08:00","完成千星奇域纪游任务，领取各档奖励。","诸界纪游付费档可得佳时萤火装扮，诸界史诗另含清虚桂殿·花间独酌私人大厅。付费购买11月2日02:59关闭，任务及领取至03:59。","纪游奖励；付费档含佳时萤火装扮及对应专属大厅","唤醒千星奇域奇偶；付费档按游戏内购买规则",{"start":"2026-09-23","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851173745778230617","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月23日 7.1版本更新后 — 11月2日 03:59","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","startAt":null});

addEvent("genshin","gs-miliastra-shop-discount","千星商城 · 盛会特惠","盛会特惠","限时优惠","2026-09-23","2026-11-02T04:00:00+08:00","7.1上新装扮限时6折。","本条截止仅为折扣；新品连续上架三个版本，未公告最终固定日期。部分男女装扮组合仅在折扣期售卖。","对应装扮购买6折优惠","唤醒千星奇域奇偶；需消耗事象凝核购买",{"start":"2026-09-23","end":"2026-11-02","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851173745778230617","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月23日 7.1版本更新后 — 11月2日 03:59","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","startAt":null});

addEvent("genshin","gs-miliastra-shop-return","千星商城 · 装扮限时返场","装扮返场","限时返场","2026-09-23","2026-11-03T04:00:00+08:00","部分已下架的装扮在商城限时返场。","返场期间最多可8折购买3套装扮，名单与购买细则见千星商城。","返场装扮限时购买与8折优惠","唤醒千星奇域奇偶；需消耗商城货币购买",{"start":"2026-09-23","end":"2026-11-03","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851173940167443550","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月23日 7.1版本更新后 — 11月3日 03:59:59","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","startAt":null});

addEvent("genshin","gs-tcg-forging","七圣召唤 · 铸境研炼：巧策进斗","巧策进斗","七圣召唤","2026-09-23",null,"设置挑战条件，完成四个牌局关卡获取积分。","可选关卡难度、对手生命值及对局回合数，达到积分目标领取奖励。活动持续至7.1版本结束，准确关闭时刻待后续公告。","幸运牌币等奖励；数量见活动界面","冒险等阶≥32级，完成巨龙与自由之歌及骰子、猫与卡牌的战场",{"start":"2026-09-23","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/850785708992889226","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月23日 7.1版本更新后 — 7.1版本结束 · 时刻待公告","startPrecision":"version","timing":"按版本更新日覆盖月历；实际随维护完成开放，不设固定开服时刻。","startAt":null});

addEvent("genshin","gs-abyss-current","深境螺旋 · 辉卷之月","当前深境螺旋","月度挑战","2026-09-16",null,"当前期深境螺旋，10月16日进入下一轮。","第11层风雷伤害加成，第12层分别强化扩散/星扩散和感电/月感电。官方只列9月16日与10月16日轮换日期；准确重置时刻待核对。","原石、培养材料与圣物匣等；按挑战结果领取","达到深境螺旋解锁条件，推进对应层数",{"start":"2026-09-16","end":"2026-10-16","confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/836309619453201032","official":"https://ys.mihoyo.com/main/news","verification":"国服官方入驻账号公告","dateLabel":"9月16日 — 10月15日 · 10月16日轮换，时刻待核对","startPrecision":"day","datePrecision":"day","lastDay":"2026-10-15","timing":"下一轮10月16日更新来源：https://www.taptap.cn/moment/851520146462737868；本条按完整日期覆盖，不生成精确倒计时。","startAt":null});

addEvent("genshin","gs-abyss-oct-update","深境螺旋 · 骇星之月更新","10月深境更新","挑战节点","2026-10-16",null,"官方确认10月16日更新深境螺旋。","新期第11层风冰伤害加成，第12层上半强化星烁、下半强化冰伤。只列开放日，不推算下一期关闭日。","挑战奖励按游戏内层数与星数领取","达到深境螺旋解锁条件",{"start":"2026-10-16","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851520146462737868","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"10月16日更新 · 具体时刻待核对","startPrecision":"day","milestone":true,"startAt":null});

addEvent("genshin","gs-imaginarium-nov-update","幻想真境剧诗 · 11月轮换","11月幻想真境更新","挑战节点","2026-11-01",null,"官方确认11月1日更新，限定水、雷、岩。","开幕角色为夜兰、爱诺、菲林斯、菲谢尔、钟离、卡齐娜；只列开放日，不推算本期关闭日。","挑战奖励及新增表演诀窍，详见游戏内","满足幻想真境剧诗解锁条件",{"start":"2026-11-01","end":null,"confirmed":true,"checked":"2026-10-11","source":"https://www.taptap.cn/moment/851520146462737868","verification":"国服官方入驻账号公告","official":"https://ys.mihoyo.com/main/news","dateLabel":"11月1日更新 · 具体时刻待核对","startPrecision":"day","milestone":true,"startAt":null});

addEvent("ff14","ff14-fanfest3-register","Fan Festival 2026 第三站 · 成都转播会抽选登记","转播会抽选","线下活动报名","2026-10-10T14:00:00+08:00","2026-10-12T14:00:00+08:00","满足条件的账号可登记成都主题演讲线下转播会门票抽选。","登记窗口为10月10日14:00—10月12日14:00；抽中后的确认窗口为10月12日16:00—10月14日16:00，请在官方专题完成确认。10月31日10:00—12:00主题演讲同步进行官方线上直播，开始时间可能调整。","成都线下主题演讲转播会门票抽选资格（不保证抽中）","2026年4月28日至10月9日期间有登录游戏记录，且最高职业等级达到100级的账号",{"start":"2026-10-10","end":"2026-10-12","source":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393963","confirmed":true,"checked":"2026-10-11","verification":"国服官方公告与活动规则","dateLabel":"10月10日 14:00 — 10月12日 14:00","official":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393963"});

addEvent("ff14","ff14-fanfest3-confirm","Fan Festival 2026 第三站 · 抽选确认","转播会确认","网页确认","2026-10-12T16:00:00+08:00","2026-10-14T16:00:00+08:00","已抽中账号在指定窗口确认线下转播会资格。","请在官方专题检查结果及确认；与抽选登记主体关联，不单独计入日历或首页。","保留抽选获得的线下转播会资格","本次登记并抽中的账号",{"start":"2026-10-12","end":"2026-10-14","source":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393963","confirmed":true,"checked":"2026-10-11","verification":"国服官方公告与活动规则","parentEvent":"ff14-fanfest3-register","dateLabel":"10月12日 16:00 — 10月14日 16:00"});

addEvent("ff14","ff14-fanfest3-keynote","Fan Festival 2026 第三站 · 主题演讲转播","粉丝节转播","直播活动","2026-10-31T10:00:00+08:00","2026-10-31T12:00:00+08:00","吉田直树介绍最终幻想14今后的最新发展，官方B站直播间转播。","以上均为北京时间，节目开始时间可能根据现场情况调整；11月1日节目不设转播。观看入口：https://live.bilibili.com/5225。","主题演讲直播内容","通过官方B站直播间观看；线下成都转播会须满足抽选要求",{"start":"2026-10-31","end":"2026-10-31","source":"https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393963","confirmed":true,"checked":"2026-10-11","verification":"国服官方公告与活动规则","dateLabel":"10月31日 10:00 — 12:00 · 官方预计"});

addEvent("fgo","fgo-guda-okita","新选组 THE END · 冲田总司（Saber）推荐召唤","冲田总司召唤","推荐召唤","2026-09-28T19:00:00+08:00","2026-10-15T14:00:00+08:00","冲田总司（Saber）、山南敬助及3张活动礼装概率提升。","已读取国服官方排期图片。本独立卡池9月28日19:00开启、10月15日13:59结束；与同期土方岁三卡池的召唤计数不互相继承。","概率提升：冲田总司（Saber）、山南敬助及活动礼装","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-09-28","end":"2026-10-15","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18399","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18399","verification":"国服官方公告及排期图核对","dateLabel":"9月28日 19:00 — 10月15日 13:59"});

addEvent("fgo","fgo-guda-maou-ended","新选组 THE END · 魔王信长推荐召唤","魔王信长召唤","推荐召唤","2026-10-03T19:00:00+08:00","2026-10-10T14:00:00+08:00","魔王信长及3张活动礼装的推荐召唤，本池已结束。","已读取国服官方排期图片，本池只到10月10日13:59，不能将召唤4总截止10月12日套在本卡池。","概率提升：织田信长（魔王信长）及活动礼装","解锁召唤功能，持有所需圣晶石或呼符",{"start":"2026-10-03","end":"2026-10-10","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18407","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18407","verification":"国服官方公告及排期图核对","dateLabel":"10月3日 19:00 — 10月10日 13:59"});

addEvent("fgo","fgo-fop-mainline-aid","Final Order Project · 主线AP减免与灵脉石优惠","主线AP与续关应援","主线通关应援","2026-09-29","2027-01-01T00:00:00+08:00","主线AP消耗0持续至年底；以优惠价格获取可用于对应主线续关的灵脉石。","国服官方奏章Ⅰ/Ⅱ/Ⅲ应援公告共同确认：第1部、第2部、奏章Ⅰ—Ⅳ主线关卡AP消耗0至12月31日23:59。本条9月29日起记录已实施优惠，不是AP减免初次开启日；未把自由关卡或所有玩法列为AP0。魔力棱镜交换中，本期追加灵脉石特价1魔力棱镜/次，次数以工房库存为准。灵脉石优惠交换和道具使用均至12月31日23:59，超过期限无法使用。","主线AP消耗0；优惠灵脉石续关","已解锁对象主线；交换需魔力棱镜，续关需持有灵脉石",{"start":"2026-09-29","startPrecision":"day","end":"2027-01-01","confirmed":true,"checked":"2026-10-11","source":"https://game.bilibili.com/fgo/news.html#!news/0/1/18400","official":"https://game.bilibili.com/fgo/news.html#!news/0/1/18400","verification":"国服官方公告（公开新闻接口核对）","dateLabel":"9月29日起已核对持续生效 — 12月31日 23:59","timing":"12月20日13:59为相关应援公告总窗口，不是主线AP0、灵脉石特价交换或道具使用的结束。灵脉石可续关对象还包含亚种特异点、5.5/6.5章及终章，具体适用关卡按游戏内说明。","startAt":null});

addEvent("endfield","end-bow-trial","挽弓试炼 · 限时挑战","挽弓试炼","挑战","2026-09-09T12:00:00+08:00",null,"完成提弗洛斯靶场的模拟训练与试炼任务，领取限时奖励。","活动10月15日版本维护前结束。结束后无法完成试炼任务或领取对应限时奖励；提弗洛斯靶场仍可游玩并取得模拟训练首通奖励，两者不要混同。","1200嵌晶玉、高级认知载体、存续的痕迹与高阶培养自选箱Ⅰ等","解锁提弗洛斯靶场并完成对应模拟训练与试炼任务",{"end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","start":"2026-09-09","dateLabel":"9月9日 12:00 — 10月15日版本维护前 · 时刻待公告"});

addEvent("endfield","end-pass-forest","协议通行证 · 幽林","幽林通行证","通行证","2026-09-02",null,"在雪凇幽梦版本期间提升通行证等级，领取对应支援奖励。","基础配给在每期开启时默认解锁。官方仅写雪凇幽梦版本期间，未公布精确结算时刻；10月15日新版本开启，请提前完成等级任务并领取已解锁奖励。","基础寻访凭证、嵌晶玉、兑换惊喜箱与培养素材等","解锁协议通行证功能并达成对应等级；付费配给另按游戏内要求",{"end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","start":"2026-09-02","startPrecision":"version","dateLabel":"9月2日版本更新后 — 10月15日版本更替 · 结算时刻待公告","startAt":null});

addEvent("endfield","end-snow-mail-compensation","雪凇幽梦 · 更新补偿邮件领取","雪凇补偿邮件","独立领奖","2026-09-02",null,"领取雪凇幽梦版本更新维护和问题修复补偿邮件。","两封补偿邮件均于下次版本更新维护时过期；10月15日丹青渡开启，维护时刻仍待公告。领取本项无需完成叙事或挑战活动，但须满足创建角色和邮箱条件。","合计1800嵌晶玉（维护补偿900＋问题修复补偿900）","2026年9月2日更新前已创建角色并解锁邮箱功能",{"end":null,"confirmed":true,"checked":"2026-10-11","source":"https://endfield.hypergryph.com/news/2653","official":"https://endfield.hypergryph.com/news/2653","verification":"国服官方公告","boundaryDate":"2026-10-15","start":"2026-09-02","startPrecision":"version","dateLabel":"9月2日维护后 — 10月15日版本维护前 · 时刻待公告","startAt":null});

// Related reward windows stay in source data and appear as reminders in the main activity details.
const RELATED_REWARD_WINDOWS={
 'ff14-gold84-register':'ff14-gold84-duty',
 'ark-sea-shop':'ark-sea',
 'ark-vector-reward':'ark-vector',
 'fgo-gudaguda-shop':'fgo-gudaguda'
};
for(const e of GAME_EVENTS)if(RELATED_REWARD_WINDOWS[e.id])e.parentEvent=RELATED_REWARD_WINDOWS[e.id];

// Version-bound progression and routine version items are kept for source history,
// but are not listed as independent activities in the overview or game calendars.
const VERSION_ROUTINE_TYPES=new Set(['通行证','纪行','千星纪游','无名勋礼']);
const VERSION_ROUTINE_IDS=new Set(['gs-miliastra-season','end-snow-mail-compensation']);
for(const e of GAME_EVENTS)if(VERSION_ROUTINE_TYPES.has(e.type)||VERSION_ROUTINE_IDS.has(e.id))e.versionRoutine=true;

// Published US calendar windows mapped to CN weekly dates at the user's request.
const WOW_US_CALENDAR_20261014=[
  {
    "id": "wow-us-mop-20261008",
    "name": "熊猫人之谜 · 时光漫游",
    "short": "熊猫人之谜漫游",
    "type": "时光漫游",
    "game": "wow",
    "start": "2026-10-08",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-10-16",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-10-15",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/643-timewalking-dungeon-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-10-08 — 2026-10-15 05:00",
    "deadlineLabel": "10/15 05:00",
    "desc": "重访熊猫人之谜地下城，参与本期时光漫游。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-10-06T08:00:00-07:00",
      "endLocal": "2026-10-13T07:00:00-07:00",
      "startBeijing": "2026-10-06T23:00:00+08:00",
      "endBeijing": "2026-10-13T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-10-15"
  },
  {
    "id": "wow-us-pet-20261015",
    "name": "宠物对战奖励周",
    "short": "宠物对战奖励周",
    "type": "奖励周",
    "game": "wow",
    "start": "2026-10-15",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-10-23",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-10-22",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/565-pet-battle-bonus-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-10-15 — 2026-10-22 05:00",
    "deadlineLabel": "10/22 05:00",
    "desc": "活动期间宠物对战经验提高；具体任务和奖励以游戏内为准。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-10-13T08:00:00-07:00",
      "endLocal": "2026-10-20T07:00:00-07:00",
      "startBeijing": "2026-10-13T23:00:00+08:00",
      "endBeijing": "2026-10-20T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-10-22"
  },
  {
    "id": "wow-us-bg-20261015",
    "name": "战场奖励周",
    "short": "战场奖励周",
    "type": "奖励周",
    "game": "wow",
    "start": "2026-10-15",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-10-23",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-10-22",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/563-battleground-bonus-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-10-15 — 2026-10-22 05:00",
    "deadlineLabel": "10/22 05:00",
    "desc": "活动期间随机战场提供额外荣誉。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-10-13T08:00:00-07:00",
      "endLocal": "2026-10-20T07:00:00-07:00",
      "startBeijing": "2026-10-13T23:00:00+08:00",
      "endBeijing": "2026-10-20T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-10-22"
  },
  {
    "id": "wow-us-delves-20261022",
    "name": "地下堡奖励周",
    "short": "地下堡奖励周",
    "type": "奖励周",
    "game": "wow",
    "start": "2026-10-22",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-10-30",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-10-29",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/1559-delves-bonus-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-10-22 — 2026-10-29 05:00",
    "deadlineLabel": "10/29 05:00",
    "desc": "本期地下堡提供额外奖励，具体加成见游戏内事件说明。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-10-20T08:00:00-07:00",
      "endLocal": "2026-10-27T07:00:00-07:00",
      "startBeijing": "2026-10-20T23:00:00+08:00",
      "endBeijing": "2026-10-27T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-10-29"
  },
  {
    "id": "wow-us-wod-20261029",
    "name": "德拉诺之王 · 时光漫游",
    "short": "德拉诺之王漫游",
    "type": "时光漫游",
    "game": "wow",
    "start": "2026-10-29",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-11-06",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-11-05",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/1056-timewalking-dungeon-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-10-29 — 2026-11-05 05:00",
    "deadlineLabel": "11/05 05:00",
    "desc": "重访德拉诺之王地下城，参与本期时光漫游。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-10-27T08:00:00-07:00",
      "endLocal": "2026-11-03T07:00:00-08:00",
      "startBeijing": "2026-10-27T23:00:00+08:00",
      "endBeijing": "2026-11-03T23:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-11-05"
  },
  {
    "id": "wow-us-dungeons-20261105",
    "name": "至暗之夜地下城奖励周",
    "short": "至暗之夜地下城奖励周",
    "type": "奖励周",
    "game": "wow",
    "start": "2026-11-05",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-11-13",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-11-12",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/1802-midnight-dungeon-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-11-05 — 2026-11-12 05:00",
    "deadlineLabel": "11/12 05:00",
    "desc": "至暗之夜地下城最终首领提供额外掉落物品。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-11-03T07:00:00-08:00",
      "endLocal": "2026-11-10T06:00:00-08:00",
      "startBeijing": "2026-11-03T23:00:00+08:00",
      "endBeijing": "2026-11-10T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-11-12"
  },
  {
    "id": "wow-us-arena-20261112",
    "name": "竞技场练习赛奖励周",
    "short": "竞技场练习赛奖励周",
    "type": "奖励周",
    "game": "wow",
    "start": "2026-11-12",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-11-20",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-11-19",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/561-arena-skirmish-bonus-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-11-12 — 2026-11-19 05:00",
    "deadlineLabel": "11/19 05:00",
    "desc": "参与本期竞技场练习赛奖励事件；加成及任务见游戏内。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-11-10T07:00:00-08:00",
      "endLocal": "2026-11-17T06:00:00-08:00",
      "startBeijing": "2026-11-10T23:00:00+08:00",
      "endBeijing": "2026-11-17T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-11-19"
  },
  {
    "id": "wow-us-legion-20261119",
    "name": "军团再临 · 时光漫游",
    "short": "军团再临漫游",
    "type": "时光漫游",
    "game": "wow",
    "start": "2026-11-19",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-11-27",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-11-26",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/1263-timewalking-dungeon-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-11-19 — 2026-11-26 05:00",
    "deadlineLabel": "11/26 05:00",
    "desc": "重访军团再临地下城，参与本期时光漫游。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-11-17T07:00:00-08:00",
      "endLocal": "2026-11-24T06:00:00-08:00",
      "startBeijing": "2026-11-17T23:00:00+08:00",
      "endBeijing": "2026-11-24T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-11-26"
  },
  {
    "id": "wow-us-wq-20261126",
    "name": "世界任务奖励周",
    "short": "世界任务奖励周",
    "type": "奖励周",
    "game": "wow",
    "start": "2026-11-26",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-12-04",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-12-03",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/592-world-quest-bonus-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-11-26 — 2026-12-03 05:00",
    "deadlineLabel": "12/03 05:00",
    "desc": "完成世界任务获取本期额外奖励；具体声望加成和任务见游戏内。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-11-24T07:00:00-08:00",
      "endLocal": "2026-12-01T06:00:00-08:00",
      "startBeijing": "2026-11-24T23:00:00+08:00",
      "endBeijing": "2026-12-01T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-12-03"
  },
  {
    "id": "wow-us-bfa-20261210",
    "name": "争霸艾泽拉斯 · 时光漫游",
    "short": "争霸艾泽拉斯漫游",
    "type": "时光漫游",
    "game": "wow",
    "start": "2026-12-10",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-12-18",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2026-12-17",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/1669-timewalking-dungeon-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-12-10 — 2026-12-17 05:00",
    "deadlineLabel": "12/17 05:00",
    "desc": "重访争霸艾泽拉斯地下城，参与本期时光漫游。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-12-08T07:00:00-08:00",
      "endLocal": "2026-12-15T06:00:00-08:00",
      "startBeijing": "2026-12-08T23:00:00+08:00",
      "endBeijing": "2026-12-15T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2026-12-17"
  },
  {
    "id": "wow-us-sl-20261231",
    "name": "暗影国度 · 时光漫游",
    "short": "暗影国度漫游",
    "type": "时光漫游",
    "game": "wow",
    "start": "2026-12-31",
    "startAt": null,
    "startPrecision": "day",
    "end": "2027-01-08",
    "endAt": null,
    "datePrecision": "day",
    "lastDay": "2027-01-07",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/1703-timewalking-dungeon-event",
    "crossSource": "https://www.wowdb.com/world-events/weekly/",
    "verification": "周常活动日历",
    "dateLabel": "2026-12-31 — 2027-01-07 05:00",
    "deadlineLabel": "01/07 05:00",
    "desc": "重访暗影国度地下城，参与本期时光漫游。",
    "detail": "未核实国服实际可排副本池、参与等级和周常任务奖励，不把旧版本奖励数值直接套入。",
    "rewards": "本期奖励事件奖励；数量与物品等级以国服游戏内为准",
    "condition": "解锁对应玩法并满足国服游戏内参与条件",
    "timing": "周常每周四北京时间05:00结束。",
    "usCalendar": {
      "region": "US",
      "timeZone": "America/Los_Angeles",
      "startLocal": "2026-12-29T07:00:00-08:00",
      "endLocal": "2027-01-05T06:00:00-08:00",
      "startBeijing": "2026-12-29T23:00:00+08:00",
      "endBeijing": "2027-01-05T22:00:00+08:00",
      "mapping": "US-Tuesday-to-CN-Thursday"
    },
    "weeklyResetDate": "2027-01-07"
  },
  {
    "id": "wow-us-hallows-end-2026",
    "game": "wow",
    "name": "万圣节",
    "short": "万圣节",
    "type": "节日活动",
    "start": "2026-10-19",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-11-03",
    "endAt": null,
    "lastDay": "2026-11-02",
    "datePrecision": "day",
    "confirmed": false,
    "scheduleReference": "us-calendar",
    "checked": "2026-10-14",
    "source": "https://www.wowdb.com/world-events/324-hallows-end",
    "crossSource": "https://www.wowhead.com/guide/world-events/holidays/hallows-end",
    "verification": "美服正式服节日日历 → 国服日期参考",
    "dateLabel": "10月19日 — 11月2日 · 美服日历参考",
    "deadlineLabel": "11/02 · 美服日历参考",
    "desc": "参与无头骑士、旅店糖果桶与节日任务。",
    "detail": "采用美服正式服日历公布的2026年节日日期。节日按各地区本地日历开放，不按周常统一加两天；国服起止时刻和当年奖励仍待游戏内核对。",
    "rewards": "节日货币、成就及无头骑士相关奖励；当年名单以游戏内为准",
    "condition": "满足各节日任务与节日地下城的参与条件",
    "timing": "美服日历列10月19日10:00—11月2日11:00；此条只记录节日日期参考，不把美服时刻当作国服开关时间。"
  },
  {
    "id": "wow-us-darkmoon-202611",
    "game": "wow",
    "name": "暗月马戏团 · 11月",
    "short": "11月暗月马戏团",
    "type": "月度活动",
    "start": "2026-11-01",
    "startAt": null,
    "startPrecision": "day",
    "end": "2026-11-08",
    "endAt": null,
    "lastDay": "2026-11-07",
    "datePrecision": "day",
    "confirmed": true,
    "checked": "2026-10-14",
    "source": "https://wow-achievement-plan.com/events",
    "verification": "固定月度排期",
    "dateLabel": "11月1日 — 11月7日",
    "deadlineLabel": "11/07",
    "desc": "参与暗月岛小游戏、专业任务与收藏活动。",
    "detail": "暗月马戏团每月第一个周日开始，持续一周。本期为11月1日至7日，可参与专业任务、小游戏与收藏活动。",
    "rewards": "暗月奖券、收藏和专业任务奖励",
    "condition": "前往暗月岛，满足相应任务或小游戏条件",
    "timing": "每月第一个周日开始，持续一周；本期按11月1日至7日覆盖月历。",
    "scheduleRule": "first-sunday-week"
  }
];
GAME_EVENTS.push(...WOW_US_CALENDAR_20261014);

// Weekly review 2026-10-18. Only records actually re-read receive a new check date.
const REVIEW_20261018={
  "patches": [
    {
      "id": "wow-us-mop-20261008",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-10-06T08:00:00-07:00",
        "endLocal": "2026-10-13T07:00:00-07:00",
        "startBeijing": "2026-10-06T23:00:00+08:00",
        "endBeijing": "2026-10-13T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-pet-20261015",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-10-13T08:00:00-07:00",
        "endLocal": "2026-10-20T07:00:00-07:00",
        "startBeijing": "2026-10-13T23:00:00+08:00",
        "endBeijing": "2026-10-20T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-bg-20261015",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-10-13T08:00:00-07:00",
        "endLocal": "2026-10-20T07:00:00-07:00",
        "startBeijing": "2026-10-13T23:00:00+08:00",
        "endBeijing": "2026-10-20T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-delves-20261022",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-10-20T08:00:00-07:00",
        "endLocal": "2026-10-27T07:00:00-07:00",
        "startBeijing": "2026-10-20T23:00:00+08:00",
        "endBeijing": "2026-10-27T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false,
      "desc": "地下堡与金多赞的迷宫提供额外奖励，具体加成见国服游戏内说明。",
      "detail": "WoWDB LIVE事件说明已包含地下堡与金多赞的迷宫；本次未取得国服游戏内任务奖励、加成数值与参与门槛的实证，不沿用旧版本物品等级。"
    },
    {
      "id": "wow-us-wod-20261029",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-10-27T08:00:00-07:00",
        "endLocal": "2026-11-03T07:00:00-08:00",
        "startBeijing": "2026-10-27T23:00:00+08:00",
        "endBeijing": "2026-11-03T23:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-dungeons-20261105",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-11-03T07:00:00-08:00",
        "endLocal": "2026-11-10T06:00:00-08:00",
        "startBeijing": "2026-11-03T23:00:00+08:00",
        "endBeijing": "2026-11-10T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-arena-20261112",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-11-10T07:00:00-08:00",
        "endLocal": "2026-11-17T06:00:00-08:00",
        "startBeijing": "2026-11-10T23:00:00+08:00",
        "endBeijing": "2026-11-17T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-legion-20261119",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-11-17T07:00:00-08:00",
        "endLocal": "2026-11-24T06:00:00-08:00",
        "startBeijing": "2026-11-17T23:00:00+08:00",
        "endBeijing": "2026-11-24T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-wq-20261126",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-11-24T07:00:00-08:00",
        "endLocal": "2026-12-01T06:00:00-08:00",
        "startBeijing": "2026-11-24T23:00:00+08:00",
        "endBeijing": "2026-12-01T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-bfa-20261210",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-12-08T07:00:00-08:00",
        "endLocal": "2026-12-15T06:00:00-08:00",
        "startBeijing": "2026-12-08T23:00:00+08:00",
        "endBeijing": "2026-12-15T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "wow-us-sl-20261231",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-12-29T07:00:00-08:00",
        "endLocal": "2027-01-05T06:00:00-08:00",
        "startBeijing": "2026-12-29T23:00:00+08:00",
        "endBeijing": "2027-01-05T22:00:00+08:00",
        "mapping": "US-Tuesday-to-CN-Thursday",
        "checked": "2026-10-18"
      },
      "externalActivity": false
    },
    {
      "id": "autumn",
      "checked": "2026-10-18"
    },
    {
      "id": "autumn-wishes",
      "checked": "2026-10-18"
    },
    {
      "id": "starlight-double",
      "checked": "2026-10-18"
    },
    {
      "id": "wow-adventure-handbook",
      "checked": "2026-10-18"
    },
    {
      "id": "wow-autumn-starlight-exchange",
      "checked": "2026-10-18"
    },
    {
      "id": "extra-core",
      "checked": "2026-10-18"
    },
    {
      "id": "venomstone",
      "checked": "2026-10-18"
    },
    {
      "id": "patch-1215",
      "checked": "2026-10-18",
      "source": "https://wow.blizzard.cn/news/24307306/index.html",
      "crossSource": "https://wow.blizzard.cn/news/24304162/index.html",
      "detail": "国服12.1.5已于10月15日上线。官方上线说明确认基希克斯单首领团队副本含剧情、普通、英雄和史诗难度，史诗支持15–25人弹性团队；10月2日完整更新说明另列随机团队难度。本次未核实各难度实际开放节奏及正式服首领技能，未将PTR预览升级为正式服打法。金多赞的迷宫包含九座房间，亚基入侵每小时开启、持续10分钟。",
      "desc": "12.1.5已上线：单首领团本、金多赞的迷宫、亚基入侵及季中成长开放。"
    },
    {
      "id": "wow-us-hallows-end-2026",
      "checked": "2026-10-18",
      "usCalendar": {
        "region": "US",
        "timeZone": "America/Los_Angeles",
        "startLocal": "2026-10-19T10:00:00-07:00",
        "endLocal": "2026-11-02T11:00:00-08:00",
        "startBeijing": "2026-10-20T01:00:00+08:00",
        "endBeijing": "2026-11-03T03:00:00+08:00",
        "mapping": "holiday-local-dates-no-weekly-offset",
        "checked": "2026-10-18"
      }
    },
    {
      "id": "ff14-fallguys",
      "checked": "2026-10-18",
      "official": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393660",
      "verification": "国服官方专题与公告正文核对"
    },
    {
      "id": "ff14-ff15",
      "checked": "2026-10-18",
      "detail": "从乌尔达哈现世回廊（X:8.5，Y:9.7）的琪琵·嘉奇亚处接取“黑衣青年”。往届未完成的任务可继续推进；开启“季节活动再现”后，须在活动结束前重新完成任务，才能恢复相关商店兑换资格。 本期已于10月13日22:59结束，相关兑换也在活动期间完成。",
      "timing": "本期已结束。结束当天10月13日原预计14:00—18:00维护，官网17:29已发布维护完成公告；联动官方截止为22:59。"
    },
    {
      "id": "ff14-moogle",
      "checked": "2026-10-18",
      "official": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/392697",
      "detail": "每周任务和每周小莫古挑战于周二16:00切换。兑换呜噜怪角笛需100个稀少神典石与10张票据；小莫古挑战每周给1张，活动期间一次的莫古莫古挑战给5张。票据可留到第2阶段使用，第二阶段日期待公告。 常规任务报酬自动获得；每周任务、每周小莫古挑战与莫古莫古挑战需在指南书中点击领取。8.05版本前领取指南书报酬，8.1版本更新前兑换道具，准确日期及第二阶段排期尚未公布。"
    },
    {
      "id": "ff14-monthcard-gifts",
      "checked": "2026-10-18"
    },
    {
      "id": "ff14-monthcard-offer",
      "checked": "2026-10-18"
    },
    {
      "id": "ff14-halloween",
      "checked": "2026-10-18"
    },
    {
      "id": "ff14-monthcard-lottery",
      "checked": "2026-10-18"
    },
    {
      "id": "ff14-pailifang",
      "checked": "2026-10-18"
    },
    {
      "id": "ff14-fanfest3-register",
      "checked": "2026-10-18",
      "detail": "登记窗口为10月10日14:00—10月12日14:00；抽中后的确认窗口为10月12日16:00—10月14日16:00，请在官方专题完成确认。10月31日10:00—12:00主题演讲同步进行官方线上直播，开始时间可能调整。 10月15日官方已公告门票抽选结束，现不能继续报名或确认。",
      "verification": "国服官方抽选规则与10月15日结束公告核对",
      "sources": [
        "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393963",
        "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/394274"
      ],
      "crossSource": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/394274"
    },
    {
      "id": "ff14-fanfest3-confirm",
      "checked": "2026-10-18",
      "detail": "与抽选登记主体关联，不单独计入日历或首页。官方10月15日已公告线下转播门票抽选结束；确认窗口已于10月14日16:00结束。"
    },
    {
      "id": "ff14-fanfest3-keynote",
      "checked": "2026-10-18"
    },
    {
      "id": "ff14-maintenance",
      "checked": "2026-10-18",
      "desc": "10月13日维护已完成，国服客户端更新至7.57版本。",
      "detail": "官方于10月13日17:29发布维护完成公告。原预计维护窗口为14:00—18:00，所列18:00是原计划结束时刻，并非实际开服时刻。相关活动页面、后勤补给站和道具商城当日13:00暂停服务，维护完成后陆续恢复。",
      "source": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/394157",
      "official": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393993",
      "dateLabel": "10月13日 14:00 — 18:00 · 原预计，维护已完成",
      "deadlineLabel": "10/13 18:00 · 预计（维护已完成）",
      "timing": "已完成；现存18:00仅保留原公告预计维护结束时间。",
      "verification": "国服官方维护计划与完成公告核对"
    },
    {
      "id": "ff14-gold84-draw",
      "parentEvent": "ff14-gold84-duty"
    },
    {
      "id": "end-runners",
      "checked": "2026-10-18"
    },
    {
      "id": "end-signin",
      "checked": "2026-10-18"
    },
    {
      "id": "end-sanity",
      "checked": "2026-10-18"
    },
    {
      "id": "end-monument",
      "checked": "2026-10-18"
    },
    {
      "id": "end-patch",
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "desc": "丹青渡版本已开启，开放祀的画区域与新剧情。",
      "detail": "10月15日版本更新后开放；公告计划维护06:00—12:00，实际开服可能调整，因此不设置固定开始时刻。云·终末地同日正式上线，常驻时长福利不作为限时活动截止。前瞻网页奖励已于10月15日06:00关闭，不能再领取。",
      "rewards": "版本内容开放；前瞻导览奖励已结束",
      "condition": "按主线与探索进度逐步解锁",
      "startPrecision": "version",
      "dateLabel": "10月15日版本更新后开放"
    },
    {
      "id": "end-web-fusion",
      "checked": "2026-10-18"
    },
    {
      "id": "end-npu-gift",
      "checked": "2026-10-18"
    },
    {
      "id": "end-oldcity",
      "checked": "2026-10-18"
    },
    {
      "id": "end-war-misvision",
      "checked": "2026-10-18",
      "versionRoutine": true
    },
    {
      "id": "end-yvonne-banner",
      "checked": "2026-10-18"
    },
    {
      "id": "end-art-weapon",
      "checked": "2026-10-18"
    },
    {
      "id": "end-preview-gift",
      "checked": "2026-10-18"
    },
    {
      "id": "end-bow-trial",
      "checked": "2026-10-18"
    },
    {
      "id": "end-pass-forest",
      "checked": "2026-10-18"
    },
    {
      "id": "end-snow-mail-compensation",
      "checked": "2026-10-18"
    },
    {
      "id": "ark-sea",
      "checked": "2026-10-18",
      "detail": "活动关卡于10月23日03:59关闭；后半关卡已于10月16日16:00开启。劳工配给所另至10月30日03:59，须在关卡关闭前准备兑换代币。"
    },
    {
      "id": "ark-sea-ex",
      "checked": "2026-10-18",
      "detail": "10月16日官方闪断公告确认本段开启；所有昨日海活动关卡仍于10月23日03:59关闭。本条只标解锁节点。"
    },
    {
      "id": "ark-sea-shop",
      "checked": "2026-10-18"
    },
    {
      "id": "ark-sea-banner",
      "checked": "2026-10-18",
      "detail": "标准寻访，六星克莱门莎占六星出率50%，德·托莱多/火哨合计占五星出率50%；连续150次未出UP六星后，下一位六星必为UP。专用凭证均于10月23日03:59过期；对应礼包提前于10月22日23:59停售。"
    },
    {
      "id": "ark-vector",
      "checked": "2026-10-18",
      "detail": "关卡于10月20日03:59关闭；突破里程碑奖励须另在10月23日03:59前领取。"
    },
    {
      "id": "ark-vector-reward",
      "checked": "2026-10-18"
    },
    {
      "id": "ark-directional",
      "checked": "2026-10-18"
    },
    {
      "id": "ark-resource-open",
      "checked": "2026-10-18"
    },
    {
      "id": "ark-sea-creation",
      "checked": "2026-10-18"
    },
    {
      "id": "fgo-assassin",
      "checked": "2026-10-18"
    },
    {
      "id": "fgo-assassin-tickets",
      "checked": "2026-10-18"
    },
    {
      "id": "fgo-assassin-summon",
      "checked": "2026-10-18",
      "verification": "国服官方公告正文及原图核对",
      "detail": "已读取官方原图：13种卡池同时开放，推荐13骑五星Assassin与19骑四星/三星Assassin，共32骑。各卡池召唤计数独立，不能互相继承；也可能召唤到其他职阶从者。10月22日13:59全部结束，具体每池对象以官方推荐召唤一览和游戏内详情为准。"
    },
    {
      "id": "fgo-guda-kawakami",
      "checked": "2026-10-18",
      "startPrecision": "maintenance"
    },
    {
      "id": "fgo-fop-oc3",
      "checked": "2026-10-18"
    },
    {
      "id": "fgo-fop-oc3-claim",
      "checked": "2026-10-18"
    },
    {
      "id": "fgo-fop-mainline-aid",
      "checked": "2026-10-18",
      "detail": "国服官方奏章Ⅰ/Ⅱ/Ⅲ应援公告共同确认：第1部、第2部、奏章Ⅰ—Ⅳ主线关卡AP消耗0至12月31日23:59。本条9月29日起记录已实施优惠，不是AP减免初次开启日；未把自由关卡或所有玩法列为AP0。魔力棱镜交换中，本期追加灵脉石特价1魔力棱镜/次，次数以工房库存为准。灵脉石优惠交换和道具使用均至12月31日23:59，超过期限无法使用。 10月20日19:00奏章IV应援追加10次灵脉石优惠交换，每次1魔力棱镜；仍于12月31日23:59结束交换与使用。",
      "crossSource": "https://game.bilibili.com/fgo/news.html#!news/0/1/18455"
    },
    {
      "id": "fgo-gudaguda",
      "checked": "2026-10-18",
      "startAt": null,
      "startPrecision": "maintenance",
      "dateLabel": "9月24日维护后 — 10月15日 13:59"
    },
    {
      "id": "fgo-gudaguda-shop",
      "checked": "2026-10-18",
      "startAt": null,
      "startPrecision": "maintenance",
      "dateLabel": "9月24日维护后 — 10月22日 13:59"
    },
    {
      "id": "fgo-3300-summon",
      "checked": "2026-10-18",
      "startAt": null,
      "startPrecision": "maintenance",
      "dateLabel": "10月8日维护后 — 10月22日 13:59"
    },
    {
      "id": "fgo-assassin-opening",
      "checked": "2026-10-18",
      "startAt": null,
      "startPrecision": "maintenance",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "dateLabel": "10月15日维护后开放 · 常驻",
      "desc": "Assassin职阶冠位戴冠战已在10月15日维护后常驻开放。",
      "detail": "官方已明确10月15日维护后开放，关卡没有开放期限；不把10月22日风暴罐0消耗、限时任务和登录截止误作为玩法关闭。冠位戴冠战须通关奏章序幕 Ordeal Call 0。",
      "condition": "通关「奏章序幕 Ordeal Call 0」",
      "verification": "国服官方公告（公开新闻接口正文核对）"
    },
    {
      "id": "gs-anniversary-login",
      "checked": "2026-10-18",
      "verification": "国服官方入驻账号公告 · 已读取官方签到奖励表"
    },
    {
      "id": "gs-anniversary-mail",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-anniversary-web",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-theatre-invite",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-standard-invite",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-training",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-miliastra-selection",
      "checked": "2026-10-18",
      "detail": "游玩收录奇域，积累盛会人气并投票评选20个年度奇域。玩法10月22日03:59关闭；网页独立任务延续至11月3日04:00，入口及奖励见网页活动条目。直接领取奇怪丘丘面具的独立装扮赠礼另按11月3日04:00截止提醒。"
    },
    {
      "id": "gs-miliastra-web",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-miliastra-create",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-imaginarium-oct",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-imaginarium-nov-update",
      "checked": "2026-10-18",
      "detail": "开幕角色为夜兰、爱诺、菲林斯、菲谢尔、钟离、卡齐娜；特邀角色七七、奥黛塔、薇斯纳、雅珂达。伊涅芙、爱诺、荒泷一斗、托马新增表演诀窍。官方只列11月1日更新，不推算关闭日或具体重置时刻。"
    },
    {
      "id": "gs-abyss-oct-update",
      "checked": "2026-10-18",
      "detail": "10月16日已更新。第11层全队获得60%风伤与60%冰伤；第12层上半星烁反应伤害提升75%，下半全队冰伤提升75%。骇星之月：触发超导、星超导、冰扩散、星扩散、冻结、碎冰，或造成星超导/星扩散反应伤害，可释放真实伤害冲击波，每2秒至多一次。只列开放日，未取得国服官方下一期关闭日期和具体重置时刻。"
    },
    {
      "id": "gs-miliastra-free-outfit",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-miliastra-dress-wishes",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-miliastra-battlepass",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-miliastra-shop-discount",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-miliastra-shop-return",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-tcg-forging",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-onslaught",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-onslaught-burst",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-tcg-hot-battle",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-exploration-bonus",
      "checked": "2026-10-18"
    },
    {
      "id": "gs-verdict",
      "checked": "2026-10-18",
      "verification": "国服官方入驻账号公告 · 已读取第二期速递图片排期",
      "crossSource": "https://www.taptap.cn/moment/858661606224038474"
    },
    {
      "id": "gs-wish-characters-second",
      "checked": "2026-10-18",
      "verification": "国服官方入驻账号公告 · 已读取10月13日第二期祈愿预告图",
      "crossSource": "https://www.taptap.cn/moment/859033532628993355"
    },
    {
      "id": "gs-wish-weapons-second",
      "checked": "2026-10-18",
      "verification": "国服官方入驻账号公告 · 已读取10月13日第二期祈愿预告图",
      "crossSource": "https://www.taptap.cn/moment/859033532628993355"
    }
  ],
  "additions": [
    {
      "id": "wow-infinite-party-202610",
      "game": "wow",
      "name": "无限派对 · 地上达拉然",
      "short": "上海无限派对",
      "type": "线下活动",
      "start": "2026-10-16",
      "startAt": "2026-10-16T08:30:00+08:00",
      "end": "2026-10-18",
      "endAt": "2026-10-18T17:00:00+08:00",
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://wow.blizzard.cn/news/20261003/40565_1315833.html",
      "sourceImage": "https://nie.res.netease.com/r/pic/20261003/0f969010-d6d8-4c94-aa14-155384cd34b3.png",
      "verification": "国服官方公告与已读取的长图",
      "dateLabel": "10月16日 — 10月18日（普通票每日09:30–17:00；豪华票08:30–17:00）",
      "deadlineLabel": "10/18 17:00",
      "timing": "10月16日至18日，普通票每日09:30–17:00、豪华票08:30–17:00；每日16:00停止检票。",
      "desc": "上海国家会展中心1.2馆，达拉然主题街景、互动任务与嘉宾活动；10月18日为最后一天。",
      "detail": "地点为国家会展中心（上海）1.2馆。普通票每日09:30–17:00，豪华票每日08:30–17:00；16:00停止检票。须实名购票并携带原件核验，14周岁以上方可购票，未满18周岁须现场签署安全承诺书。场内任务与礼品按当日现场规则发放，票务及剩余名额以大麦为准。",
      "rewards": "每日伴手礼、完成现场互动任务后的金币及兑换礼品，具体以票种和现场规则为准",
      "condition": "实名购票入场并满足年龄及票种条件"
    },
    {
      "id": "wow-citic-debit-launch-20261015",
      "game": "wow",
      "name": "魔兽世界 × 中信银行联名借记卡福利开放",
      "short": "联名借记卡福利",
      "type": "官网联动",
      "start": "2026-10-15",
      "startAt": null,
      "startPrecision": "day",
      "end": null,
      "endAt": null,
      "milestone": true,
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://wow.blizzard.cn/news/2610142301/index.html",
      "sourceImage": "https://nie.res.netease.com/r/pic/20261015/f6bc4e30-cc7a-4eb4-9d3c-2879255d4b5b.png",
      "verification": "国服官方公告与已读取的长图",
      "dateLabel": "10月15日起；截止日期未公布",
      "timing": "本条仅标记开放日；并非10月16日结束，官方图未列最终截止。线下申领激活实体卡为10月16–18日无限派对银行区域。",
      "desc": "申请联名借记卡并完成用卡任务，可领取30天游戏时间和正式服幻化奖励；最终截止未公布。",
      "detail": "需本人持有效证件在中信银行线下网点激活并完成用卡任务。公告图列新中信银行用户时点金融资产不少于1000元，老用户不少于10000元；“时点金融资产”的组成及用户定义以银行活动页为准。30天游戏时间同一战网账号手动追加仅可兑换一次；正式服幻化赤红领结也在奖励清单。公告没有最终申领或兑换截止，不推算活动结束日。",
      "rewards": "30天游戏时间、正式服幻化赤红领结",
      "condition": "本人申请指定联名借记卡、线下激活并满足公告用卡任务及资产条件"
    },
    {
      "id": "wow-darkmoon-202612",
      "game": "wow",
      "name": "暗月马戏团 · 12月",
      "short": "12月暗月马戏团",
      "type": "月度活动",
      "start": "2026-12-06",
      "startAt": null,
      "startPrecision": "day",
      "end": "2026-12-13",
      "endAt": null,
      "lastDay": "2026-12-12",
      "datePrecision": "day",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://wow-achievement-plan.com/events",
      "verification": "固定月度排期",
      "dateLabel": "12月6日 — 12月12日",
      "deadlineLabel": "12/12",
      "desc": "参与暗月岛小游戏、专业任务与收藏活动。",
      "detail": "暗月马戏团每月第一个周日开始，持续一周。本期按固定月度规则为12月6日至12日，可参与专业任务、小游戏与收藏活动。",
      "rewards": "暗月奖券、收藏和专业任务奖励",
      "condition": "前往暗月岛，满足相应任务或小游戏条件",
      "timing": "每月第一个周日开始，持续七个自然日；本期按12月6日至12日覆盖月历，不另设小时。",
      "scheduleRule": "first-sunday-week",
      "externalActivity": false
    },
    {
      "game": "ff14",
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://actff1.web.sdo.com/20241130_GoldTrial/#/index",
      "verification": "国服官方第85期公开配置（POST GetCurrentActive.ashx）与规则核对",
      "id": "ff14-gold85-duty",
      "name": "黄金的试炼 第85期 · 欧米茄时空狭缝·西格玛幻境3",
      "short": "黄金试炼85期",
      "type": "网页活动挑战",
      "start": "2026-10-16",
      "end": "2026-10-19",
      "startAt": "2026-10-16T13:00:00+08:00",
      "endAt": "2026-10-19T00:00:00+08:00",
      "dateLabel": "10月16日 13:00 — 10月18日 23:59:59",
      "deadlineLabel": "10/18 23:59:59",
      "desc": "以等级同步方式通关欧米茄时空狭缝·西格玛幻境3，取得第85期网页登记资格。",
      "detail": "官方当前配置确认本期为第85期，指定70级副本“欧米茄时空狭缝 西格玛幻境3”。挑战期为10月16日13:00至10月18日23:59:59；游戏内完成后通常5—30分钟同步。必须在10月22日13:00前使用对应角色到网页登记，每账号每期限一次；通关不会自动登记。登记后金碟币铜卡×2发至奖励仓库，并参与10月22日13:00起的额外奖励抽取；抽中实物者须在7天内查看并填写收货信息。下一期配置为空，不推算期次或副本。",
      "rewards": "登记后获得金碟币铜卡×2及额外奖励抽取资格",
      "condition": "正式账号，解锁70级欧米茄时空狭缝·西格玛幻境3，并在挑战期内以等级同步完成"
    },
    {
      "game": "ff14",
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://actff1.web.sdo.com/20241130_GoldTrial/#/index",
      "verification": "国服官方第85期公开配置（POST GetCurrentActive.ashx）与规则核对",
      "id": "ff14-gold85-register",
      "name": "黄金的试炼 第85期 · 网页登记",
      "short": "黄金试炼登记",
      "type": "网页领奖",
      "start": "2026-10-16",
      "end": "2026-10-22",
      "startAt": "2026-10-16T13:00:00+08:00",
      "endAt": "2026-10-22T13:00:00+08:00",
      "dateLabel": "10月16日 13:00 — 10月22日 13:00",
      "deadlineLabel": "10/22 13:00",
      "parentEvent": "ff14-gold85-duty",
      "desc": "使用已在挑战期内通关的对应角色完成网页登记。",
      "detail": "挑战于10月18日23:59:59结束，网页登记仍延续至10月22日13:00；超出登记期视为放弃本期试炼。每账号每期限登记一次，虚拟奖励发至奖励仓库。",
      "rewards": "金碟币铜卡×2及额外奖励抽取资格",
      "condition": "挑战期内完成指定副本的正式账号，使用对应角色登记"
    },
    {
      "game": "ff14",
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://actff1.web.sdo.com/20241130_GoldTrial/#/index",
      "verification": "国服官方第85期公开配置（POST GetCurrentActive.ashx）与规则核对",
      "id": "ff14-gold85-draw",
      "name": "黄金的试炼 第85期 · 幸运奖励抽取",
      "short": "黄金试炼开奖",
      "type": "开奖节点",
      "start": "2026-10-22",
      "end": null,
      "startAt": "2026-10-22T13:00:00+08:00",
      "endAt": null,
      "dateLabel": "10月22日 13:00起抽取",
      "milestone": true,
      "parentEvent": "ff14-gold85-duty",
      "desc": "系统从第85期成功登记账号中抽取额外奖励。",
      "detail": "抽取持续数分钟，官方建议开奖30分钟后查看记录。额外虚拟奖励自动发至仓库；抽中实物者须在7天内查看并填写收货信息。与挑战主体关联，不单独展示或统计。",
      "rewards": "黄金坐骑、黄金大河狸、实物及幸运奖品，按抽取结果发放",
      "condition": "第85期网页登记截止前成功登记"
    },
    {
      "game": "ff14",
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/394270",
      "verification": "国服官方10月15日公告正文与优惠券规则",
      "id": "ff14-halloween-coupons",
      "name": "守护天节 · 往年道具专属优惠券",
      "short": "守护天节赠券",
      "type": "网页福利",
      "official": "https://qu.sdo.com/personal-center?merchantId=1#giftcardindex",
      "start": "2026-10-15",
      "startAt": null,
      "startPrecision": "day",
      "end": "2026-11-03",
      "endAt": "2026-11-03T00:00:00+08:00",
      "dateLabel": "10月15日公告起 — 11月2日 24:00",
      "deadlineLabel": "11/2 24:00",
      "desc": "在官方商城兑换代码W30F，领取6张往年守护天节道具专属优惠券。",
      "detail": "通过官方商城礼品码入口使用W30F兑换6张优惠券，每张为满5000点券减1500点券，使用期限至11月2日24:00。每个用户限用，具体以商城规则为准；优惠券不适用于10月15日当日新上架道具。季节活动任务仍于11月2日22:59结束，不能将优惠券截止当成游戏内任务截止。公告只写“即日起”，没有另给发券开始时刻，故开始日仅记10月15日。",
      "rewards": "6张满5000减1500点券的往年守护天节专属优惠券",
      "condition": "在官方商城礼品码入口兑换W30F；仅限公告列明往年道具，遵守账号限用规则"
    },
    {
      "game": "ff14",
      "confirmed": true,
      "checked": "2026-10-18",
      "externalActivity": true,
      "source": "https://ff.web.sdo.com/web8/index.html#/newstab/newscont/393346",
      "verification": "国服官方预售公告正文核对",
      "id": "ff14-fanfest3-merch-presale",
      "name": "Fan Festival 2026 第三站 · 进口周边预售",
      "short": "粉丝节周边预售",
      "type": "官方周边预售",
      "official": "https://qu.sdo.com/surround-shop?merchantId=1",
      "start": "2026-09-22",
      "end": "2026-11-30",
      "startAt": "2026-09-22T14:00:00+08:00",
      "endAt": "2026-11-30T00:00:00+08:00",
      "dateLabel": "9月22日 14:00 — 11月29日 23:59",
      "deadlineLabel": "11/29 23:59",
      "desc": "第三站进口周边在官方周边商城限量预售。",
      "detail": "官方公告预售时间为9月22日14:00至11月29日23:59，数量有限；预计12月下旬发货，发货时间不是预售截止。具体商品、库存和订单条件以官方商城为准。",
      "rewards": "按订单购买的进口周边商品",
      "condition": "通过官方周边商城下单，按商品库存及预售规则购买"
    },
    {
      "game": "ff14",
      "id": "ff14-moogle-guide-claim",
      "name": "莫古莫古★大收集 · 指南书奖励领取",
      "short": "指南书奖励领取",
      "type": "领奖",
      "parentEvent": "ff14-moogle",
      "start": "2026-09-09",
      "startAt": "2026-09-09T16:00:00+08:00",
      "end": null,
      "endAt": null,
      "confirmed": false,
      "checked": "2026-10-18",
      "externalActivity": false,
      "source": "https://actff1.web.sdo.com/project/20260826mogmog/0by196dc8ija/index.html",
      "verification": "国服官方专题，具体关闭日期待公告",
      "dateLabel": "8.05版本前，具体日期待公告",
      "desc": "指南书任务报酬须在8.05版本前领取。",
      "detail": "官方专题只给出“8.05版本前”，准确更新日与时刻未公布，不能套用10月19日活动结束。",
      "rewards": "指南书任务报酬",
      "condition": "符合对应指南书任务完成条件"
    },
    {
      "game": "ff14",
      "id": "ff14-moogle-exchange",
      "name": "莫古莫古★大收集 · 旅行莫古力道具兑换",
      "short": "旅行莫古力道具兑换",
      "type": "兑换",
      "parentEvent": "ff14-moogle",
      "start": "2026-09-09",
      "startAt": "2026-09-09T16:00:00+08:00",
      "end": null,
      "endAt": null,
      "confirmed": false,
      "checked": "2026-10-18",
      "externalActivity": false,
      "source": "https://actff1.web.sdo.com/project/20260826mogmog/0by196dc8ija/index.html",
      "verification": "国服官方专题，具体关闭日期待公告",
      "dateLabel": "8.1版本更新前，具体日期待公告",
      "desc": "可在8.1版本更新前兑换道具。",
      "detail": "官方专题只给出“8.1版本更新前”，准确日期与时刻未公布，不能套用10月19日活动结束。",
      "rewards": "旅行莫古力兑换道具",
      "condition": "持有对应稀少神典石及所需交换票据"
    },
    {
      "game": "endfield",
      "id": "end-si-banner",
      "name": "万物更新 · 特许寻访",
      "short": "祀特许寻访",
      "type": "寻访",
      "startAt": null,
      "endAt": "2026-11-05T12:00:00+08:00",
      "start": "2026-10-15",
      "end": "2026-11-05",
      "desc": "祀获取概率提升。",
      "detail": "30次寻访所赠加急招募仅本期有效，不继承；60次奖励的寻访情报书在下一次特许寻访开启后转为专用凭证，该凭证随对应寻访结束失效。配额兑换所同期特惠可兑换万物有灵寻访凭证×5。",
      "rewards": "概率提升：6星干员祀",
      "condition": "完成第一章进程Ⅰ主线任务「基地解围」",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/8548",
      "official": "https://endfield.hypergryph.com/news/8548",
      "verification": "国服官方公告",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "2026-10-15 版本更新后 — 11月5日 11:59",
      "deadlineLabel": "11月5日 11:59"
    },
    {
      "game": "endfield",
      "id": "end-si-trial",
      "name": "作战演练 · 祀",
      "short": "祀试用演练",
      "type": "干员试用",
      "startAt": null,
      "endAt": "2026-11-05T12:00:00+08:00",
      "start": "2026-10-15",
      "end": "2026-11-05",
      "desc": "使用包含祀的固定试用队伍完成指定关卡。",
      "detail": "武库防具箱含适配试用干员的特殊满精锻60级套组装备；试用活动与万物更新寻访同期开放。",
      "rewards": "100嵌晶玉、武库防具箱、存续的痕迹等",
      "condition": "解锁活动中心，并完成祀的指定试用关卡",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/8548",
      "official": "https://endfield.hypergryph.com/news/8548",
      "verification": "国服官方公告",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "2026-10-15 版本更新后 — 11月5日 11:59",
      "deadlineLabel": "11月5日 11:59"
    },
    {
      "game": "endfield",
      "id": "end-jade-weapon",
      "name": "篆玉申领",
      "short": "玉中身申领",
      "type": "武器申领",
      "startAt": null,
      "endAt": null,
      "start": "2026-10-15",
      "end": null,
      "desc": "玉中身（双手剑）获取概率提升。",
      "detail": "自万物更新起，经过3次特许寻访后关闭。官方仅公布相对寻访次数，未给出具体日期，不换算为版本维护日。申领奖励计数于本申领关闭时清零。",
      "rewards": "概率提升：6星武器玉中身",
      "condition": "完成第一章进程Ⅰ主线任务「基地解围」",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/7212",
      "official": "https://endfield.hypergryph.com/news/7212",
      "verification": "国服官方公告",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "10月15日版本更新后 — 3次特许寻访后结束 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-tangtang-banner",
      "name": "祖泉的新流 · 重构寻访#1",
      "short": "汤汤重构寻访",
      "type": "寻访",
      "startAt": "2026-10-29T12:00:00+08:00",
      "endAt": "2026-11-19T12:00:00+08:00",
      "start": "2026-10-29",
      "end": "2026-11-19",
      "desc": "汤汤获取概率提升。",
      "detail": "重构寻访为独立寻访类型，不套用特许寻访奖励计数规则。",
      "rewards": "概率提升：6星干员汤汤",
      "condition": "解锁干员寻访；详细规则以游戏内重构寻访说明为准",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-10-29 12:00 — 11月19日 11:59",
      "deadlineLabel": "11月19日 11:59"
    },
    {
      "game": "endfield",
      "id": "end-grass-weapon",
      "name": "细枝申领 · 重构申领#1",
      "short": "落草重构申领",
      "type": "武器申领",
      "startAt": "2026-10-29T12:00:00+08:00",
      "endAt": "2026-11-19T12:00:00+08:00",
      "start": "2026-10-29",
      "end": "2026-11-19",
      "desc": "落草（手铳）获取概率提升。",
      "detail": "此为重构申领，不将特许武库申领的关闭或计数规则套用于本期。",
      "rewards": "概率提升：6星武器落草",
      "condition": "解锁武库申领；具体次数奖励见游戏内",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-10-29 12:00 — 11月19日 11:59",
      "deadlineLabel": "11月19日 11:59"
    },
    {
      "game": "endfield",
      "id": "end-minghe-banner",
      "name": "烟火邀星河 · 特许寻访",
      "short": "明河特许寻访",
      "type": "寻访",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-05",
      "end": null,
      "desc": "明河获取概率提升。",
      "detail": "截止写为版本更新维护前；下次维护日期尚未公告，不猜测日期或时刻。同期集成配额交易新增星河共我寻访凭证×5特惠兑换。",
      "rewards": "概率提升：6星干员明河",
      "condition": "解锁干员寻访，具体开放条件见游戏内",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-11-05 12:00 — 下次版本维护前 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-minghe-trial",
      "name": "作战演练 · 明河",
      "short": "明河试用演练",
      "type": "干员试用",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-05",
      "end": null,
      "desc": "使用包含明河的固定试用队伍完成指定关卡。",
      "detail": "与烟火邀星河特许寻访同期开放；截止为下次版本维护前，日期待公告。武库防具箱含适配干员的满精锻60级套组装备。",
      "rewards": "100嵌晶玉、武库防具箱、存续的痕迹等",
      "condition": "解锁活动中心并完成明河指定试用关卡",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-11-05 12:00 — 下次版本维护前 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-moon-weapon",
      "name": "月映申领",
      "short": "唤月申领",
      "type": "武器申领",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-05",
      "end": null,
      "desc": "唤月（单手剑）获取概率提升。",
      "detail": "自烟火邀星河起，经过3次特许寻访后结束；只有相对期数，未公布日历日期。",
      "rewards": "概率提升：6星武器唤月",
      "condition": "解锁武库申领，具体条件见游戏内",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "11月5日 12:00 — 3次特许寻访后结束 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-ghost-weapon",
      "name": "幽寒申领",
      "short": "寒夜幽影申领",
      "type": "武器申领",
      "startAt": null,
      "endAt": null,
      "start": "2026-09-02",
      "end": null,
      "desc": "寒夜幽影（施术单元）获取概率提升。",
      "detail": "旧版公告明确自冬猎起，经过3次特许寻访后结束，并未写10月15日关闭；不将其他上期活动维护截止套用于此武器申领。具体结束日期仍待公告。",
      "rewards": "概率提升：6星武器寒夜幽影",
      "condition": "解锁武库申领，具体条件见游戏内",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/2653",
      "official": "https://endfield.hypergryph.com/news/2653",
      "verification": "国服官方公告",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "9月2日版本更新后 — 自冬猎起3次特许寻访后结束 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-inn",
      "name": "烟火生缘",
      "short": "烟火生缘",
      "type": "趣味活动",
      "startAt": null,
      "endAt": null,
      "start": "2026-10-15",
      "end": null,
      "desc": "经营缘缘庄客栈，完成经营任务与里程目标。",
      "detail": "10月22日04:00更新活动内容。限时经营任务及其奖励在下次版本维护前关闭；结束后仍可经营客栈并获取经营里程阶段奖励，勿混同。下次维护日期待公告。",
      "rewards": "1000嵌晶玉、存续的痕迹等",
      "condition": "前往武陵「祀的画」并解锁缘缘庄经营",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "2026-10-15 版本更新后 — 下次版本维护前 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-si-signin",
      "name": "万物有灵 · 七日签到",
      "short": "万物有灵签到",
      "type": "签到",
      "startAt": null,
      "endAt": "2026-11-05T12:00:00+08:00",
      "start": "2026-10-15",
      "end": "2026-11-05",
      "desc": "活动期间累计签到7日。",
      "detail": "签到期与万物更新寻访同期结束；专用凭证的使用范围以该寻访说明为准，请及时领取使用。",
      "rewards": "万物有灵寻访凭证×5等",
      "condition": "在活动期内累计签到7日",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/8548",
      "official": "https://endfield.hypergryph.com/news/8548",
      "verification": "国服官方公告",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "2026-10-15 版本更新后 — 11月5日 11:59",
      "deadlineLabel": "11月5日 11:59"
    },
    {
      "game": "endfield",
      "id": "end-ink",
      "name": "墨分诸彩",
      "short": "墨分诸彩",
      "type": "引入活动",
      "startAt": null,
      "endAt": "2026-11-05T12:00:00+08:00",
      "start": "2026-10-15",
      "end": "2026-11-05",
      "desc": "在祀的画区域完成指定任务。",
      "detail": "公告截止为11月5日12:00，与同期签到/寻访公告写明的11:59分别记录。",
      "rewards": "1200嵌晶玉、存续的痕迹",
      "condition": "前往武陵「祀的画」并解锁指定任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "2026-10-15 版本更新后 — 11月5日 12:00",
      "deadlineLabel": "11月5日 12:00"
    },
    {
      "game": "endfield",
      "id": "end-photo",
      "name": "卡莉的芳菲童话",
      "short": "芳菲童话拍照",
      "type": "拍照活动",
      "startAt": "2026-10-22T12:00:00+08:00",
      "endAt": "2026-11-05T04:00:00+08:00",
      "start": "2026-10-22",
      "end": "2026-11-05",
      "desc": "完成指定拍照任务。",
      "detail": "独立固定截止，不随下一版本维护时间调整。",
      "rewards": "1500嵌晶玉、卡莉的芳菲集头像框、存续的痕迹等",
      "condition": "解锁对应活动、玩法或区域；详细前置见游戏内",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-10-22 12:00 — 2026-11-05 04:00"
    },
    {
      "game": "endfield",
      "id": "end-crisis-prep",
      "name": "危机筹备",
      "short": "危机筹备",
      "type": "限时福利",
      "startAt": "2026-10-29T04:00:00+08:00",
      "endAt": "2026-11-05T04:00:00+08:00",
      "start": "2026-10-29",
      "end": "2026-11-05",
      "desc": "每日完成指定筹备任务。",
      "detail": "每日任务与奖励请在活动期内完成领取，11月5日04:00关闭。",
      "rewards": "理智消耗许可、应急理智加强剂、武陵精锻助剂、冷却脂",
      "condition": "每日完成活动指定任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-10-29 04:00 — 2026-11-05 04:00"
    },
    {
      "game": "endfield",
      "id": "end-martial",
      "name": "百趣演武",
      "short": "百趣演武",
      "type": "挑战",
      "startAt": "2026-10-29T12:00:00+08:00",
      "endAt": "2026-11-19T04:00:00+08:00",
      "start": "2026-10-29",
      "end": "2026-11-19",
      "desc": "完成挑战积累演武积分，领取历程奖励。",
      "detail": "11月11日04:00更新活动内容；达到演武历程各档目标后领取对应奖励。",
      "rewards": "1200嵌晶玉、存续的痕迹等",
      "condition": "解锁对应活动、玩法或区域；详细前置见游戏内",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-10-29 12:00 — 2026-11-19 04:00"
    },
    {
      "game": "endfield",
      "id": "end-web-cinema",
      "name": "予众魂的新光影",
      "short": "新光影网页",
      "type": "网页活动",
      "startAt": "2026-10-31T12:00:00+08:00",
      "endAt": "2026-11-14T04:00:00+08:00",
      "start": "2026-10-31",
      "end": "2026-11-14",
      "desc": "在网页搭配演员与道具拍摄故事、解锁结局。",
      "detail": "实际参与在网页完成，属于游戏外活动；11月14日04:00关闭。",
      "rewards": "300嵌晶玉、折金票",
      "condition": "前往活动网页，登录账号并完成指定故事任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": true,
      "dateLabel": "2026-10-31 12:00 — 2026-11-14 04:00"
    },
    {
      "game": "endfield",
      "id": "end-guiye",
      "name": "归野 · 叙事活动开放",
      "short": "归野开放",
      "type": "内容开放",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-05",
      "end": null,
      "desc": "支线归野与叙事活动页面开放。",
      "detail": "活动页面展示至下次版本维护前；页面下线后仍可在任务中体验支线并获得对应奖励，因此这里只标开放节点，不制造奖励截止。",
      "rewards": "600嵌晶玉、初级认知载体等",
      "condition": "满足支线「归野」任务参与条件",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "11月5日 12:00开放 · 支线及任务奖励后续仍可取得",
      "milestone": true
    },
    {
      "game": "endfield",
      "id": "end-minghe-signin",
      "name": "星河共我 · 七日签到",
      "short": "星河共我签到",
      "type": "签到",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-05",
      "end": null,
      "desc": "活动期间累计签到7日。",
      "detail": "截止为下次版本更新维护前，下次维护日期待公告；不根据版本周期推算。",
      "rewards": "星河共我寻访凭证×5等",
      "condition": "在活动期内累计签到7日",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-11-05 12:00 — 下次版本维护前 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-cc-blue",
      "name": "危机合约 · 浸蓝测试作战",
      "short": "浸蓝测试作战",
      "type": "挑战",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-05",
      "end": null,
      "desc": "自选指标组合完成战斗挑战与活动任务。",
      "detail": "11月12日12:00更新内容。挑战结束于下次版本维护前，维护日期待公告。机密圣所兑换独立开放至12月3日04:00，可兑换2000嵌晶玉、除危记号贴纸、高阶培养自选箱Ⅱ等；兑换截止不等于关卡截止。",
      "rewards": "白刃的奖章头像、危机响应头像框、晶化硬币·浸蓝",
      "condition": "解锁危机合约活动并完成对应挑战和任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-11-05 12:00 — 下次版本维护前 · 日期待公告"
    },
    {
      "game": "endfield",
      "id": "end-cc-blue-shop",
      "name": "浸蓝测试作战 · 机密圣所兑换",
      "short": "浸蓝商店兑换",
      "type": "关联兑换",
      "startAt": "2026-11-05T12:00:00+08:00",
      "endAt": "2026-12-03T04:00:00+08:00",
      "start": "2026-11-05",
      "end": "2026-12-03",
      "desc": "使用晶化硬币·浸蓝兑换物资。",
      "detail": "兑换期与挑战期不同；关联主体活动，仅在主体详情提醒，不单独显示或计数。",
      "rewards": "2000嵌晶玉、除危记号贴纸、高阶培养自选箱Ⅱ等",
      "condition": "持有晶化硬币·浸蓝",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-11-05 12:00 — 2026-12-03 04:00",
      "parentEvent": "end-cc-blue"
    },
    {
      "game": "endfield",
      "id": "end-sanity-nov",
      "name": "理智补给 · 11月",
      "short": "11月理智补给",
      "type": "日常福利",
      "startAt": "2026-11-19T04:00:00+08:00",
      "endAt": "2026-11-26T04:00:00+08:00",
      "start": "2026-11-19",
      "end": "2026-11-26",
      "desc": "每日完成指定任务领取理智补给。",
      "detail": "公告为独立固定时段，不将11月26日视为版本维护日期。",
      "rewards": "理智消耗许可、应急理智加强剂",
      "condition": "完成每日指定任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-11-19 04:00 — 2026-11-26 04:00"
    },
    {
      "game": "endfield",
      "id": "end-monument-forest",
      "name": "丰碑留名 · 魇林",
      "short": "魇林限时挑战",
      "type": "挑战",
      "startAt": "2026-10-22T12:00:00+08:00",
      "endAt": "2026-11-05T04:00:00+08:00",
      "start": "2026-10-22",
      "end": "2026-11-05",
      "desc": "完成影拓丰碑深林呓语对应挑战。",
      "detail": "新系列有4个关卡。这里的截止仅限丰碑留名活动，常驻关卡及常驻首通奖励不随活动关闭。",
      "rewards": "1200嵌晶玉、高阶培养自选箱Ⅱ等",
      "condition": "解锁影拓丰碑「深林呓语」系列并完成对应挑战",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "2026-10-22 12:00 — 2026-11-05 04:00"
    },
    {
      "game": "endfield",
      "id": "end-spaces-ink",
      "name": "密境行者 · 画外遗光开放",
      "short": "画外遗光开放",
      "type": "内容开放",
      "startAt": "2026-11-12T12:00:00+08:00",
      "endAt": null,
      "start": "2026-11-12",
      "end": null,
      "desc": "新空间组画外遗光分两批开放。",
      "detail": "11月12日12:00先开3个协议空间，11月19日04:00再开3个。公告没有关闭日期，仅列内容开放节点。",
      "rewards": "1200嵌晶玉、存续的痕迹等",
      "condition": "解锁密境行者对应空间组",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://endfield.hypergryph.com/news/6094",
      "official": "https://endfield.hypergryph.com/news/6094",
      "verification": "国服官方版本更新说明",
      "externalActivity": false,
      "dateLabel": "11月12日 12:00首批开放 · 11月19日04:00追加",
      "milestone": true
    },
    {
      "game": "endfield",
      "id": "end-creator-taptap",
      "name": "丹青渡 · TapTap创作征集",
      "short": "TapTap创作征集",
      "type": "站外投稿",
      "startAt": null,
      "endAt": "2026-11-26T00:00:00+08:00",
      "start": "2026-10-15",
      "end": "2026-11-26",
      "desc": "带终末地丹青渡话题投稿原创作品。",
      "detail": "投稿截至11月25日23:59。获奖名单在结束后30个工作日内更新；道具/实物获奖者须在收到站内信后10个自然日内登记信息，按通知执行，不另猜统一登记日期。",
      "rewards": "现金、嵌晶玉、周边套组；最高档648元＋5000嵌晶玉等",
      "condition": "按活动要求参与话题，原创图文至少1图，视频时长须大于15秒",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/859392463293382768?group_id=323017",
      "official": "https://endfield.hypergryph.com/news/9326",
      "verification": "官网链接的TapTap官方合作活动公告",
      "externalActivity": true,
      "dateLabel": "2026-10-15 — 11月25日 23:59",
      "deadlineLabel": "11月25日 23:59",
      "startPrecision": "day"
    },
    {
      "game": "endfield",
      "id": "end-creator-zhihu",
      "name": "丹青渡 · 知乎创作激励",
      "short": "知乎创作激励",
      "type": "站外投稿",
      "startAt": null,
      "endAt": null,
      "start": "2026-10-15",
      "end": "2026-11-26",
      "desc": "参与终末地话题提问、原创回答与互动。",
      "detail": "已实际读取合作活动图片：活动10月15日至11月25日，未列活动关闭小时，按日期展示。规则另列积分在11月25日23:59失效，请此前兑换；评选奖收到信息后3个工作日内反馈UID。",
      "rewards": "活动积分兑换游戏道具及周边，回答榜最高5000嵌晶玉",
      "condition": "按页面要求完成原创中文回答；评选回答长度不少于500字",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.zhihu.com/parker/campaign/2092990271961166464",
      "official": "https://endfield.hypergryph.com/news/9326",
      "verification": "官网链接的知乎合作活动 · 已读取规则图片",
      "externalActivity": true,
      "dateLabel": "10月15日 — 11月25日 · 活动按日期公布",
      "startPrecision": "day",
      "datePrecision": "day",
      "lastDay": "2026-11-25"
    },
    {
      "game": "arknights",
      "id": "ark-library-checkin",
      "name": "恒远津梁 · 国家图书馆联动签到",
      "short": "恒远津梁签到",
      "type": "签到",
      "startAt": "2026-10-16T16:00:00+08:00",
      "endAt": "2026-10-30T04:00:00+08:00",
      "start": "2026-10-16",
      "end": "2026-10-30",
      "desc": "活动内累计签到3日，领取联动家具。",
      "detail": "游戏内签到；联动时装、礼包的售卖截止不同，至11月6日03:59。",
      "rewards": "绒毛读书伴侣等家具",
      "condition": "活动期间在游戏内累计签到3日",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/1454.html",
      "official": "https://ak.hypergryph.com/news/1454.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月16日 16:00 — 10月30日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-library-shop",
      "name": "恒远津梁 · 联动时装与博览群书包",
      "short": "国家图书馆限定商城",
      "type": "限时商城",
      "startAt": "2026-10-16T16:00:00+08:00",
      "endAt": "2026-11-06T04:00:00+08:00",
      "start": "2026-10-16",
      "end": "2026-11-06",
      "desc": "国家图书馆合作时装及头像礼包限时售卖。",
      "detail": "联动时装不可用时装自选凭证兑换；全部在游戏内采购中心或时装商店购买。",
      "rewards": "黍/烛煌/琳琅诗怀雅合作时装；礼包含合成玉800及3款头像",
      "condition": "按游戏内价格购买",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/1454.html",
      "official": "https://ak.hypergryph.com/news/1454.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月16日 16:00 — 11月6日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-dahuang-qinghe-return",
      "name": "大荒青禾 · 主题组合包返场",
      "short": "大荒青禾返场",
      "type": "限时商城",
      "startAt": "2026-10-16T16:00:00+08:00",
      "endAt": "2026-11-06T04:00:00+08:00",
      "start": "2026-10-16",
      "end": "2026-11-06",
      "desc": "大荒界面与青穰场景组合包限时返场。",
      "detail": "本次返场不再享受首次上架优惠。",
      "rewards": "大荒界面主题、青穰主题场景",
      "condition": "按游戏内价格购买",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/1454.html",
      "official": "https://ak.hypergryph.com/news/1454.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月16日 16:00 — 11月6日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-outfits-20261024",
      "name": "复刻时装与罗德岛风尚回顾",
      "short": "10月复刻时装",
      "type": "限时商城",
      "startAt": "2026-10-24T04:00:00+08:00",
      "endAt": "2026-11-21T04:00:00+08:00",
      "start": "2026-10-24",
      "end": "2026-11-21",
      "desc": "多款时装复刻及当期风尚回顾限时开放。",
      "detail": "复刻范围包含光耀之途、追悼、无序的谦卑等；风尚回顾含沉思之庭、倾听等，完整清单见官方公告。",
      "rewards": "指定复刻时装，可按游戏内售价购买",
      "condition": "进入时装商店，按各时装售价购买",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/1454.html",
      "official": "https://ak.hypergryph.com/news/1454.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月24日 04:00 — 11月21日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-annihilation-graystone",
      "name": "剿灭委托 · 灰石剧场",
      "short": "灰石剧场",
      "type": "挑战轮换",
      "startAt": "2026-10-26T04:00:00+08:00",
      "endAt": "2027-01-25T04:00:00+08:00",
      "start": "2026-10-26",
      "end": "2027-01-25",
      "desc": "新增剿灭委托替换默祷圣祠。",
      "detail": "默祷圣祠关闭后收录进假定作战目标；此为已公布剿灭委托窗口，不推算下一轮关卡。",
      "rewards": "剿灭作战结算奖励，以游戏内规则为准",
      "condition": "通关主线2-8",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/1454.html",
      "official": "https://ak.hypergryph.com/news/1454.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月26日 04:00 — 2027年1月25日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-thanks-preview-2026",
      "name": "2026感谢庆典 · 前瞻特别直播",
      "short": "感谢庆典前瞻",
      "type": "直播",
      "startAt": "2026-10-24T19:30:00+08:00",
      "endAt": null,
      "start": "2026-10-24",
      "end": null,
      "desc": "官方前瞻介绍感谢庆典、新SideStory及限定寻访。",
      "detail": "可在哔哩哔哩直播间5555734等官方渠道观看；仅公布直播开始时刻，未公布结束或新活动完整排期。",
      "rewards": "后续活动情报；未公布观看奖励",
      "condition": "在官方直播平台观看",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/0799",
      "official": "https://ak.hypergryph.com/news/0799",
      "verification": "国服官方公告",
      "externalActivity": true,
      "milestone": true,
      "dateLabel": "10月24日 19:30 开始；结束时刻未公告"
    },
    {
      "game": "arknights",
      "id": "ark-comms70-gift",
      "name": "制作组通讯70 · 邮件奖励",
      "short": "通讯70邮件",
      "type": "独立领奖",
      "startAt": "2026-10-17T17:00:00+08:00",
      "endAt": "2026-10-24T17:00:00+08:00",
      "start": "2026-10-17",
      "end": "2026-10-24",
      "desc": "通讯70奖励通过邮件发放，领取有效期7日。",
      "detail": "10月17日17:00发放，按官方7日有效期对应10月24日17:00；具体以邮箱所示剩余时长为准。此为独立通讯福利，非版本维护补偿。",
      "rewards": "合成玉200、聚酸酯组5",
      "condition": "10月17日17:00前注册并创建角色",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/0799",
      "official": "https://ak.hypergryph.com/news/0799",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月17日 17:00发放 · 邮件领取有效期7日",
      "deadlineLabel": "10月24日 17:00（按发放后7日）"
    },
    {
      "game": "arknights",
      "id": "ark-standard-20261008",
      "name": "常驻标准寻访 · 左乐/斥罪",
      "short": "左乐·斥罪UP",
      "type": "寻访",
      "startAt": "2026-10-08T04:00:00+08:00",
      "endAt": "2026-10-22T04:00:00+08:00",
      "start": "2026-10-08",
      "end": "2026-10-22",
      "desc": "当期标准寻访概率提升。",
      "detail": "TapTap官方栏原帖；斥罪、和弦可在本期高级凭证区兑换。",
      "rewards": "左乐/斥罪；五星寒檀/和弦/聆音概率提升",
      "condition": "使用标准寻访道具，兑换须持有相应凭证",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/856135623801572080",
      "official": "https://www.taptap.cn/moment/856135623801572080",
      "verification": "国服官方账号公告（TapTap官方栏）",
      "externalActivity": false,
      "dateLabel": "10月8日 04:00 — 10月22日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-classic-20261015",
      "name": "中坚寻访 · 棘刺/凯尔希",
      "short": "棘刺·凯尔希UP",
      "type": "寻访",
      "startAt": "2026-10-15T04:00:00+08:00",
      "endAt": "2026-10-29T04:00:00+08:00",
      "start": "2026-10-15",
      "end": "2026-10-29",
      "desc": "当期中坚寻访概率提升。",
      "detail": "TapTap官方栏原帖；棘刺、灰喉可在本期高级凭证或通用凭证区兑换。",
      "rewards": "棘刺/凯尔希；五星灰喉/诗怀雅/四月概率提升",
      "condition": "使用中坚寻访道具，兑换须持有相应凭证",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/859523733377781690",
      "official": "https://www.taptap.cn/moment/859523733377781690",
      "verification": "国服官方账号公告（TapTap官方栏）",
      "externalActivity": false,
      "dateLabel": "10月15日 04:00 — 10月29日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-standard-20261022-node",
      "name": "常驻标准寻访与凭证区更新",
      "short": "10月22日寻访更新",
      "type": "解锁节点",
      "startAt": "2026-10-22T04:00:00+08:00",
      "endAt": null,
      "start": "2026-10-22",
      "end": null,
      "desc": "官方已公布当期标准寻访更新节点。",
      "detail": "10月16日公告仅确认10月22日04:00更新及可兑换妮芙、波卜；未据此推算完整UP阵容或本期结束时刻。",
      "rewards": "高级凭证区可兑换妮芙、波卜，完整规则待单项公告",
      "condition": "查看游戏内当期寻访及高级凭证区",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/3020",
      "official": "https://ak.hypergryph.com/news/3020",
      "verification": "国服官方公告",
      "externalActivity": false,
      "milestone": true,
      "dateLabel": "10月22日 04:00 更新；完整寻访排期待公告"
    },
    {
      "game": "arknights",
      "id": "ark-sea-shop-limited",
      "name": "昨日海 · 时装家具与养成包",
      "short": "昨日海限时商城",
      "type": "限时商城",
      "startAt": "2026-10-09T12:00:00+08:00",
      "endAt": "2026-10-23T04:00:00+08:00",
      "start": "2026-10-09",
      "end": "2026-10-23",
      "desc": "新装、复刻时装、时装回顾展及部分主题家具限时售卖。",
      "detail": "本条同刻关闭项目含错位巡礼新装、复刻时装、时装回顾展V、商店部分港都会客室家具，以及近卫芯片/港都之礼资金箱/黑流树海特训组合。活动代币商店另至10月30日03:59。",
      "rewards": "时装、家具及礼包内养成资源，具体清单与定价见游戏",
      "condition": "按各商店或礼包规则参与",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/5101.html",
      "official": "https://ak.hypergryph.com/news/5101.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月9日 12:00 — 10月23日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-sea-banner-packs",
      "name": "海渊巡游 · 专用寻访包售卖",
      "short": "海渊巡游专用包",
      "type": "限时商城",
      "startAt": "2026-10-09T12:00:00+08:00",
      "endAt": "2026-10-23T00:00:00+08:00",
      "start": "2026-10-09",
      "end": "2026-10-23",
      "desc": "两种专用寻访礼包在寻访关池前提前停售。",
      "detail": "海渊巡游寻访包、海渊巡游寻访组合包于10月22日23:59停售；专用凭证仍须在10月23日03:59前使用，不能留到其他卡池。",
      "rewards": "对应单抽凭证2张或专用十连凭证1张",
      "condition": "按游戏内价格及限购规则购买",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/5101.html",
      "official": "https://ak.hypergryph.com/news/5101.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月9日 12:00 — 10月22日 23:59"
    },
    {
      "game": "arknights",
      "id": "ark-theatre-prologue-pack",
      "name": "剧场序幕 · 主题组合包",
      "short": "剧场序幕组合包",
      "type": "限时商城",
      "startAt": "2026-10-09T12:00:00+08:00",
      "endAt": "2026-10-30T04:00:00+08:00",
      "start": "2026-10-09",
      "end": "2026-10-30",
      "desc": "主题场景与界面主题组合包限时售卖。",
      "detail": "当期为首次上架优惠；不是昨日海代币兑换窗口。",
      "rewards": "序幕主题场景、剧目界面主题",
      "condition": "按游戏内价格购买",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/5101.html",
      "official": "https://ak.hypergryph.com/news/5101.html",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "10月9日 12:00 — 10月30日 03:59"
    },
    {
      "game": "arknights",
      "id": "ark-vector-packs",
      "name": "拟生态 · 限时组合包",
      "short": "拟生态组合包",
      "type": "限时商城",
      "startAt": "2026-09-29T16:00:00+08:00",
      "endAt": "2026-10-20T04:00:00+08:00",
      "start": "2026-09-29",
      "end": "2026-10-20",
      "desc": "定向甄选与养成类组合包限时售卖。",
      "detail": "含寻访、模组、特训、技能与资金组合包，具体内容和售价见公告；本期定向甄选寻访已于10月13日03:59结束，礼包售卖仍至10月20日03:59。",
      "rewards": "寻访凭证、源石及指定养成资源",
      "condition": "按游戏内定价和限购要求购买",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://ak.hypergryph.com/news/1455",
      "official": "https://ak.hypergryph.com/news/1455",
      "verification": "国服官方公告",
      "externalActivity": false,
      "dateLabel": "9月29日 16:00 — 10月20日 03:59"
    },
    {
      "game": "fgo",
      "id": "fgo-assassin-daily-tasks",
      "name": "Assassin应援 · 每日任务追加奖励",
      "short": "暗匿者每日任务",
      "type": "限时任务",
      "start": "2026-10-05",
      "end": "2026-10-19",
      "startAt": "2026-10-05T00:00:00+08:00",
      "endAt": "2026-10-19T00:00:00+08:00",
      "desc": "完成当日所有每日任务，领取暗匿者养成兑换券。",
      "detail": "每天00:00刷新，各日必须当天完成；每个任务奖励3张兑换券，最后一天为10月18日23:59。已完成任务领奖至10月25日23:59；兑换券交换至11月1日23:59，届时删除。",
      "rewards": "每日3张暗匿者养成兑换券，可选暗阶银棋、金像及三类技能石",
      "condition": "在对应日期完成全部每日任务；已解锁每日任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18411",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18411",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "dateLabel": "10月5日 00:00 — 10月18日 23:59",
      "timing": "任务完成至10月18日23:59；领取至10月25日23:59；兑换券使用至11月1日23:59。"
    },
    {
      "game": "fgo",
      "id": "fgo-assassin-daily-claim",
      "name": "Assassin应援 · 每日追加任务领奖",
      "short": "暗匿者任务领奖",
      "type": "领奖",
      "start": "2026-10-05",
      "end": "2026-10-26",
      "startAt": "2026-10-05T00:00:00+08:00",
      "endAt": "2026-10-26T00:00:00+08:00",
      "desc": "领取已完成的每日追加任务奖励。",
      "detail": "任务必须在10月5日至18日各对应日期完成；这里只保留已完成任务的领取期。",
      "rewards": "暗匿者养成兑换券",
      "condition": "已完成对应每日追加任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18411",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18411",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "parentEvent": "fgo-assassin-daily-tasks",
      "dateLabel": "10月5日 00:00 — 10月25日 23:59"
    },
    {
      "game": "fgo",
      "id": "fgo-assassin-celebration",
      "name": "冠位戴冠战：Assassin · 开幕纪念",
      "short": "Assassin开幕纪念",
      "type": "限时任务与签到",
      "start": "2026-10-15",
      "end": "2026-10-22",
      "startAt": null,
      "endAt": "2026-10-22T14:00:00+08:00",
      "desc": "选定Assassin冠位、完成限时挑战，并利用冠位钻研战风暴罐0消耗。",
      "detail": "冠位战本体常驻；限时福利至10月22日13:59。选定1骑Assassin冠位可得3圣晶石，通关任务最多18个占星茶壶；首批任务10月15日维护后—16日23:59，17、18、19、20日各当天完成，最后批次21日00:00—22日13:59，各批最多3次。任务领取至10月29日13:59，占星茶壶使用至11月30日23:59。同期累计登录7天最多7个黄金果实，首次为维护后，此后每日04:00刷新。注意自动使用风暴罐设为ON时，0消耗期间仍会使用风暴罐以获得星光之砂。永久追加任务不在本期结束时消失。",
      "rewards": "3圣晶石、最多18占星茶壶、最多7黄金果实；冠位钻研战风暴罐0消耗",
      "condition": "冠位战须通关奏章序幕 Ordeal Call 0；登录奖励须通关特异点F冬木。任务能否完成取决于主线进度及冠位选定资格。",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "startPrecision": "maintenance",
      "dateLabel": "10月15日维护后 — 10月22日 13:59",
      "timing": "限时挑战、任务及登录至10月22日13:59；已完成任务领取至10月29日13:59；占星茶壶至11月30日23:59使用。永久关卡、特殊任务继续开放。"
    },
    {
      "game": "fgo",
      "id": "fgo-assassin-celebration-claim",
      "name": "Assassin开幕纪念 · 限定任务领奖",
      "short": "Assassin开幕领奖",
      "type": "领奖",
      "start": "2026-10-15",
      "end": "2026-10-29",
      "startAt": null,
      "endAt": "2026-10-29T14:00:00+08:00",
      "desc": "领取已完成的开幕纪念限定任务奖励。",
      "detail": "完成期只到10月22日13:59；领取期比完成期多一周。",
      "rewards": "3圣晶石、最多18占星茶壶",
      "condition": "已完成对应Assassin开幕纪念限定任务",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "startPrecision": "maintenance",
      "parentEvent": "fgo-assassin-celebration",
      "dateLabel": "10月15日维护后 — 10月29日 13:59"
    },
    {
      "game": "fgo",
      "id": "fgo-assassin-celebration-teapot",
      "name": "Assassin开幕纪念 · 占星茶壶使用",
      "short": "占星茶壶使用",
      "type": "道具期限",
      "start": "2026-10-15",
      "end": "2026-12-01",
      "startAt": null,
      "endAt": "2026-12-01T00:00:00+08:00",
      "desc": "在使用期结束前用掉本次获得的占星茶壶。",
      "detail": "11月30日23:59后本期占星茶壶删除；获得任务与领奖截止均早于道具使用截止。",
      "rewards": "本次获得的占星茶壶在期限内使用",
      "condition": "持有本次获得且尚未使用的占星茶壶",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18453",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "startPrecision": "maintenance",
      "parentEvent": "fgo-assassin-celebration",
      "dateLabel": "10月15日维护后 — 11月30日 23:59"
    },
    {
      "game": "fgo",
      "id": "fgo-halloween2026-prelude",
      "name": "「万圣节2026」开幕前夕纪念活动",
      "short": "万圣节开幕前夕",
      "type": "纪念活动",
      "start": "2026-10-17",
      "end": "2026-10-31",
      "startAt": "2026-10-17T19:00:00+08:00",
      "endAt": "2026-10-31T14:00:00+08:00",
      "desc": "领取倒计时登录奖励，提前强化活动加成从者。",
      "detail": "活动总期10月17日19:00—31日13:59。对象从者牵绊获得量+20%只到10月22日13:59，冠位戴冠战不在对象内。10月20日04:00—21日03:59登录得1圣晶石、21日04:00—22日03:59得2圣晶石、22日04:00—23日03:59得1呼符，各日期仅能领对应奖励。10月22日维护后—31日13:59对象从者强化大成功/极大成功率2倍，指定强化关卡和幕间AP减半。魔术礼装「万圣节王室成员」10月22日维护后常驻追加，通关第2部序章的指定章节可免费交换，不设本期交换期限。万圣节主体仅已公布10月22日开幕，未推算结束日期。",
      "rewards": "倒计时共3圣晶石、1呼符；指定从者牵绊及养成优惠",
      "condition": "倒计时登录须在各期03:59前通关特异点F冬木；其他加成按官方名单与关卡解锁条件",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18454",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18454",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "dateLabel": "10月17日 19:00 — 10月31日 13:59",
      "timing": "牵绊+20%至10月22日13:59；倒计时登录10月20日04:00—23日03:59；强化优惠为10月22日维护后—31日13:59。"
    },
    {
      "game": "fgo",
      "id": "fgo-halloween2026-prelude-login",
      "name": "万圣节2026开幕前夕 · 倒计时登录",
      "short": "万圣节倒计时登录",
      "type": "签到",
      "start": "2026-10-20",
      "end": "2026-10-23",
      "startAt": "2026-10-20T04:00:00+08:00",
      "endAt": "2026-10-23T04:00:00+08:00",
      "desc": "在三个指定日分别登录领取奖励。",
      "detail": "20日04:00—21日03:59得1圣晶石，21日04:00—22日03:59得2圣晶石，22日04:00—23日03:59得1呼符。不能补领其他日期，每日04:00更换。",
      "rewards": "合计3圣晶石、1呼符",
      "condition": "在各奖励期结束前通关特异点F冬木并登录",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18454",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18454",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "parentEvent": "fgo-halloween2026-prelude",
      "dateLabel": "10月20日 04:00 — 10月23日 03:59"
    },
    {
      "game": "fgo",
      "id": "fgo-halloween2026-opening",
      "name": "万圣节2026 · 预定开幕",
      "short": "万圣节开幕",
      "type": "开放节点",
      "start": "2026-10-22",
      "end": null,
      "startAt": null,
      "endAt": null,
      "desc": "万圣节2026预定10月22日开幕。",
      "detail": "本次官方开幕前夕公告仅确认10月22日开幕；未取得主体完整公告，不推算开服钟点、关卡结束、商店兑换或推荐召唤日期。",
      "rewards": "主体奖励待正式公告",
      "condition": "主体活动参与条件待正式公告",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18454",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18454",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "milestone": true,
      "startPrecision": "day",
      "dateLabel": "10月22日预定开幕 · 主体详细排期待公告"
    },
    {
      "game": "fgo",
      "id": "fgo-fop-oc4",
      "name": "Final Order Project · 奏章Ⅳ通关应援限定任务",
      "short": "奏章Ⅳ限定任务",
      "type": "主线限定任务",
      "start": "2026-10-20",
      "end": "2026-10-27",
      "startAt": "2026-10-20T19:00:00+08:00",
      "endAt": "2026-10-27T19:00:00+08:00",
      "desc": "在一周期限内推进对象主线三关，领取最多3圣晶石。",
      "detail": "限定任务完成期10月20日19:00—27日18:59，奖励领取至11月3日18:59。推进对象主线1、2、3关各得1圣晶石；已经全通对象主线时任务自动完成。第2部5.5章/6.5章、亚种特异点、主线物语不计入。本公告总应援期至12月20日13:59；奏章IV特殊通关任务和莫里亚蒂Ruler简易灵衣为常驻，无本期到期。灵脉石追加10次优惠交换，交换和使用均至12月31日23:59。通关奏章IV后迎接第2部终章的1000圣晶石条件仍需在12月20日维护前满足，维护准确钟点不据此推算。",
      "rewards": "限定推进任务最多3圣晶石；常驻特殊任务含五星芙芙、种火、巡灵之叶与QP",
      "condition": "推进第1部、第2部及奏章IV为止的对象主线；不包含5.5/6.5章、亚种特异点和主线物语",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18455",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18455",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "dateLabel": "10月20日 19:00 — 10月27日 18:59",
      "timing": "限定任务完成至10月27日18:59，领取至11月3日18:59。永久特殊任务与灵衣无期限；灵脉石交换、使用至12月31日23:59。"
    },
    {
      "game": "fgo",
      "id": "fgo-fop-oc4-claim",
      "name": "奏章Ⅳ应援 · 限定任务领奖",
      "short": "奏章Ⅳ领奖",
      "type": "领奖",
      "start": "2026-10-20",
      "end": "2026-11-03",
      "startAt": "2026-10-20T19:00:00+08:00",
      "endAt": "2026-11-03T19:00:00+08:00",
      "desc": "领取已经完成的奏章IV应援限定推进任务奖励。",
      "detail": "任务必须在10月27日18:59前完成；奖励领取比任务完成期多一周。",
      "rewards": "最多3圣晶石",
      "condition": "对应任务已在完成期限内达成",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://game.bilibili.com/fgo/news.html#!news/0/1/18455",
      "official": "https://game.bilibili.com/fgo/news.html#!news/0/1/18455",
      "verification": "国服官方公告（公开新闻接口正文核对）",
      "externalActivity": false,
      "parentEvent": "fgo-fop-oc4",
      "dateLabel": "10月20日 19:00 — 11月3日 18:59"
    },
    {
      "game": "genshin",
      "id": "gs-snowball",
      "name": "无忧无虑大雪仗",
      "short": "无忧无虑大雪仗",
      "type": "限时活动",
      "startAt": "2026-10-21T10:00:00+08:00",
      "endAt": "2026-11-02T04:00:00+08:00",
      "start": "2026-10-21",
      "end": "2026-11-02",
      "desc": "参与趣味投掷挑战，获取原石和特殊摆设。",
      "detail": "时间及奖励已从国服官方第二期活动速递长图核对；参与等级、前置任务与关卡规则待单项公告补充，以活动界面为准。",
      "rewards": "原石、特殊摆设、培养材料",
      "condition": "具体参与等级与前置任务待单项公告核对",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/858661606224038474",
      "official": "https://ys.mihoyo.com/main/news",
      "verification": "国服官方入驻账号公告 · 已实际读取官方图片排期",
      "externalActivity": false,
      "dateLabel": "10月21日 10:00 — 11月2日 03:59"
    },
    {
      "game": "genshin",
      "id": "gs-blessing-overflow",
      "name": "祝圣移涌 · 圣遗物双倍掉落",
      "short": "祝圣移涌",
      "type": "双倍掉落",
      "startAt": "2026-10-26T04:00:00+08:00",
      "endAt": "2026-11-02T04:00:00+08:00",
      "start": "2026-10-26",
      "end": "2026-11-02",
      "desc": "在祝圣秘境消耗原粹树脂领取秘宝，获得双倍奖励。",
      "detail": "官方第二期速递长图明确列出本期时间；每天共有3次双倍掉落机会，需消耗原粹树脂。具体秘境解锁条件和领奖细则以游戏内为准。",
      "rewards": "祝圣秘境圣遗物双倍掉落，每日3次",
      "condition": "解锁并成功挑战相应祝圣秘境，消耗原粹树脂",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/858661606224038474",
      "official": "https://ys.mihoyo.com/main/news",
      "verification": "国服官方入驻账号公告 · 已实际读取官方图片排期",
      "externalActivity": false,
      "dateLabel": "10月26日 04:00 — 11月2日 03:59"
    },
    {
      "game": "genshin",
      "id": "gs-miliastra-mask-gift",
      "name": "绮星盛会 · 奇怪丘丘面具赠礼",
      "short": "丘丘面具赠礼",
      "type": "装扮赠礼",
      "startAt": null,
      "endAt": "2026-11-03T04:00:00+08:00",
      "start": "2026-09-23",
      "end": "2026-11-03",
      "desc": "在绮星盛会活动界面直接领取头饰装扮。",
      "detail": "这是无需完成奇域佳选玩法的独立装扮赠礼；官方绮星盛会公告列出7.1更新后至11月3日04:00活动窗口。奇域佳选玩法另于10月22日03:59关闭，请勿混淆。",
      "rewards": "头饰装扮“奇怪丘丘面具”",
      "condition": "前往千星奇域的绮星盛会界面；具体资格以游戏内为准",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/851174639563443486",
      "official": "https://ys.mihoyo.com/main/news",
      "verification": "国服官方入驻账号公告",
      "externalActivity": false,
      "startPrecision": "version",
      "dateLabel": "9月23日 7.1版本更新后 — 11月3日 04:00"
    },
    {
      "game": "genshin",
      "id": "gs-taptap-verdict-discussion",
      "name": "TapTap 有奖讨论 · 判测胜券本征",
      "short": "判测心得抽奖",
      "type": "社区活动",
      "startAt": null,
      "endAt": "2026-10-21T00:00:00+08:00",
      "start": "2026-10-12",
      "end": "2026-10-21",
      "desc": "在官方活动帖分享游戏UID和预测心得，参与原石抽奖。",
      "detail": "这是独立论坛抽奖，游戏内预测活动另于10月20日09:59结束；论坛投稿可至当日23:59。10月29日在原帖更新获奖名单，不作为新的领奖条目。仅有效的原帖评论参与，楼中楼或独立开帖无效。",
      "rewards": "随机抽取5名，每名原石160",
      "condition": "在指定官方帖评论区按规则填写游戏UID、成绩及预测心得",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/858658734300203297",
      "official": "https://ys.mihoyo.com/main/news",
      "verification": "TapTap国服官方入驻账号“史莱姆酱”活动公告",
      "externalActivity": true,
      "startPrecision": "day",
      "dateLabel": "10月12日 — 10月20日 23:59"
    },
    {
      "game": "genshin",
      "id": "gs-taptap-oct-birthdays",
      "name": "TapTap 10月生日会话题活动",
      "short": "10月生日会抽奖",
      "type": "社区活动",
      "startAt": null,
      "endAt": "2026-11-01T00:00:00+08:00",
      "start": "2026-10-02",
      "end": "2026-11-01",
      "desc": "在官方生日会话题帖为角色送祝福，参与周边抽奖。",
      "detail": "在原帖评论区以角色名和祝福语回复；可向多个角色送祝福。11月10日在原帖更新获奖名单；中国港澳台地区及国外无法获得本次实物奖品。",
      "rewards": "随机抽取45名，每人随机款原神周边1份",
      "condition": "在指定官方帖按格式回复角色生日祝福；遵守原帖有效回复规则",
      "confirmed": true,
      "checked": "2026-10-18",
      "source": "https://www.taptap.cn/moment/854675085875743153",
      "official": "https://ys.mihoyo.com/main/news",
      "verification": "TapTap国服官方入驻账号“史莱姆酱”活动公告",
      "externalActivity": true,
      "startPrecision": "day",
      "dateLabel": "10月2日 — 10月31日 23:59"
    }
  ]
};
for(const patch of REVIEW_20261018.patches){
 const {id,remove=[],...fields}=patch;
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing reviewed event: '+id);
 Object.assign(event,fields);
 for(const field of remove)delete event[field];
}
GAME_EVENTS.push(...REVIEW_20261018.additions);

// Weekly review 2026-10-25. New records use only schedules read from the
// named CN announcements; date-only rows deliberately do not gain a clock.
const REVIEW_SOURCE_20261025={
 ff14:'https://actff1.web.sdo.com/20241130_GoldTrial/',
 arknights:'https://ak.hypergryph.com/news/0787',
 fgo:'https://game.bilibili.com/fgo/news.html',
 genshin:'https://ys.mihoyo.com/main/news/detail/167025'
};
function addReviewedEvent20261025(game,id,name,short,type,startValue,endValue,desc,detail,rewards,condition,extra={}){
 const start=extra.start||startValue.slice(0,10);
 const end=Object.prototype.hasOwnProperty.call(extra,'end')?extra.end:(endValue?endValue.slice(0,10):null);
 const startAt=Object.prototype.hasOwnProperty.call(extra,'startAt')?extra.startAt:(startValue.includes('T')?startValue:null);
 const endAt=Object.prototype.hasOwnProperty.call(extra,'endAt')?extra.endAt:(endValue&&endValue.includes('T')?endValue:null);
 GAME_EVENTS.push({game,id,name,short,type,start,end,startAt,endAt,desc,detail,rewards,condition,confirmed:true,checked:'2026-10-25',source:REVIEW_SOURCE_20261025[game],verification:'国服官方公告',externalActivity:false,...extra});
}

const gold86={
 source:'https://actff1.web.sdo.com/20241130_GoldTrial/',
 official:'https://actff1.web.sdo.com/20241130_GoldTrial/',
 verification:'国服官方第86期实时配置（GetCurrentActive）与规则核对',
 externalActivity:true
};
addReviewedEvent20261025('ff14','ff14-gold86-duty','黄金的试炼 第86期 · 伊甸希望乐园 觉醒之章1','黄金试炼挑战','网页活动挑战','2026-10-23T13:00:00+08:00','2026-10-26T00:00:00+08:00','以等级同步方式通关伊甸希望乐园 觉醒之章1，取得本期网页登记资格。','指定副本完成期至10月25日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在10月29日13:00前到官方专题登记。','登记后可领取金碟币铜卡×2，并参与额外奖励抽取','正式账号，解锁80级副本伊甸希望乐园 觉醒之章1，并以等级同步方式完成',{...gold86,dateLabel:'10月23日 13:00 — 10月25日 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold86-register','黄金的试炼 第86期 · 网页登记','黄金试炼登记','网页领奖','2026-10-23T13:00:00+08:00','2026-10-29T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次。登记截止是10月29日13:00，晚于副本挑战截止；额外奖励同日开始抽取。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold86,parentEvent:'ff14-gold86-duty',dateLabel:'10月23日 13:00 — 10月29日 13:00',deadlineLabel:'10/29 13:00'});
addReviewedEvent20261025('ff14','ff14-gold86-draw','黄金的试炼 第86期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-10-29T13:00:00+08:00',null,'官方从本期成功登记的账号中抽取额外奖励。','开奖从10月29日13:00开始；虚拟奖励进入奖励仓库，实物获奖者须按专题规则及时填写收货信息。','黄金坐骑、宠物、实物及其他幸运奖励，以实际抽取结果为准','在第86期登记截止前成功登记',{...gold86,parentEvent:'ff14-gold86-duty',milestone:true,dateLabel:'10月29日 13:00 起抽取'});

const arkThanks={source:'https://ak.hypergryph.com/news/0787',official:'https://ak.hypergryph.com/news/0787',verification:'国服官方2026感谢庆典公告正文与排期图核对'};
addReviewedEvent20261025('arknights','ark-thanks-preview-signin','2026 感谢庆典 · 前瞻签到','感谢庆典预签到','签到','2026-10-24T21:30:00+08:00','2026-11-03T04:00:00+08:00','累计签到领取前瞻纪念奖励。','活动从感谢庆典前瞻直播当晚开放，累计签到七日；须在11月3日03:59前完成领取。','合成玉、养成材料等前瞻签到奖励','通关主线1-10后，在活动页面累计签到',{...arkThanks,dateLabel:'10月24日 21:30 — 11月3日 03:59'});
addReviewedEvent20261025('arknights','ark-evolution-museum','视相博物馆：演化','视相博物馆','限时活动','2026-10-24T21:30:00+08:00','2026-11-07T04:00:00+08:00','完成博物馆任务与收集，兑换限时奖励。','活动至11月7日03:59；兑换商店另开放至11月10日03:59，兑换截止作为主体提醒保留。','活动家具、养成材料及公告所列奖励','通关主线1-10',{...arkThanks,dateLabel:'10月24日 21:30 — 11月7日 03:59',timing:'活动至11月7日03:59；兑换商店至11月10日03:59。'});
addReviewedEvent20261025('arknights','ark-evolution-museum-exchange','视相博物馆：演化 · 奖励兑换','博物馆兑换','商店兑换','2026-10-24T21:30:00+08:00','2026-11-10T04:00:00+08:00','使用活动代币兑换尚未领取的奖励。','玩法已于11月7日03:59结束；这里只记录最后兑换期。','活动商店剩余奖励','持有未使用的活动代币',{...arkThanks,parentEvent:'ark-evolution-museum',dateLabel:'10月24日 21:30 — 11月10日 03:59'});
addReviewedEvent20261025('arknights','ark-frozen-fire-web','冻土与火种','冻土与火种','网页活动','2026-10-24T20:00:00+08:00','2026-11-24T04:00:00+08:00','参与官方网页互动，解锁纪念内容与抽奖机会。','活动页开放至11月24日03:59；实物奖资格、登记与发放按网页规则执行。','网页奖励及实物周边抽选机会','按官方网页要求登录并完成互动任务',{source:'https://ak.hypergryph.com/news/7353',official:'https://ak.hypergryph.com/news/7353',verification:'国服官方网页活动公告',externalActivity:true,dateLabel:'10月24日 20:00 — 11月24日 03:59'});
addReviewedEvent20261025('arknights','ark-time-forward','时间啊，向前！','时间啊向前','SideStory','2026-11-01T12:00:00+08:00','2026-11-22T04:00:00+08:00','推进全新SideStory关卡，完成任务并收集活动代币。','首段11月1日12:00开放，第二段11月8日16:00开放，第三段11月15日16:00开放；全部关卡11月22日03:59关闭。活动商店另至11月29日03:59。','活动干员国度、主题家具及养成材料','通关主线1-10',{...arkThanks,dateLabel:'11月1日 12:00 — 11月22日 03:59',timing:'关卡分三段开放：11月1日12:00、11月8日16:00、11月15日16:00；商店至11月29日03:59。'});
addReviewedEvent20261025('arknights','ark-time-forward-exchange','时间啊，向前！ · 商店兑换','时间啊向前兑换','商店兑换','2026-11-01T12:00:00+08:00','2026-11-29T04:00:00+08:00','用活动代币兑换剩余奖励。','活动关卡11月22日03:59关闭；这里只记录活动商店的延长兑换期。','活动商店剩余奖励','持有未使用的活动代币',{...arkThanks,parentEvent:'ark-time-forward',dateLabel:'11月1日 12:00 — 11月29日 03:59'});
addReviewedEvent20261025('arknights','ark-snow-to-fire','将雪投火 · 限定寻访','将雪投火','限定寻访','2026-11-01T12:00:00+08:00','2026-11-15T04:00:00+08:00','参与感谢庆典限定寻访。','寻访至11月15日03:59；寻访数据契约交换所延长至11月18日03:59。概率提升与保底细则以寻访详情为准。','限定干员及概率提升干员，以官方寻访详情为准','解锁寻访功能，使用合成玉、源石或对应寻访凭证',{...arkThanks,dateLabel:'11月1日 12:00 — 11月15日 03:59',timing:'寻访至11月15日03:59；数据契约交换至11月18日03:59。'});
addReviewedEvent20261025('arknights','ark-snow-to-fire-exchange','将雪投火 · 数据契约交换','限定寻访交换','寻访兑换','2026-11-01T12:00:00+08:00','2026-11-18T04:00:00+08:00','使用本期寻访数据契约完成最后交换。','限定寻访11月15日03:59关闭，交换所继续开放三日。','本期交换所可选干员与材料','持有本期寻访数据契约',{...arkThanks,parentEvent:'ark-snow-to-fire',dateLabel:'11月1日 12:00 — 11月18日 03:59'});
addReviewedEvent20261025('arknights','ark-thanks-ten-pull','感谢庆典 · 限定十连寻访凭证','限定十连赠礼','登录福利','2026-11-01T12:00:00+08:00','2026-11-15T04:00:00+08:00','活动期间登录领取一张限定十连寻访凭证。','凭证仅用于本期限定寻访，并于11月15日03:59随寻访结束失效，领取后请及时使用。','限定十连寻访凭证1张','活动期间登录并完成领取',{...arkThanks,dateLabel:'11月1日 12:00 — 11月15日 03:59'});
addReviewedEvent20261025('arknights','ark-thanks-ten-day-signin','感谢庆典 · 十日签到','感谢庆典签到','签到','2026-11-01T12:00:00+08:00','2026-11-15T04:00:00+08:00','累计签到十日领取庆典奖励。','一天最多记录一次签到，须在活动关闭前完成所需天数并领取。','合成玉、应急理智顶液及养成材料等','活动期间累计签到十日',{...arkThanks,dateLabel:'11月1日 12:00 — 11月15日 03:59'});
addReviewedEvent20261025('arknights','ark-thanks-wish-wall','感谢庆典 · 每日赠送寻访','庆典每日寻访','每日福利','2026-11-01T12:00:00+08:00','2026-11-15T04:00:00+08:00','在限定寻访页面使用每日免费寻访机会。','免费机会每日刷新且不可累积，最后一期于11月15日03:59结束。','每日1次限定寻访机会','解锁寻访功能，活动期间每日进入限定寻访页面',{...arkThanks,dateLabel:'11月1日 12:00 — 11月15日 03:59'});
addReviewedEvent20261025('arknights','ark-special-recruitment','感谢庆典 · 特别招募','特别招募','公开招募','2026-11-01T12:00:00+08:00','2026-12-02T04:00:00+08:00','在特别招募窗口使用活动提供的招募机会。','特别招募开放至12月2日03:59；具体可选范围与次数以游戏内规则为准。','特别招募机会及对应干员','解锁公开招募，并按活动规则参与',{...arkThanks,dateLabel:'11月1日 12:00 — 12月2日 03:59'});
addReviewedEvent20261025('arknights','ark-thanks-outfits','感谢庆典 · 新装与复刻时装','感谢庆典时装','限时商城','2026-11-01T12:00:00+08:00','2026-11-29T04:00:00+08:00','在时装商店购买本期新装与复刻时装。','不同系列的具体款式和源石价格以官方公告及游戏内商店为准；本条只记录统一售卖窗口。','本期新装及复刻时装','解锁采购中心，使用至纯源石购买',{...arkThanks,dateLabel:'11月1日 12:00 — 11月29日 03:59'});
addReviewedEvent20261025('arknights','ark-garrison-headhunt','卫戍寻访','卫戍寻访','寻访','2026-11-08T16:00:00+08:00','2026-12-02T04:00:00+08:00','参与卫戍主题寻访。','寻访于11月8日16:00开放，12月2日03:59结束；概率与保底按本期寻访详情执行。','本期概率提升干员','解锁寻访功能，使用合成玉、源石或寻访凭证',{...arkThanks,dateLabel:'11月8日 16:00 — 12月2日 03:59'});
addReviewedEvent20261025('arknights','ark-supply-signin','感谢庆典 · 补给签到','补给签到','签到','2026-11-12T04:00:00+08:00','2026-11-22T04:00:00+08:00','活动期间完成补给签到，领取养成资源。','签到窗口至11月22日03:59，遗漏天数是否可补以游戏内界面为准。','理智补给及养成材料','活动期间登录并完成签到',{...arkThanks,dateLabel:'11月12日 04:00 — 11月22日 03:59'});
addReviewedEvent20261025('arknights','ark-kernel-selection-nov','中坚甄选 · 感谢庆典期','中坚甄选','中坚寻访','2026-11-12T04:00:00+08:00','2026-11-26T04:00:00+08:00','在中坚甄选中按公告范围选择概率提升干员。','本期开放至11月26日03:59；可选范围、概率和保底规则以中坚甄选界面为准。','自选概率提升的中坚干员','解锁中坚寻访并按规则选择概率提升',{...arkThanks,dateLabel:'11月12日 04:00 — 11月26日 03:59'});
addReviewedEvent20261025('arknights','ark-joint-operation-nov','联合行动 · 感谢庆典期','联合行动','寻访','2026-11-15T16:00:00+08:00','2026-11-29T04:00:00+08:00','参与本期联合行动寻访。','本期只会出现公告指定范围内的干员；具体名单、概率与保底规则以寻访详情为准。','联合行动指定干员','解锁寻访功能，使用合成玉、源石或寻访凭证',{...arkThanks,dateLabel:'11月15日 16:00 — 11月29日 03:59'});

const fgoHalloween={source:'https://game.bilibili.com/fgo/news.html',official:'https://game.bilibili.com/fgo/news.html',crossSource:'https://fgo.wiki/w/%E7%BB%88%E7%BB%93%C2%B7%E4%B8%87%E5%9C%A3%E8%8A%822025_%EF%BD%9E%E4%BA%8E%E5%8D%97%E7%93%9C%E6%98%9F%E9%97%AA%E8%80%80%E7%9A%84%E6%AD%8C%E5%A7%AC%EF%BD%9E',verification:'国服官方公告；Mooncell国服北京时间交叉核对'};
addReviewedEvent20261025('fgo','fgo-final-halloween-2026','终结·万圣节2026 ～于南瓜星闪耀的歌姬～','终结万圣节2026','限时活动','2026-10-22T19:00:00+08:00','2026-11-12T14:00:00+08:00','推进万圣节主线与自由关卡，收集活动道具并获得活动从者。','活动关卡至11月12日13:59，活动商店另至11月19日13:59。活动从者加入、关卡开放节奏与高难本条件以官方公告及游戏内为准。','活动从者终结的伊丽莎白、圣晶石、传承结晶及活动商店奖励','通关特异点F 燃烧污染都市 冬木',{...fgoHalloween,dateLabel:'10月22日 19:00 — 11月12日 13:59',timing:'活动关卡至11月12日13:59；商店兑换至11月19日13:59。'});
addReviewedEvent20261025('fgo','fgo-final-halloween-shop','终结·万圣节2026 · 活动商店兑换','万圣节商店兑换','商店兑换','2026-10-22T19:00:00+08:00','2026-11-19T14:00:00+08:00','用活动道具完成最后兑换。','活动关卡11月12日13:59关闭；这里只记录商店延长兑换期。','活动商店剩余奖励','持有未使用的活动道具',{...fgoHalloween,parentEvent:'fgo-final-halloween-2026',dateLabel:'10月22日 19:00 — 11月19日 13:59'});
addReviewedEvent20261025('fgo','fgo-final-halloween-elizabeth-summon','终结·万圣节2026 · 伊丽莎白·巴托里推荐召唤','伊丽莎白推荐召唤','推荐召唤','2026-10-22T19:00:00+08:00','2026-11-13T14:00:00+08:00','★5伊丽莎白·巴托里及活动概念礼装概率提升。','本召唤独立计算保底；详细概率、从者币与活动礼装加成以召唤详情为准。','概率提升：★5伊丽莎白·巴托里及活动概念礼装','解锁召唤功能，持有所需圣晶石或呼符',{...fgoHalloween,crossSource:'https://fgo.wiki/w/%E7%BB%88%E7%BB%93%C2%B7%E4%B8%87%E5%9C%A3%E8%8A%822025_%E2%98%855%28SSR%29%E4%BC%8A%E4%B8%BD%E8%8E%8E%E7%99%BD%C2%B7%E5%B7%B4%E6%89%98%E9%87%8C%E6%8E%A8%E8%8D%90%E5%8F%AC%E5%94%A4',dateLabel:'10月22日 19:00 — 11月13日 13:59'});
addReviewedEvent20261025('fgo','fgo-final-halloween-summon2','终结·万圣节2026 · 推荐召唤2','万圣节推荐召唤2','推荐召唤','2026-10-24T19:00:00+08:00','2026-11-12T14:00:00+08:00','★5雅克·德·莫莱等公告所列从者与活动概念礼装概率提升。','各推荐时段和从者组合不同；以游戏内召唤详情为准，不将其他万圣节卡池的结束时间套用到本池。','概率提升从者与活动概念礼装','解锁召唤功能，持有所需圣晶石或呼符',{...fgoHalloween,crossSource:'https://fgo.wiki/w/%E7%BB%88%E7%BB%93%C2%B7%E4%B8%87%E5%9C%A3%E8%8A%822025%E6%8E%A8%E8%8D%90%E5%8F%AC%E5%94%A42',dateLabel:'10月24日 19:00 — 11月12日 13:59'});

const genshin72={source:'https://ys.mihoyo.com/main/news/detail/167025',official:'https://ys.mihoyo.com/main/news/detail/167025',crossSource:'https://www.miyoushe.com/ys/article/79085774',verification:'国服官方7.2前瞻长图实际读取；仅列图中日期'};
addReviewedEvent20261025('genshin','gs-72-update','7.2版本「坏灭肇始之时」','7.2版本更新','版本节点','2026-11-04',null,'7.2版本于11月4日更新。','官方前瞻仅公布更新日期，维护开始、开服和补偿时刻待版本更新公告，不生成精确倒计时。','版本新内容，具体奖励与补偿待更新公告','更新客户端后按主线与玩法各自条件参与',{...genshin72,milestone:true,startPrecision:'day',datePrecision:'day',dateLabel:'11月4日版本更新 · 时刻待公告'});
addReviewedEvent20261025('genshin','gs-72-main-event','全域镇卫·逆捍谬罚','逆捍谬罚','版本主题活动','2026-11-04','2026-12-17','参与7.2版本主题活动，推进各阶段挑战与剧情。','官方前瞻排期图只列11月4日至12月16日，未给固定开闭时刻；按完整日期显示，不生成秒级倒计时。阶段解锁与参与条件待单项公告。','原石、培养材料及活动奖励，详见后续单项公告','参与等级与前置任务待单项公告核对',{...genshin72,startPrecision:'version',datePrecision:'day',lastDay:'2026-12-16',dateLabel:'11月4日版本更新后 — 12月16日 · 仅列日期'});
addReviewedEvent20261025('genshin','gs-72-pressure-cubes','压力方块粉碎计划','压力方块粉碎','限时活动','2026-11-20','2026-12-01','完成压力方块主题挑战。','官方排期图列11月20日至30日，未给时刻；玩法规则与参与条件待单项公告。','原石及培养材料，详见后续公告','具体参与条件待单项公告核对',{...genshin72,datePrecision:'day',lastDay:'2026-11-30',dateLabel:'11月20日 — 11月30日 · 仅列日期'});
addReviewedEvent20261025('genshin','gs-72-photo-record','厉影定格录','厉影定格录','限时活动','2026-11-27','2026-12-08','参与摄影记录主题活动。','官方排期图列11月27日至12月7日，未给时刻；玩法规则与参与条件待单项公告。','原石及培养材料，详见后续公告','具体参与条件待单项公告核对',{...genshin72,datePrecision:'day',lastDay:'2026-12-07',dateLabel:'11月27日 — 12月7日 · 仅列日期'});
addReviewedEvent20261025('genshin','gs-72-ley-line-overflow','地脉移涌','地脉移涌','双倍掉落','2026-12-07','2026-12-15','消耗原粹树脂领取地脉衍出·启示之花或藏金之花奖励时获得双倍产出。','官方排期图列12月7日至14日，未给刷新时刻；每日次数与细则待单项公告。','地脉衍出双倍奖励','解锁对应地脉衍出并消耗原粹树脂',{...genshin72,datePrecision:'day',lastDay:'2026-12-14',dateLabel:'12月7日 — 12月14日 · 仅列日期'});
addReviewedEvent20261025('genshin','gs-training-sixth','砺行修远 · 第六期','砺行修远第六期','长期养成活动','2026-11-02','2027-01-26','完成砺行修远第六期目标，获取角色养成与命星相关奖励。','官方前瞻排期图列11月2日至2027年1月25日，未给固定开闭时刻；角色范围、阶段任务与资格以活动界面和后续公告为准。','砺行修远第六期奖励','满足砺行修远活动资格并完成对应目标',{...genshin72,datePrecision:'day',lastDay:'2027-01-25',dateLabel:'11月2日 — 2027年1月25日 · 仅列日期'});
addReviewedEvent20261025('genshin','gs-72-miliastra-frostfeather','千星奇域 · 霜庭雪翎装扮颂愿','霜庭雪翎颂愿','装扮颂愿','2026-11-11','2026-12-16','通过7.2版本千星奇域活动颂愿获取限定传说装扮“霜庭雪翎”。','官方前瞻排期图列11月11日至12月15日，未给固定时刻；颂愿规则、同池装扮与升炼效果以后续单项公告为准。','限定传说装扮“霜庭雪翎”及同池装扮','唤醒千星奇域奇偶，使用对应颂愿道具',{...genshin72,datePrecision:'day',lastDay:'2026-12-15',dateLabel:'11月11日 — 12月15日 · 仅列日期'});

const review20261025Patches={
 'ff14-fallguys':{checked:'2026-10-25'},
 'ff14-halloween':{checked:'2026-10-25'},
 'gs-blessing-overflow':{checked:'2026-10-25',source:'https://ys.mihoyo.com/main/news/detail/167040',official:'https://ys.mihoyo.com/main/news/detail/167040',verification:'国服官方单项公告与排期图核对'},
 'fgo-halloween2026-opening':{checked:'2026-10-25',parentEvent:'fgo-final-halloween-2026',name:'终结·万圣节2026 · 开放节点',short:'万圣节开放节点',desc:'主体活动已于10月22日19:00开放。',detail:'主体完整排期已核对，活动关卡至11月12日13:59，商店至11月19日13:59；本开放节点关联主体，不单独展示。',dateLabel:'10月22日 19:00开放',startAt:'2026-10-22T19:00:00+08:00',startPrecision:'time',verification:'国服官方公告；Mooncell国服北京时间交叉核对'}
};
for(const [id,fields] of Object.entries(review20261025Patches)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-10-25 reviewed event: '+id);
 Object.assign(event,fields);
}
for(const e of GAME_EVENTS){
 if(e.game==='wow'&&e.usCalendar){e.checked='2026-10-25';e.usCalendar={...e.usCalendar,checked:'2026-10-25'};}
 if(e.game==='wow'&&e.scheduleRule==='first-sunday-week')e.checked='2026-10-25';
 if(e.game==='endfield'&&e.source==='https://endfield.hypergryph.com/news/6094')e.checked='2026-10-25';
}
for(const update of [
 ['wow','10月25日实际读取WoWDB LIVE美服事件日历，复核既有11个周常窗口、洛杉矶夏令时记录及国服周四05:00截止；德拉诺时光漫游10月29日开始，跨11月1日夏令时切换，换算记录未被统一加日。暗月11月1日至7日仍按每月首个周日规则确定；万圣节继续保留美服日期参考。国服12.1.5团本与攻略说明保留，正式服各难度首领技能差异和本期时光副本池仍待进一步实证。'],
 ['ff14','10月25日复核国服官方近期活动与专题，并直接读取黄金的试炼第86期实时配置：伊甸希望乐园觉醒之章1挑战至10月25日23:59:59，网页登记至10月29日13:00。糖豆人联动至10月27日22:59，守护天节至11月2日22:59；莫古后续版本节点仍未公布准确日期。'],
 ['endfield','10月25日重新读取丹青渡国服更新说明，现有拍照、危机准备、演武、网页影院、寻访/申领及后续窗口与官方排期一致。下一版本维护日期仍未公布，不推算烟火生缘、明河寻访/签到和危机合约关闭日；已公布维护日的窗口继续使用北京时间06:00。'],
 ['arknights','10月25日读取国服2026感谢庆典完整公告与官方图片，新增前瞻签到、视相博物馆、冻土与火种网页活动、时间啊向前SideStory、限定寻访、登录福利、特别招募、时装及后续寻访/签到窗口；关卡、商店、数据契约和凭证期限分别记录并关联主体。卫戍协议赛季本体属于例行赛季，不纳入活动日历。'],
 ['fgo','10月25日核对国服终结·万圣节2026主体、商店与两期推荐召唤：活动10月22日19:00至11月12日13:59，商店至11月19日13:59；伊丽莎白召唤至11月13日13:59，推荐召唤2于10月24日19:00开放至11月12日13:59。官方动态页与Mooncell标注的国服北京时间交叉核对；预估活动未收录。'],
 ['genshin','10月25日实际读取国服7.2前瞻长图：版本11月4日更新，新增全域镇卫、压力方块、厉影定格录、地脉移涌、砺行修远第六期及千星奇域霜庭雪翎排期。图中仅列日期的项目均按日期显示，不编造时刻；祈愿分期角色虽已公布，但完整起止窗口和第二项千星奇域单项细则待正式公告，未生成倒计时。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 game.checked='2026-10-25';game.note=update[1];
}

// Weekly review 2026-11-01. Exact clocks are kept only where the CN notice or
// the named LIVE calendar publishes them; version-only starts remain date-only.
const wowLive20261101={
 checked:'2026-11-01',
 source:'https://www.wowdb.com/calendar',
 crossSource:'https://www.wowhead.com/events',
 verification:'WoWDB LIVE与Wowhead美服正式服事件日历实际读取；仅作国服日期参考',
 confirmed:false,
 scheduleReference:'us-calendar',
 startPrecision:'day',
 datePrecision:'day',
 externalActivity:false
};
addReviewedEvent20261025('wow','wow-us-day-of-the-dead-2026','亡者节','亡者节','节日活动','2026-11-01','2026-11-04','在墓地参与亡者节纪念活动与节日互动。','WoWDB LIVE列出美服当地11月1日10:00至11月3日10:00；节日不套用周常偏移，本条只保留11月1日至3日的日期参考，国服开放时刻与当年奖励待游戏内核对。','节日纪念品、成就与相关任务奖励，以国服游戏内为准','满足节日任务与互动条件',{...wowLive20261101,lastDay:'2026-11-03',dateLabel:'11月1日 — 11月3日 · 美服日历参考',deadlineLabel:'11/03 · 美服日历参考',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-11-01T10:00:00-08:00',endLocal:'2026-11-03T10:00:00-08:00',checked:'2026-11-01'}});
addReviewedEvent20261025('wow','wow-us-moonkin-festival-2026','枭兽节','枭兽节','节日活动','2026-11-12','2026-11-13','前往月光林地参与枭兽节活动。','WoWDB LIVE列出美服当地11月12日的一日活动，但本次读取未取得可靠开闭时刻；节日不套用周常偏移，本条仅作为国服日期参考。','节日互动与临时伙伴等奖励，以国服游戏内为准','满足节日任务条件并前往月光林地',{...wowLive20261101,lastDay:'2026-11-12',dateLabel:'11月12日 · 美服日历参考',deadlineLabel:'11/12 · 美服日历参考',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-11-12',endLocal:'2026-11-13',checked:'2026-11-01'}});
addReviewedEvent20261025('wow','wow-us-anniversary-2026','魔兽世界22周年庆典','22周年庆典','周年活动','2026-11-17','2026-12-09','参与周年庆典任务、世界首领与时空之穴相关内容。','Wowhead正式服事件日历列11月17日至12月8日；WoWDB年度事件页交叉核对。本次只取得日期，国服具体开放时刻、内容与奖励仍待官网或游戏内实证，不生成精确倒计时。','周年庆典货币、收藏与任务奖励，以国服公告和游戏内为准','满足周年活动任务与首领参与条件',{...wowLive20261101,lastDay:'2026-12-08',dateLabel:'11月17日 — 12月8日 · 美服日历参考',deadlineLabel:'12/08 · 美服日历参考',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-11-17',endLocal:'2026-12-09',checked:'2026-11-01'}});

const ffReview20261101={checked:'2026-11-01',verification:'国服官方公告与专题实际读取'};
addReviewedEvent20261025('ff14','ff14-magic-key','魔法钥匙第一弹 · FFVII重制版联动','魔法钥匙联动','限时联动','2026-10-28T16:00:00+08:00',null,'在游乐场参加魔法钥匙第一弹，与《最终幻想VII 重制版》联动内容互动。','活动于10月28日16:00开放，官方只写持续至8.0版本维护开始，维护日期与时刻尚未公布；不推算结束时间。','联动外观、坐骑、宠物、情感动作及专题所列奖励','角色等级达到15级，并按任务引导前往游乐场',{...ffReview20261101,source:'https://actff1.web.sdo.com/project/20261014keybound_brawler/o48khqshmn6e/mob.html',official:'https://actff1.web.sdo.com/project/20261014keybound_brawler/o48khqshmn6e/mob.html',start:'2026-10-28',end:null,endAt:null,dateLabel:'10月28日 16:00 — 8.0版本维护前 · 日期待公告'});
const gold87={checked:'2026-11-01',source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第87期实时专题；背水咖啡厅交叉核对',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold87-duty','黄金的试炼 第87期 · 伊甸希望乐园 觉醒之章1','黄金试炼挑战','网页活动挑战','2026-10-30T13:00:00+08:00','2026-11-02T00:00:00+08:00','以等级同步方式通关伊甸希望乐园 觉醒之章1，取得本期网页登记资格。','指定副本完成期至11月1日23:59:59；完成后仍须在11月5日13:00前到官方专题登记。','登记后可领取固定奖励，并参与额外奖励抽取','正式账号，解锁80级副本伊甸希望乐园 觉醒之章1，并以等级同步方式完成',{...gold87,dateLabel:'10月30日 13:00 — 11月1日 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold87-register','黄金的试炼 第87期 · 网页登记','黄金试炼登记','网页领奖','2026-10-30T13:00:00+08:00','2026-11-05T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止。与挑战主体关联，不单独计入首页统计。','本期固定奖励及幸运奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold87,parentEvent:'ff14-gold87-duty',dateLabel:'10月30日 13:00 — 11月5日 13:00',deadlineLabel:'11/05 13:00'});
addReviewedEvent20261025('ff14','ff14-gold87-draw','黄金的试炼 第87期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-11-05T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从11月5日13:00开始；虚拟奖励进入奖励仓库，实物获奖者须按专题规则及时填写收货信息。','幸运奖励，以实际抽取结果为准','在第87期登记截止前成功登记',{...gold87,parentEvent:'ff14-gold87-duty',milestone:true,dateLabel:'11月5日 13:00 起抽取'});
addReviewedEvent20261025('ff14','ff14-80-deluxe-sale','8.0电子典藏包 · 首发优惠','8.0典藏包优惠','官方商城优惠','2026-11-04','2027-01-01T00:00:00+08:00','购买8.0电子典藏包CDK，取得典藏版道具、预购道具与抢先体验资格。','官方公告仅列11月4日正式开售，未写开售时刻；首发优惠价12800点券至12月31日24:00，2027年1月1日起恢复原价并继续售卖至8.0维护。','8.0电子典藏版道具、预购道具与抢先体验资格','通过官方商城购买并按CDK规则激活',{...ffReview20261101,source:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/394997',official:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/394997',externalActivity:true,start:'2026-11-04',startAt:null,startPrecision:'day',dateLabel:'11月4日开售 — 12月31日 24:00 · 优惠期',deadlineLabel:'12/31 24:00'});

const review20261101Patches={
 'ff14-monthcard-offer':{checked:'2026-11-01',end:'2027-03-01',endAt:'2027-03-01T14:00:00+08:00',dateLabel:'7月25日 18:00 — 2027年3月1日 14:00',deadlineLabel:'3/1 14:00',detail:'活动页面首次购买30天月卡仅需4500点券；符合条件的月卡账号可享续购折扣。官方于11月1日前将本期计划延长至2027年3月1日14:00，购买前请核对账号优惠资格。'},
 'ff14-fanfest3-register':{checked:'2026-11-01',detail:'抽选登记和确认均已结束。官方获奖名单公告要求实物获奖者在11月8日23:59:59前填写收货信息；该领奖提醒保留在主体详情，不另建统计条目。',timing:'登记与确认已结束；实物获奖者收货信息填写至11月8日23:59:59。'},
 'end-tangtang-banner':{checked:'2026-11-01',name:'祖泉的新流 · 汤汤重构寻访',short:'祖泉的新流',type:'重构寻访',desc:'6星干员汤汤获取概率提升。',detail:'本期重构寻访独立计数；首次120次内保证获得汤汤一次，并在30、60、90次节点提供额外十连或信号奖励，具体继承与兑换规则以寻访详情为准。',condition:'完成第一章进程Ⅰ主线任务「基地解围」，并解锁干员寻访',verification:'国服官方「丹青渡」更新说明与重构寻访公告核对'},
 'end-grass-weapon':{checked:'2026-11-01',name:'细枝申领 · 落草重构申领',short:'细枝申领',type:'重构申领',desc:'6星武器落草（手铳）获取概率提升。',detail:'本期重构申领独立计数；至多第4次获得6星武器时保证为落草，首次8次申领内保证获得一次落草，次数奖励以申领详情为准。',condition:'完成第一章进程Ⅰ主线任务「基地解围」，并解锁武库申领',verification:'国服官方「丹青渡」更新说明与重构申领公告核对'},
 'ark-special-recruitment':{checked:'2026-11-01',start:'2026-10-24',startAt:'2026-10-24T21:30:00+08:00',dateLabel:'10月24日 21:30 — 12月2日 03:59',detail:'特别招募整体窗口自10月24日21:30开放：预选阶段为10月24日21:30至11月1日06:59，正式招募为11月1日12:00至12月2日03:59；具体可选范围与次数以游戏内规则为准。',timing:'预选：10月24日21:30—11月1日06:59；招募：11月1日12:00—12月2日03:59。'},
 'gs-training-sixth':{checked:'2026-11-01',source:'https://www.taptap.cn/moment/865300811251453810',official:'https://www.taptap.cn/moment/865300811251453810',verification:'TapTap原神官方入驻账号单项公告',start:'2026-11-02',startAt:'2026-11-02T04:00:00+08:00',end:'2027-01-25',endAt:'2027-01-25T04:00:00+08:00',dateLabel:'11月2日 04:00 — 2027年1月25日 03:59',deadlineLabel:'1/25 03:59',detail:'第六期于11月2日04:00开放，2027年1月25日03:59结束；角色范围、阶段目标与资格以活动界面和官方单项公告为准。'}
};
for(const [id,fields] of Object.entries(review20261101Patches)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-11-01 reviewed event: '+id);
 Object.assign(event,fields);
 if(id==='gs-training-sixth'){delete event.datePrecision;delete event.lastDay;}
}

const fgoReview20261101={checked:'2026-11-01',source:'https://game.bilibili.com/fgo/news.html',official:'https://game.bilibili.com/fgo/news.html',verification:'国服官方动态页与认证官方微博公告核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-final-order-sprint','Final Order Project · 最终冲刺纪念','终章最终冲刺','主线通关应援','2026-10-27T19:00:00+08:00','2026-12-20T14:00:00+08:00','主线战斗开场时己方全员宝具值充能50%，并开放每周主线进度任务。','本条保留主线应援与任务；公告中的分段登录奖励按统一签到排除规则不展示。每周进度任务全部完成可获10个圣晶石。','每周主线进度任务合计10个圣晶石及主线战斗充能支援','推进第1部至奏章IV对应主线与限时任务',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5357229886144931.html',dateLabel:'10月27日 19:00 — 12月20日 13:59'});
addReviewedEvent20261025('fgo','fgo-over-same-sky-october','OVER THE SAME SKY -OCTOBER- 推荐召唤','同一片天空召唤','推荐召唤','2026-10-27T19:00:00+08:00','2026-11-10T14:00:00+08:00','北海道·东北区域特别概念礼装概率提升，并开放公告所列从者的限定召唤范围。','本池仅特别概念礼装为推荐对象，从者不属于推荐召唤对象，因此不适用确定召唤；详细范围以卡池详情为准。','北海道·东北区域「英灵星行」概念礼装','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5357228627329831.html',dateLabel:'10月27日 19:00 — 11月10日 13:59'});
addReviewedEvent20261025('fgo','fgo-final-order-countdown','Final Order Project · 最终倒计时纪念','终章倒计时','主线通关应援','2026-10-28T19:00:00+08:00','2026-12-20T14:00:00+08:00','奥尔加玛丽关卡1至4的AP消耗降为0，支援终章前补完。','公告中的50日每日替换登录奖励按统一签到排除规则不展示；本条仅保留独立的奥尔加玛丽关卡AP减免。','奥尔加玛丽关卡首次通关前AP消耗0','通关奏章IV后，参与尚未通关的奥尔加玛丽关卡',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5358319566325259.html',dateLabel:'10月28日 19:00 — 12月20日 13:59'});
addReviewedEvent20261025('fgo','fgo-evocation-festival-14','巡灵的祝祭 第14弹','巡灵祝祭14','养成应援','2026-10-28T19:00:00+08:00','2026-11-14T14:00:00+08:00','追加3骑巡灵之叶常驻交换从者，并开放限时任务、强化与牵绊支援。','静希草十郎、梵高〔矿工〕、阿比盖尔·威廉姆斯〔圣诞〕常驻加入巡灵之叶交换；本条收录限时任务与养成支援，公告中的每日登录奖励不展示。','限时任务奖励、巡灵之叶、传承结晶、圣晶石及养成加成','完成公告所列任务，或持有对应从者参与强化与战斗',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5358317049741720.html',dateLabel:'10月28日 19:00 — 11月14日 13:59'});
addReviewedEvent20261025('fgo','fgo-evocation-festival-14-summon','巡灵的祝祭 第14弹推荐召唤','巡灵祝祭召唤','推荐召唤','2026-10-28T19:00:00+08:00','2026-11-09T14:00:00+08:00','★5梵高、★5阿比盖尔·威廉姆斯及相关活动概念礼装概率提升。','两个召唤卡池独立计算确定召唤，详细日替与概率以游戏内召唤详情为准。','概率提升从者与概念礼装','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5358318307509704.html',dateLabel:'10月28日 19:00 — 11月9日 13:59'});
addReviewedEvent20261025('fgo','fgo-final-halloween-summon3','终结·万圣节2026 · 推荐召唤3','万圣节推荐召唤3','推荐召唤','2026-10-28T19:00:00+08:00','2026-11-06T14:00:00+08:00','★5刑部姬等4骑从者与3种限时概念礼装概率提升。','本期从者及礼装对万圣节活动的加成不同，详细概率、确定召唤与日替以游戏内召唤详情为准。','概率提升从者与活动概念礼装','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5358315791713081.html',dateLabel:'10月28日 19:00 — 11月6日 13:59'});
addReviewedEvent20261025('fgo','fgo-final-order-lb6-review','Final Order Project · 第2部回顾纪念 第6章篇','终章回顾第6章','主线通关应援','2026-11-03T19:00:00+08:00','2026-11-10T14:00:00+08:00','Lostbelt No.6自由关卡在首次通关前AP消耗降为0。','撤退时也按减免后的AP消耗计算；本条仅记录国服已公告的一周窗口，不外推后续章节。','Lostbelt No.6自由关卡首次通关前AP消耗0','推进并解锁Lostbelt No.6对应自由关卡',{...fgoReview20261101,crossSource:'https://www.sina.cn/news/detail/5359764889668687.html',dateLabel:'11月3日 19:00 — 11月10日 13:59'});
addReviewedEvent20261025('fgo','fgo-road-to-final-lb6-morgan','Road to 终章 · 第6章篇纪念 摩根推荐召唤','终章摩根召唤','推荐召唤','2026-11-03T19:00:00+08:00','2026-11-10T14:00:00+08:00','★5摩根及公告所列第6章关联从者概率提升。','详细推荐组合、日替与确定召唤规则以游戏内召唤详情为准。','概率提升：★5摩根及公告所列关联从者','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261101,crossSource:'https://www.sina.cn/media/5732523783',dateLabel:'11月3日 19:00 — 11月10日 13:59'});
addReviewedEvent20261025('fgo','fgo-billion-download-broadcast','迦勒底广播局 · 全世界1亿下载突破纪念直播SP','1亿下载纪念直播','官方直播','2026-11-07',null,'观看全世界同步直播，获取1亿下载突破纪念活动的最新情报。','国服认证官方微博只公布11月7日直播日期，尚未公布北京时间开播时刻；不生成精确倒计时。倒计时登录奖励按统一签到排除规则不展示，后续实质活动需等待正式公告。','直播情报；是否发放纪念奖励以正式公告为准','通过官方公布的直播入口观看',{...fgoReview20261101,source:'https://www.sina.cn/media/5732523783',official:'https://game.bilibili.com/fgo/news.html',externalActivity:true,milestone:true,startPrecision:'day',datePrecision:'day',dateLabel:'11月7日 · 开播时刻待公告'});

const genshinOfficial20261101={checked:'2026-11-01',source:'https://www.taptap.cn/app/168332/topic?sort=created&type=official',official:'https://ys.mihoyo.com/main/news',verification:'TapTap原神官方入驻账号公告与官方图片实际读取',externalActivity:false,confirmed:true,startPrecision:'version'};
addReviewedEvent20261025('genshin','gs-72-phase1-character-wishes','7.2上半角色活动祈愿 · 万序衍盈 / 众水的颂诗','7.2上半角色祈愿','角色活动祈愿','2026-11-04',null,'米提亚与芙宁娜分别在两期同期角色活动祈愿中概率提升。','官方只确认11月4日7.2版本更新后开启；国服结束时间尚未在已读取的单项公告中公布，不按版本周期猜测。','概率提升：米提亚、芙宁娜及各池公告所列4星角色','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinOfficial20261101,crossSource:'https://www.taptap.cn/forum/g201765?type=official',dateLabel:'11月4日版本更新后 — 截止待公告'});
addReviewedEvent20261025('genshin','gs-72-phase1-weapon-wish','7.2上半神铸赋形 · 秘星典谕','秘星典谕祈愿','武器活动祈愿','2026-11-04',null,'全新5星法器秘星典谕及同期公告所列武器概率提升。','官方武器说明确认11月4日7.2版本更新后开启；结束时间与完整同池清单待正式祈愿公告，不推算。','概率提升：法器·秘星典谕及同期公告所列武器','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinOfficial20261101,source:'https://www.taptap.cn/moment/864460601760417890',official:'https://www.taptap.cn/moment/864460601760417890',dateLabel:'11月4日版本更新后 — 截止待公告'});
addReviewedEvent20261025('genshin','gs-72-miliastra-harmony','千星奇域 · 覆音谐度活动颂愿','覆音谐度颂愿','装扮颂愿','2026-11-04',null,'通过覆音谐度活动颂愿限时获取传说装扮殊律覆音及同期卓越装扮。','官方图片确认7.2版本活动颂愿内容与版本更新后开放，未读取到国服结束日期与时刻；不套用版本周期。','传说装扮殊律覆音及同期卓越装扮','唤醒千星奇域奇偶，并使用对应颂愿道具',{...genshinOfficial20261101,source:'https://www.taptap.cn/moment/863731803796538763',official:'https://www.taptap.cn/moment/863731803796538763',crossSource:'https://www.taptap.cn/moment/864096214449129981',dateLabel:'11月4日版本更新后 — 截止待公告'});
addReviewedEvent20261025('genshin','gs-72-miliastra-appreciation','千星奇域 · 绮衣珍赏·赫炽','绮衣珍赏赫炽','限时装扮活动','2026-11-04',null,'完成珍赏任务，逐步解锁自选卓越装扮奇珍缀趣一套。','官方图片确认7.2版本更新后开放；结束日期、每周奖励次数与任务细则待单项活动公告，不推算。','自选卓越装扮奇珍缀趣一套及重现晶簇','唤醒千星奇域奇偶，并完成珍赏任务',{...genshinOfficial20261101,crossSource:'https://www.taptap.cn/app/168332/topic?type=official',dateLabel:'11月4日版本更新后 — 截止待公告'});
addReviewedEvent20261025('genshin','gs-72-miliastra-creation-contest','千星创作赛 · 拾光季','千星创作赛拾光季','创作赛事','2026-11-04',null,'在千星沙箱制作并发布符合规则的奇域作品，参与拾光季创作赛。','官方预告确认11月4日开启，结束时间与完整投稿规则后续公布。赛事在游戏内编辑并发布作品，按参与方式标记为游戏内活动。','一号创作票券、原石与官方合作机会等，以正式规则为准','解锁千星奇域创作功能，并按正式规则发布原创作品',{...genshinOfficial20261101,source:'https://www.taptap.cn/moment/862794779967097506',official:'https://www.taptap.cn/moment/862794779967097506',dateLabel:'11月4日开启 — 截止与规则待公告'});

for(const e of GAME_EVENTS){
 if(e.game==='wow'&&e.usCalendar){e.checked='2026-11-01';e.usCalendar={...e.usCalendar,checked:'2026-11-01'};}
 if(e.game==='wow'&&e.scheduleRule==='first-sunday-week')e.checked='2026-11-01';
 if(e.game==='endfield'&&e.source==='https://endfield.hypergryph.com/news/6094')e.checked='2026-11-01';
 if(e.game==='arknights'&&e.source==='https://ak.hypergryph.com/news/0787')e.checked='2026-11-01';
}
for(const update of [
 ['wow','11月1日实际读取WoWDB LIVE与Wowhead美服正式服事件日历，既有11个周常窗口继续按美服当地周二映射国服同周周四05:00并保留洛杉矶夏令时记录；暗月11月1日至7日按固定月度规则确定。新增亡者节、枭兽节与22周年庆典日期参考，节日不套周常偏移且不生成精确倒计时。国服当期团本各难度差异、本期时光副本池与部分周年内容仍待实际核对。'],
 ['ff14','11月1日读取国服近期新闻与专题：补入魔法钥匙FFVII重制版联动、黄金的试炼第87期及8.0电子典藏包优惠；月卡启航计划延期至2027年3月1日14:00，粉丝节实物获奖者收货信息至11月8日23:59:59。8.0维护日期与魔法钥匙关闭时刻仍未公布。'],
 ['endfield','11月1日复核国服丹青渡更新说明与重构寻访/申领公告，校正祖泉的新流与细枝申领名称、保底、节点奖励和第一章基地解围前置条件。烟火邀星河等后续窗口仍只采用官方已公布的开始时间；下次维护日期未知，不推算关闭日。'],
 ['arknights','11月1日复核国服感谢庆典公告与11月1日维护节点，校正特别招募整体窗口、预选阶段和正式招募时间；SideStory、商店、数据契约、寻访与时装窗口保持逐项截止。签到、累计登录和登录赠礼继续统一隐藏。'],
 ['fgo','11月1日同时核对国服纪念活动、主线/养成应援与推荐召唤，新增终章最终冲刺、最终倒计时、巡灵祝祭第14弹、万圣节召唤3、OVER THE SAME SKY召唤、11月3日第6章回顾/摩根召唤及11月7日1亿下载纪念直播。公告中的每日登录奖励按统一规则排除；1亿下载实质活动时间仍待直播后正式公告。'],
 ['genshin','11月1日读取国服官方入驻账号公告与7.2图片，校正砺行修远第六期为11月2日04:00至2027年1月25日03:59；新增7.2上半角色/武器祈愿、覆音谐度、绮衣珍赏·赫炽与千星创作赛·拾光季。只确认版本更新后或开启日的条目不编造结束时刻。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 game.checked='2026-11-01';game.note=update[1];
}

// Weekly review 2026-11-08. Times below were read from the named CN
// announcements. Claim, exchange and registration deadlines remain attached
// to their parent event and therefore do not inflate calendar statistics.
const REVIEW_CHECKED_20261108='2026-11-08';
const review20261108Patches={
 'gs-anniversary-mail':{
  checked:REVIEW_CHECKED_20261108,end:'2026-11-04',endAt:'2026-11-04T06:00:00+08:00',
  source:'https://www.taptap.cn/moment/850784339179343138',official:'https://ys.mihoyo.com/main/news',
  verification:'国服官方周年赠礼公告；7.2国服更新维护公告核对版本边界',
  dateLabel:'9月28日 00:00 — 11月4日 06:00 · 7.1版本结束',deadlineLabel:'11/04 06:00',
  detail:'9月28日至10月1日依次开放四封答谢邮件，每封含原石400；其他附件依次为“呀吼号”列车长、脆弱树脂2、祝圣之霜、迷你列车难题。官方7.2更新公告确认11月4日06:00开始维护，因此7.1版本内的邮件收取资格在该时点结束；已收取邮件仍按邮件自身30天有效期处理。'
 },
 'gs-tcg-forging':{
  checked:REVIEW_CHECKED_20261108,end:'2026-11-04',endAt:'2026-11-04T06:00:00+08:00',
  verification:'国服官方入驻账号活动公告；7.2国服更新维护公告核对版本边界',
  dateLabel:'9月23日7.1版本更新后 — 11月4日 06:00',deadlineLabel:'11/04 06:00',
  detail:'可选关卡难度、对手生命值及对局回合数，达到积分目标领取奖励。活动持续至7.1版本结束；官方7.2更新公告确认11月4日06:00开始维护，因此本期于该时点归档。'
 },
 'gs-72-update':{
  checked:REVIEW_CHECKED_20261108,source:'https://www.taptap.cn/moment/866735532548295551',official:'https://ys.mihoyo.com/main/news/detail/167205',
  verification:'原神国服官方7.2版本更新说明',
  detail:'官方更新说明确认11月4日06:00开始维护，预计5小时完成；本条仍只作为版本开放日节点展示，不把预计开服时刻当作固定开放时刻，也不生成精确开始倒计时。',
  dateLabel:'11月4日版本更新 · 维护06:00开始，开放时刻以实际为准'
 },
 'end-inn':{
  checked:REVIEW_CHECKED_20261108,
  end:'2026-11-25',endAt:'2026-11-25T06:00:00+08:00',
  source:'https://www.taptap.cn/moment/867108949059293273',official:'https://endfield.hypergryph.com/news',
  verification:'终末地国服官方入驻账号11月5日调期公告',cutoffBasis:'fixed-schedule',cutoffChecked:REVIEW_CHECKED_20261108,
  dateLabel:'10月15日版本更新后 — 11月25日 06:00 · 维护前',deadlineLabel:'11/25 06:00',
  detail:'10月22日04:00更新活动内容。官方11月5日调期公告确认限时经营任务及其奖励延长至11月25日06:00版本维护前；结束后仍可经营客栈并获取经营里程阶段奖励，勿混同。',
  timing:'限时经营任务及奖励至11月25日06:00维护前；常驻经营里程不随之关闭。'
 },
 'end-cc-blue-shop':{
  checked:REVIEW_CHECKED_20261108,end:'2026-12-02',endAt:'2026-12-02T04:00:00+08:00',
  source:'https://www.taptap.cn/moment/867108949059293273',official:'https://endfield.hypergryph.com/news',
  verification:'终末地国服官方入驻账号11月5日调期公告',dateLabel:'11月5日 12:00 — 12月2日 04:00',deadlineLabel:'12/02 04:00',
  detail:'官方调期公告确认机密圣所兑换延长至12月2日04:00；关联主体活动，仅在主体详情提醒，不单独显示或计数。'
 },
 'end-sanity-nov':{
  checked:REVIEW_CHECKED_20261108,start:'2026-11-18',startAt:'2026-11-18T04:00:00+08:00',end:'2026-11-25',endAt:'2026-11-25T04:00:00+08:00',
  source:'https://www.taptap.cn/moment/867108949059293273',official:'https://endfield.hypergryph.com/news',
  verification:'终末地国服官方入驻账号11月5日调期公告',dateLabel:'11月18日 04:00 — 11月25日 04:00',
  detail:'官方调期公告确认独立固定窗口为11月18日04:00至11月25日04:00；不把该结束时间视为版本维护时刻。'
 },
 'end-minghe-banner':{
  checked:REVIEW_CHECKED_20261108,source:'https://endfield.hypergryph.com/news/7204',official:'https://endfield.hypergryph.com/news/7204',
  verification:'终末地国服官方明河特许寻访公告',
  detail:'官方仍只写版本更新维护前结束；下次维护日期尚未公告，不猜测日期或时刻。30次寻访节点赠当期星河共我寻访凭证×10；60次节点赠星河情报凭证，可在下期同类寻访兑换10次寻访；累计240次可领取明河信物×1。',
  rewards:'概率提升：6星干员明河；30/60/240次节点奖励',condition:'完成第一章进程Ⅰ主线任务「基地解围」，并解锁干员寻访',dateLabel:'11月5日 12:00 — 下次版本维护前 · 日期待公告'
 },
 'ark-garrison-headhunt':{
  checked:REVIEW_CHECKED_20261108,
  detail:'寻访于11月8日16:00开放，12月2日03:59结束。6星仅出现Mon3tr、烛煌、真言、逻各斯、乌尔比安、引星棘刺、锏、玛恩纳、忍冬、白铁；概率与保底按本期寻访详情执行。',
  rewards:'本期卫戍范围内的6星、5星及4星干员',verification:'国服官方2026感谢庆典第二部分公告与排期图核对'
 },
 'fgo-billion-download-broadcast':{
  checked:REVIEW_CHECKED_20261108,start:'2026-11-07',startAt:null,end:'2026-11-08',endAt:null,
  datePrecision:'day',lastDay:'2026-11-07',dateLabel:'11月7日 19:00开播 · 已结束',
  detail:'国服认证官方微博确认11月7日19:00开播。这里只保留直播发生日，不推定实际结束时刻；直播后公布的纪念活动与推荐召唤已按正式公告另行收录。'
 },
 'gs-72-phase1-character-wishes':{
  checked:REVIEW_CHECKED_20261108,end:'2026-11-24',endAt:'2026-11-24T18:00:00+08:00',
  source:'https://www.taptap.cn/moment/866643843888448091',official:'https://www.taptap.cn/moment/866643843888448091',
  verification:'TapTap原神官方入驻账号首期活动祈愿公告与配图核对',dateLabel:'11月4日版本更新后 — 11月24日 17:59',deadlineLabel:'11/24 17:59',
  detail:'活动祈愿于7.2版本更新后开放，11月24日17:59结束。米提亚与芙宁娜分别在同期角色活动祈愿中概率提升；4星角色范围以公告配图为准。'
 },
 'gs-72-phase1-weapon-wish':{
  checked:REVIEW_CHECKED_20261108,end:'2026-11-24',endAt:'2026-11-24T18:00:00+08:00',
  source:'https://www.taptap.cn/moment/866643843888448091',official:'https://www.taptap.cn/moment/866643843888448091',
  verification:'TapTap原神官方入驻账号首期活动祈愿公告与配图核对',dateLabel:'11月4日版本更新后 — 11月24日 17:59',deadlineLabel:'11/24 17:59',
  detail:'神铸赋形于7.2版本更新后开放，11月24日17:59结束；5星法器秘星典谕、单手剑静水流涌之辉及公告所列4星武器概率提升。',
  rewards:'概率提升：秘星典谕、静水流涌之辉及公告所列4星武器'
 },
 'gs-72-miliastra-harmony':{
  checked:REVIEW_CHECKED_20261108,end:'2026-12-15',endAt:'2026-12-15T15:00:00+08:00',
  source:'https://www.taptap.cn/moment/866642436036755642',official:'https://www.taptap.cn/moment/866642436036755642',
  verification:'TapTap原神官方入驻账号千星奇域装扮公告与配图核对',dateLabel:'11月4日版本更新后 — 12月15日 14:59',deadlineLabel:'12/15 14:59',
  detail:'活动颂愿于7.2版本更新后开放，12月15日14:59结束；限定传说装扮殊律覆音及藏梦绒偶、浮想茶歇、嘉卉研序进入活动颂愿。穿戴新套装或试行斗篷游玩人气奇域关卡还可获得60原石。'
 },
 'gs-72-miliastra-appreciation':{
  checked:REVIEW_CHECKED_20261108,end:'2026-12-16',endAt:'2026-12-16T06:00:00+08:00',
  source:'https://www.taptap.cn/moment/866643163261961149',official:'https://www.taptap.cn/moment/866643163261961149',
  verification:'TapTap原神官方入驻账号绮衣珍赏公告与配图核对',dateLabel:'11月4日版本更新后 — 12月16日 05:59',deadlineLabel:'12/16 05:59',
  detail:'活动于7.2版本更新后开放，12月16日05:59结束。完成珍赏任务获得珍赏见闻与重现晶簇；每周可获奖励次数有上限，首次领取套装部件后不能再更改自选套装。'
 },
 'gs-72-miliastra-frostfeather':{
  checked:REVIEW_CHECKED_20261108,start:'2026-11-04',startAt:null,startPrecision:'version',end:'2026-12-15',endAt:'2026-12-15T15:00:00+08:00',
  source:'https://www.taptap.cn/moment/866642800031040681',official:'https://www.taptap.cn/moment/866642800031040681',crossSource:null,
  verification:'TapTap原神官方入驻账号雪阵霜庭装扮公告与配图核对',dateLabel:'11月4日版本更新后 — 12月15日 14:59',deadlineLabel:'12/15 14:59',
  detail:'活动颂愿-2于7.2版本更新后开放，12月15日14:59结束；限定传说装扮霜庭雪翎及暖冬欢歌、荒远山裔、疗愈心意进入活动颂愿-2。'
 },
 'gs-72-miliastra-creation-contest':{
  checked:REVIEW_CHECKED_20261108,end:'2026-12-08',endAt:'2026-12-08T12:00:00+08:00',
  source:'https://www.taptap.cn/moment/866641461968375409',official:'https://www.taptap.cn/moment/866641461968375409',
  verification:'TapTap原神官方入驻账号千星创作赛规则与配图核对',dateLabel:'11月4日版本更新后 — 12月8日 11:59:59',deadlineLabel:'12/08 11:59:59',
  detail:'制作投稿至12月8日11:59:59，评审期为12月8日12:00至2027年1月14日15:59:59，获奖公示为1月14日16:00至20日23:59:59。参赛需在游戏内报名并发布奇域，投稿后不能更换。',
  rewards:'一号创作票券、原石及官方宣传资源；具体档位以双赛道规则为准',condition:'解锁千星奇域创作功能，在游戏内赛事报名界面选择赛道并发布原创奇域'
 }
};
for(const [id,fields] of Object.entries(review20261108Patches)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-11-08 reviewed event: '+id);
 Object.assign(event,fields);
 if(id==='gs-72-miliastra-frostfeather'){delete event.datePrecision;delete event.lastDay;}
}

const ffReview20261108={checked:REVIEW_CHECKED_20261108,source:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395256',official:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395256',verification:'FF14国服官方11月10日全区全服更新维护公告',externalActivity:false};
addReviewedEvent20261025('ff14','ff14-758-maintenance','7.58版本 · 全区全服更新维护','7.58更新维护','版本维护','2026-11-10T10:00:00+08:00','2026-11-10T18:00:00+08:00','全区全服停机维护并更新至7.58版本。','官方预计11月10日10:00至18:00维护；维护结束时间可能视作业进度调整，以官方后续公告和服务器实际开放为准。','7.58版本内容开放','无需参与；维护期间无法登录游戏',{...ffReview20261108,dateLabel:'11月10日 10:00 — 18:00',deadlineLabel:'11/10 18:00'});
const gold88={checked:REVIEW_CHECKED_20261108,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第88期实时配置（GetCurrentActive）与规则核对；背水咖啡厅交叉核对',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold88-duty','黄金的试炼 第88期 · 万魔殿 炼净之狱4','黄金试炼挑战','网页活动挑战','2026-11-06T13:00:00+08:00','2026-11-09T00:00:00+08:00','以等级同步方式通关万魔殿 炼净之狱4，取得本期网页登记资格。','指定副本完成期至11月8日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在11月12日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与额外奖励抽取','正式账号，解锁90级副本万魔殿 炼净之狱4，并以等级同步方式完成',{...gold88,dateLabel:'11月6日 13:00 — 11月8日 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold88-register','黄金的试炼 第88期 · 网页登记','黄金试炼登记','网页领奖','2026-11-06T13:00:00+08:00','2026-11-12T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold88,parentEvent:'ff14-gold88-duty',dateLabel:'11月6日 13:00 — 11月12日 13:00',deadlineLabel:'11/12 13:00'});
addReviewedEvent20261025('ff14','ff14-gold88-draw','黄金的试炼 第88期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-11-12T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从11月12日13:00开始；虚拟奖励进入奖励仓库，实物获奖者须按专题规则及时填写收货信息。','幸运奖励，以实际抽取结果为准','在第88期登记截止前成功登记',{...gold88,parentEvent:'ff14-gold88-duty',milestone:true,dateLabel:'11月12日 13:00 起抽取'});

const endfieldReview20261108={checked:REVIEW_CHECKED_20261108,source:'https://www.taptap.cn/moment/867108949059293273',official:'https://endfield.hypergryph.com/news',verification:'终末地国服官方入驻账号11月5日调期公告',externalActivity:false};
// No new guessed maintenance record: unknown next-version dates remain unknown.

const arkReview20261108={checked:REVIEW_CHECKED_20261108,source:'https://ak.hypergryph.com/news/0787',official:'https://ak.hypergryph.com/news/0787',verification:'国服官方2026感谢庆典第二部分公告与排期图核对',externalActivity:false};
addReviewedEvent20261025('arknights','ark-garrison-outfit-retrospective','卫戍时装回顾展','卫戍时装回顾展','限时时装活动','2026-11-08T16:00:00+08:00','2026-11-22T04:00:00+08:00','参与卫戍时装回顾展，按规则抽取未拥有的指定复刻时装。','活动至11月22日03:59。最多可进行6次回顾；每次消耗的合成玉和可获得范围以活动界面为准。若已拥有全部回顾展时装，则按公告规则获得时装回顾凭证。','卫戍回顾展指定时装；全收集账号获得对应回顾凭证','通关主线1-10并解锁活动界面，使用合成玉参与',{...arkReview20261108,dateLabel:'11月8日 16:00 — 11月22日 03:59'});
addReviewedEvent20261025('arknights','ark-thanks-outfits-part2','感谢庆典 · 复刻时装第二批','感谢庆典时装第二批','限时商城','2026-11-16T16:00:00+08:00','2026-11-30T04:00:00+08:00','在时装商店购买第二批复刻时装。','本批11月16日16:00上架，11月30日03:59下架；与11月1日开放的首批时装窗口分别记录。','命途迭代系列「夜之终局」弑君者、0011系列「幻火」止颂','解锁采购中心，使用至纯源石购买',{...arkReview20261108,dateLabel:'11月16日 16:00 — 11月30日 03:59'});

const fgoOfficial20261108={checked:REVIEW_CHECKED_20261108,official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方公告正文与国服时间逐项核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-billion-download-campaign','全世界1亿下载突破纪念活动','1亿下载纪念','纪念活动','2026-11-07T20:00:00+08:00','2026-11-21T14:00:00+08:00','参与全世界1亿下载突破纪念任务、养成支援与关卡优惠。','总体窗口至11月21日13:59。限时任务至11月30日23:59，领取至12月7日23:59；★5从者兑换券至12月14日23:59可兑换，选定从者须在12月31日23:59前达到灵基再临1次、Lv.60且牵绊Lv.5后正式加入。公告中的累计登录与回归登录奖励按统一签到规则不展示。','★5从者兑换券、圣晶石、呼符、概念礼装及养成优惠','通关特异点F后参与；各任务与兑换另有主线、等级和牵绊条件',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18566.action',dateLabel:'11月7日 20:00 — 11月21日 13:59',timing:'限时任务至11月30日23:59；任务领奖至12月7日23:59；兑换至12月14日23:59；正式加入条件至12月31日23:59。'});
addReviewedEvent20261025('fgo','fgo-billion-download-special-quest','全世界1亿下载纪念 · 24小时特别关卡','1亿下载特别关卡','限时关卡','2026-11-07T20:00:00+08:00','2026-11-08T20:00:00+08:00','在24小时开放期内完成纪念特别关卡。','关卡只开放至11月8日19:59，超过时限后无法挑战。','圣晶石×10','通关特异点F 燃烧污染都市 冬木',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18566.action',dateLabel:'11月7日 20:00 — 11月8日 19:59'});
addReviewedEvent20261025('fgo','fgo-billion-download-mission-claim','全世界1亿下载纪念 · 任务与领奖截止','1亿下载任务领奖','关联领奖','2026-11-07T20:00:00+08:00','2026-12-08T00:00:00+08:00','完成并领取纪念限时任务奖励。','任务完成截止为11月30日23:59，奖励领取截止为12月7日23:59；关联主体活动，不单独显示或计数。','圣晶石、呼符、概念礼装与兑换券等','完成公告所列主线进度与限时任务',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18566.action',parentEvent:'fgo-billion-download-campaign',dateLabel:'11月7日 20:00 — 12月7日 23:59'});
addReviewedEvent20261025('fgo','fgo-billion-download-ticket-exchange','全世界1亿下载纪念 · ★5兑换截止','1亿下载兑换截止','关联兑换','2026-11-07T20:00:00+08:00','2026-12-15T00:00:00+08:00','使用纪念兑换券选择对象★5从者。','兑换至12月14日23:59；关联主体活动，不单独显示或计数。','公告范围内的1骑★5从者','持有纪念兑换券并在交换所完成选择',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18566.action',parentEvent:'fgo-billion-download-campaign',dateLabel:'11月7日 20:00 — 12月14日 23:59'});
addReviewedEvent20261025('fgo','fgo-billion-download-formal-join','全世界1亿下载纪念 · ★5正式加入截止','1亿下载正式加入','关联任务','2026-11-07T20:00:00+08:00','2027-01-01T00:00:00+08:00','让已兑换的★5从者满足正式加入条件。','须在12月31日23:59前让对象从者完成灵基再临1次、达到Lv.60且牵绊Lv.5；关联主体活动，不单独显示或计数。','选定★5从者正式加入','已完成兑换，并达到公告所列等级、再临与牵绊条件',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18566.action',parentEvent:'fgo-billion-download-campaign',dateLabel:'11月7日 20:00 — 12月31日 23:59'});
addReviewedEvent20261025('fgo','fgo-billion-download-summon','全世界1亿下载纪念推荐召唤','1亿下载纪念召唤','推荐召唤','2026-11-07T20:00:00+08:00','2026-11-21T14:00:00+08:00','参与全世界1亿下载纪念推荐召唤。','21个召唤卡池依公告日程轮换，涵盖梅林等42骑对象从者；各卡池独立计算确定召唤，详细组合与时段以游戏内召唤详情为准。','公告所列42骑对象从者及概念礼装','解锁召唤功能，持有圣晶石或呼符',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18567.action',dateLabel:'11月7日 20:00 — 11月21日 13:59'});
addReviewedEvent20261025('fgo','fgo-lb7-review','Final Order Project · 第2部回顾纪念 第7章篇','终章回顾第7章','主线通关应援','2026-11-10T19:00:00+08:00','2026-11-17T19:00:00+08:00','Lostbelt No.7自由关卡在首次通关前AP消耗降为0。','只记录国服已公告的一周窗口，不外推后续章节。','Lostbelt No.7自由关卡首次通关前AP消耗0','推进并解锁Lostbelt No.7对应自由关卡',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18561.action',dateLabel:'11月10日 19:00 — 11月17日 18:59'});
addReviewedEvent20261025('fgo','fgo-road-to-final-lb7-tezcatlipoca','Road to 终章 · 第7章篇 特斯卡特利波卡推荐召唤','终章特斯卡特利波卡召唤','推荐召唤','2026-11-10T19:00:00+08:00','2026-11-17T14:00:00+08:00','★5特斯卡特利波卡、★4尼托克丽丝等第7章关联对象概率提升。','第7章通关后可解锁故事召唤概念礼装；详细概率与确定召唤规则以游戏内召唤详情为准。','概率提升从者与3种限时概念礼装','解锁召唤功能，持有圣晶石或呼符',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18562.action',dateLabel:'11月10日 19:00 — 11月17日 13:59'});
addReviewedEvent20261025('fgo','fgo-archer-coronation-prelude','Archer戴冠战开幕前夕纪念活动','Archer戴冠战应援','养成应援','2026-11-05T19:00:00+08:00','2026-11-21T14:00:00+08:00','利用Archer职阶养成、每日任务与关卡AP优惠准备戴冠战。','Archer每日任务至11月19日23:59，任务领取至11月26日23:59，兑换券至12月3日23:59可用；公告中的登录奖励与试用关卡按统一排除规则不展示。','Archer训练兑换券、养成成功率3倍、经验2倍与AP减半','按各任务和关卡的解锁条件参与',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18542.action',dateLabel:'11月5日 19:00 — 11月21日 13:59'});
addReviewedEvent20261025('fgo','fgo-archer-coronation-summon','Archer戴冠战开幕前夕纪念推荐召唤','Archer戴冠战召唤','推荐召唤','2026-11-05T19:00:00+08:00','2026-11-21T14:00:00+08:00','参与Archer职阶纪念推荐召唤。','17个召唤卡池涵盖公告所列42骑Archer；各卡池独立计算确定召唤，详细组合与时段以游戏内为准。','公告所列Archer对象从者','解锁召唤功能，持有圣晶石或呼符',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18543.action',dateLabel:'11月5日 19:00 — 11月21日 13:59'});
addReviewedEvent20261025('fgo','fgo-lancer-extra-stormpot-zero','Lancer及Extra冠位戴冠战 · 风暴罐0消耗','Lancer/Extra戴冠应援','养成应援','2026-11-05T19:00:00+08:00','2026-11-13T14:00:00+08:00','在Lancer与Extra冠位戴冠战中享受限时风暴罐0消耗支援。','只保留独立的冠位战支援；公告中的登录奖励按统一签到排除规则不展示。','Lancer与Extra冠位戴冠战限时风暴罐0消耗','通关Ordeal Call 0并解锁对应冠位戴冠战',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18545.action',dateLabel:'11月5日 19:00 — 11月13日 13:59'});
addReviewedEvent20261025('fgo','fgo-lancer-extra-coronation-summon','Lancer及Extra冠位戴冠战推荐召唤','Lancer/Extra冠位召唤','推荐召唤','2026-11-05T19:00:00+08:00','2026-11-13T14:00:00+08:00','参与Lancer与Extra职阶纪念推荐召唤。','77个召唤卡池覆盖公告所列43骑Lancer与80骑Extra；各卡池独立计算确定召唤，详细组合与时段以游戏内为准。','公告所列Lancer与Extra对象从者','解锁召唤功能，持有圣晶石或呼符',{...fgoOfficial20261108,source:'https://api.biligame.com/news/18546.action',dateLabel:'11月5日 19:00 — 11月13日 13:59'});

const genshinReview20261108={checked:REVIEW_CHECKED_20261108,official:'https://ys.mihoyo.com/main/news',verification:'原神国服官方与TapTap官方入驻账号公告、配图核对',externalActivity:false};
addReviewedEvent20261025('genshin','gs-72-miliastra-shop-discount','千星商城 · 7.2新装限时折扣','千星商城新装折扣','限时商城','2026-11-04','2026-12-14T04:00:00+08:00','在千星商城以限时折扣购买7.2上新的奇偶装扮。','新装连续上架三个版本；本条只记录7.2版本更新后至12月14日03:59的限时折扣，折扣结束后恢复原价。覆音纪游属于版本例行通行证，不展示。','6套卓越装扮、4套优异装扮及装扮组合折扣','唤醒千星奇域奇偶，持有足够事象凝核',{...genshinReview20261108,source:'https://www.taptap.cn/moment/866642436036755642',startAt:null,startPrecision:'version',dateLabel:'11月4日版本更新后 — 12月14日 03:59'});
addReviewedEvent20261025('genshin','gs-72-guide-contest','7.2版本攻略征集','7.2攻略征集','社区征集','2026-11-04','2026-12-14T00:00:00+08:00','在官方社区发布符合7.2版本攻略征集规则的原创图文或视频攻略。','投稿至12月13日23:59，评选为12月14日至2027年1月13日，结果于1月14日后公布；领奖与结果提醒保留在主体详情。','一等奖6000原石及周边；另设二等奖、三等奖','图文不少于700字及5张图，或原创视频不少于5分钟；填写正确UID并使用指定子版块与标题格式',{...genshinReview20261108,source:'https://www.taptap.cn/moment/866736107553820005',official:'https://www.taptap.cn/moment/866736107553820005',externalActivity:true,startAt:null,startPrecision:'day',dateLabel:'11月4日 — 12月13日 23:59'});
addReviewedEvent20261025('genshin','gs-abyss-nov-update','深境螺旋 · 11月轮换','11月深境更新','挑战节点','2026-11-16',null,'官方确认11月16日更新深境螺旋。','第11层强化雷、岩伤害；第12层上半强化月结晶反应伤害、下半提高元素精通。只列开放日，不推算下一期关闭日。','挑战奖励按游戏内层数与星数领取','达到深境螺旋解锁条件',{...genshinReview20261108,source:'https://ys.mihoyo.com/main/news/detail/167205',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'11月16日更新 · 仅列开放日'});
addReviewedEvent20261025('genshin','gs-imaginarium-dec-update','幻想真境剧诗 · 12月轮换','12月幻想真境更新','挑战节点','2026-12-01',null,'官方确认12月1日更新幻想真境剧诗。','本期限用火、水、岩元素角色，开幕角色与祝福以7.2更新说明和游戏内为准；只列开放日，不推算本期关闭日。','挑战奖励及表演诀窍，详见游戏内','满足幻想真境剧诗解锁条件',{...genshinReview20261108,source:'https://ys.mihoyo.com/main/news/detail/167205',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月1日更新 · 仅列开放日'});
addReviewedEvent20261025('genshin','gs-abyss-dec-update','深境螺旋 · 12月轮换','12月深境更新','挑战节点','2026-12-16',null,'官方确认12月16日更新深境螺旋。','本期渊月祝福和各层地脉异常以7.2更新说明及游戏内为准；只列开放日，不推算下一期关闭日。','挑战奖励按游戏内层数与星数领取','达到深境螺旋解锁条件',{...genshinReview20261108,source:'https://ys.mihoyo.com/main/news/detail/167205',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月16日更新 · 仅列开放日'});

for(const e of GAME_EVENTS){
 if(e.game==='wow'&&e.usCalendar){e.checked=REVIEW_CHECKED_20261108;e.usCalendar={...e.usCalendar,checked:REVIEW_CHECKED_20261108};}
 if(e.game==='wow'&&e.scheduleRule==='first-sunday-week')e.checked=REVIEW_CHECKED_20261108;
}
for(const update of [
 ['wow','11月8日实际复核WoWDB LIVE与Wowhead美服正式服事件日历：11个周常窗口继续按美服当地周二映射国服同周周四05:00，原始America/Los_Angeles时间与夏令时记录保留；暗月按每月第一个周日开始、持续七个自然日。11月17日周年庆、11月22日感恩节等仅有外服日期的节日继续保留参考标识，不套周常偏移。国服当期团本各难度差异、本期时光副本池及周年内容仍待实际核对。'],
 ['ff14','11月8日读取国服官方新闻接口与专题实时配置：新增11月10日10:00—18:00的7.58全服更新维护，并补入黄金的试炼第88期万魔殿炼净之狱4；挑战、网页登记与开奖按不同截止关联。8.0维护日期与魔法钥匙关闭时刻仍未公布。'],
 ['endfield','11月8日读取国服官方调期公告：烟火生缘限时任务确认至11月25日06:00维护前，机密圣所兑换改至12月2日04:00，理智补给改为11月18日04:00至25日04:00；明河寻访节点奖励已补全。下次版本维护日期仍未知的寻访和挑战不推算关闭日。'],
 ['arknights','11月8日复核感谢庆典第二部分公告：补入卫戍时装回顾展和11月16日复刻时装第二批，细化卫戍寻访6星范围。SideStory、商店、数据契约与寻访继续逐项截止；签到、累计登录、登录赠礼和干员试用继续统一隐藏。'],
 ['fgo','11月8日同时读取国服1亿下载纪念、第7章回顾、Archer与Lancer/Extra养成应援及全部对应推荐召唤公告；补入★5兑换、正式加入、任务领奖等关联截止，首页仅统计主体。公告中的累计登录、回归登录与试用关卡按统一排除规则不展示。'],
 ['genshin','11月8日实际读取国服官方图片与TapTap官方入驻账号公告：补齐7.2首期角色/武器祈愿、覆音谐度、雪阵霜庭、绮衣珍赏、千星商城折扣、拾光季投稿和攻略征集精确截止，并新增11月/12月挑战轮换开放日。覆音纪游等版本通行证继续排除；未公布关闭时刻的活动不推算。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 game.checked=REVIEW_CHECKED_20261108;game.note=update[1];
}

// 2026-11-15 weekly review. Only items actually re-read this week receive this date.
const REVIEW_CHECKED_20261115='2026-11-15';
const wowReview20261115={checked:REVIEW_CHECKED_20261115,externalActivity:false};
addReviewedEvent20261025('wow','wow-us-pilgrims-bounty-2026','感恩节','感恩节','节日活动','2026-11-22','2026-11-30','参与丰年祭餐桌、烹饪与节日任务。','Wowhead与WoWDB LIVE列出美服11月22日至29日；这里只保留外服日期参考，不套用周常偏移，也不生成精确时分秒倒计时。','节日成就、宠物及烹饪相关奖励，以游戏内为准','国服是否同期开放及具体时刻须以游戏内日历为准',{...wowReview20261115,confirmed:false,scheduleReference:'us-calendar',datePrecision:'day',lastDay:'2026-11-29',source:'https://www.wowhead.com/guide/world-events/holidays/pilgrims-bounty',crossSource:'https://www.wowdb.com/world-events',verification:'Wowhead与WoWDB LIVE美服正式服事件日历实际读取；仅作国服日期参考',dateLabel:'11月22日 — 11月29日 · 外服日期参考',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-11-22',endLocal:'2026-11-30',mapping:'holiday-local-dates-no-weekly-offset',checked:REVIEW_CHECKED_20261115}});
addReviewedEvent20261025('wow','wow-us-winter-veil-2026','冬幕节','冬幕节','节日活动','2026-12-15','2027-01-03','参与冬幕节任务、礼物与节日活动。','Wowhead正式服事件日历列出美服12月15日至2027年1月2日；这里只保留外服日期参考，不推算国服时刻。','节日任务、成就、宠物与礼物，以游戏内为准','国服是否同期开放及具体时刻须以游戏内日历为准',{...wowReview20261115,confirmed:false,scheduleReference:'us-calendar',datePrecision:'day',lastDay:'2027-01-02',source:'https://www.wowhead.com/events',verification:'Wowhead美服正式服事件日历实际读取；仅作国服日期参考',dateLabel:'12月15日 — 2027年1月2日 · 外服日期参考',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-15',endLocal:'2027-01-03',mapping:'holiday-local-dates-no-weekly-offset',checked:REVIEW_CHECKED_20261115}});

const weeklyReview20261115={
 'wow-us-arena-20261112':{checked:REVIEW_CHECKED_20261115},
 'wow-us-legion-20261119':{checked:REVIEW_CHECKED_20261115},
 'wow-us-wq-20261126':{checked:REVIEW_CHECKED_20261115},
 'wow-us-anniversary-2026':{checked:REVIEW_CHECKED_20261115},
 'wow-darkmoon-202612':{checked:REVIEW_CHECKED_20261115}
};
for(const [id,fields] of Object.entries(weeklyReview20261115)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-11-15 WoW event: '+id);
 Object.assign(event,fields);
 if(event.usCalendar)event.usCalendar={...event.usCalendar,checked:REVIEW_CHECKED_20261115};
}

const ffReview20261115={checked:REVIEW_CHECKED_20261115,verification:'FF14国服官方公告与专题实际读取',externalActivity:false};
addReviewedEvent20261025('ff14','ff14-ff16-crossover-2026','FF14 × FF16 · 纵使前路狱火焰毒','FF16联动复刻','限时联动','2026-11-18T16:00:00+08:00','2026-12-09T23:00:00+08:00','推进FF16联动任务，获取联动防具、坐骑和宠物。','活动至12月9日22:59。旧进度可继续推进；已完成过的角色可用季节活动再现重温，但再现不会重复获得任务奖励。若开启再现后未在期限内完成，相关纪念品兑换也会受影响，请预留任务时间。','美堤亚防具套装、托加尔魔笛、小托加尔、克莱夫九宫幻卡及乐谱','任意特职达到50级，并完成主线任务“超越幻想，究极神兵”',{...ffReview20261115,source:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395456',official:'https://actff1.web.sdo.com/project/20261029ffxvi/uvjx9y9g2k2p/index.html',dateLabel:'11月18日 16:00 — 12月9日 22:59',deadlineLabel:'12/09 22:59'});
addReviewedEvent20261025('ff14','ff14-fashion-inspiration-3','时装灵感季 · 第三期','时装灵感季3','网页活动','2026-11-11T14:00:00+08:00','2026-12-02T14:00:00+08:00','浏览官方时装搭配、领取优惠券，或报名成为本期搭配师。','搭配师报名与优惠券领取均截至12月2日14:00；曾参加往期的搭配师也需要重新报名。优惠券使用范围、投稿审核与异常处理以活动页面规则为准。','本期时装优惠券及搭配师展示资格','登录活动页面参与；搭配师另按本期规则重新报名',{checked:REVIEW_CHECKED_20261115,source:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395454',official:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395454',verification:'FF14国服官方活动公告实际读取',externalActivity:true,dateLabel:'11月11日 14:00 — 12月2日 14:00',deadlineLabel:'12/02 14:00'});
const gold89={checked:REVIEW_CHECKED_20261115,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第89期实时配置（GetCurrentActive）与规则核对；背水咖啡厅交叉核对',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold89-duty','黄金的试炼 第89期 · 万魔殿 边境之狱2','黄金试炼89期','网页活动挑战','2026-11-13T13:00:00+08:00','2026-11-16T00:00:00+08:00','以等级同步方式通关万魔殿 边境之狱2，取得本期网页登记资格。','指定副本完成期至11月15日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在11月19日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与坐骑、宠物或实物等奖励抽取','正式账号，解锁90级副本万魔殿 边境之狱2，并以等级同步方式完成',{...gold89,dateLabel:'11月13日 13:00 — 11月15日 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold89-register','黄金的试炼 第89期 · 网页登记','黄金试炼登记','网页领奖','2026-11-13T13:00:00+08:00','2026-11-19T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold89,parentEvent:'ff14-gold89-duty',dateLabel:'11月13日 13:00 — 11月19日 13:00',deadlineLabel:'11/19 13:00'});
addReviewedEvent20261025('ff14','ff14-gold89-draw','黄金的试炼 第89期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-11-19T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从11月19日13:00开始；结果查询配置开放至11月20日13:00。虚拟奖励进入奖励仓库，实物获奖者须按专题规则及时填写收货信息。','黄金坐骑、黄金大河狸、实物及幸运奖品，以实际抽取结果为准','在第89期登记截止前成功登记',{...gold89,parentEvent:'ff14-gold89-duty',milestone:true,dateLabel:'11月19日 13:00 起抽取'});

const fgoReview20261115={checked:REVIEW_CHECKED_20261115,official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方公开新闻接口正文逐项核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-archer-coronation-opening','冠位戴冠战：Archer · 开幕纪念支援','Archer冠位战开幕','养成应援','2026-11-13T19:00:00+08:00','2026-11-20T14:00:00+08:00','挑战Archer冠位戴冠战，并利用限时风暴罐0消耗与任务奖励。','冠位战本体自11月13日维护后常驻；风暴罐0消耗、量子追加与限时任务至11月20日13:59。任务奖励领取至11月27日13:59，占星茶壶使用至12月31日23:59。公告中的开幕登录奖励按统一签到规则不展示。','3圣晶石、最多18个占星茶壶；冠位钻研战风暴罐0消耗与量子追加','通关奏章序幕 Ordeal Call 0；限时任务还需选定Archer冠位并完成对应关卡',{...fgoReview20261115,source:'https://api.biligame.com/news/18578.action',dateLabel:'11月13日 19:00 — 11月20日 13:59',timing:'限时挑战与任务至11月20日13:59；任务领奖至11月27日13:59；占星茶壶至12月31日23:59使用。冠位战本体常驻。'});
addReviewedEvent20261025('fgo','fgo-fop-oc1-review-202611','Final Order Project · 奏章Ⅰ回顾纪念','终章回顾奏章Ⅰ','主线通关应援','2026-11-17T19:00:00+08:00','2026-11-24T14:00:00+08:00','利用奏章Ⅰ自由关卡首次通关前AP消耗0，补完主线相关内容。','只记录国服已公告的一周窗口，不把后续章节或终章日期反推为本活动截止。','奏章Ⅰ自由关卡首次通关前AP消耗0','推进并解锁奏章Ⅰ“虚数罗针内界 平面之月”的对应自由关卡',{...fgoReview20261115,source:'https://api.biligame.com/news/18581.action',dateLabel:'11月17日 19:00 — 11月24日 13:59'});
addReviewedEvent20261025('fgo','fgo-road-to-final-oc1-medusa','Road to 终章 · 奏章Ⅰ篇 美杜莎（Saber）推荐召唤','奏章Ⅰ美杜莎召唤','推荐召唤','2026-11-17T19:00:00+08:00','2026-11-24T14:00:00+08:00','参与奏章Ⅰ篇纪念推荐召唤。','★5美杜莎（Saber）与★4难敌概率提升；通关奏章Ⅰ后，剧情限定概念礼装「It’s Only a Paper Moon」进入并获得概率提升。详细保底和从者币规则以游戏内召唤详情为准。','概率提升：美杜莎（Saber）、难敌及通关限定概念礼装','解锁召唤功能，持有圣晶石或呼符；概念礼装推荐需通关奏章Ⅰ',{...fgoReview20261115,source:'https://api.biligame.com/news/18582.action',dateLabel:'11月17日 19:00 — 11月24日 13:59'});

const genshinReview20261115={checked:REVIEW_CHECKED_20261115,official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号公告实际读取',externalActivity:false};
addReviewedEvent20261025('genshin','gs-72-onslaught','幽境危战 · 7.2本期挑战','幽境危战','战斗挑战','2026-11-11T10:00:00+08:00','2026-12-15T04:00:00+08:00','选择难度并连续完成三场限时战斗，领取本期挑战奖励。','整体挑战至12月15日03:59。普通至绝境共六档难度；无畏与绝境奖励必须单人完成，其他难度支持最多4人组队。较高难度通关可一并领取较低难度奖励。','原石、启圣之尘及本期挑战奖励','冒险等阶≥20级并完成魔神任务序章第三幕“巨龙与自由之歌”',{...genshinReview20261115,source:'https://www.taptap.cn/moment/868803018319988591',official:'https://www.taptap.cn/moment/868803018319988591',dateLabel:'11月11日 10:00 — 12月15日 03:59'});
addReviewedEvent20261025('genshin','gs-72-onslaught-burst','幽境危战 · 紊乱爆发期','紊乱爆发期','限时阶段','2026-11-11T10:00:00+08:00','2026-11-21T04:00:00+08:00','在困难及以上难度完成战斗后，消耗树脂获取自选祝圣秘境奖励。','紊乱爆发期只到11月21日03:59；结束后仍可继续幽境危战主体挑战，但不能再消耗树脂获取本阶段秘境奖励或积累危战勋望。','自选祝圣秘境奖励、额外圣遗物与启圣之尘','冒险等阶≥45级，并完成幽境危战困难或更高难度挑战',{...genshinReview20261115,source:'https://www.taptap.cn/moment/868803018319988591',official:'https://www.taptap.cn/moment/868803018319988591',dateLabel:'11月11日 10:00 — 11月21日 03:59'});
addReviewedEvent20261025('genshin','gs-miliastra-shanghai-collab','千星奇域 × 乐游上海 · 特别联动关卡上线','千星奇域上海联动','开放节点','2026-11-13',null,'游玩千星奇域与乐游上海推出的特别联动关卡。','官方11月13日宣布关卡正式上线，只公布开放日，未公布关闭日期或固定时刻；这里只标开放节点，不推算截止。','联动关卡体验；是否有额外奖励以游戏内说明为准','唤醒千星奇域奇偶并在游戏内进入对应联动关卡',{...genshinReview20261115,source:'https://www.taptap.cn/moment/870273043203623490',official:'https://www.taptap.cn/moment/870273043203623490',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'11月13日正式上线 · 仅列开放日'});

for(const update of [
 ['wow','11月15日复核WoWDB LIVE与Wowhead正式服事件日历：竞技场练习赛、11月17日时光漫游和11月24日世界任务周原始美服窗口未变，继续映射国服同周周四05:00。新增感恩节与冬幕节外服日期参考；周年庆仍仅作外服参考。11月17日时光漫游已确认是军团再临，但国服实际副本池与机制仍待游戏内核对。'],
 ['ff14','11月15日读取国服官方新闻、FF16联动专题与黄金试炼实时配置：新增11月18日至12月9日FF16联动复刻、时装灵感季第三期及黄金试炼第89期。第89期指定万魔殿边境之狱2，挑战至11月15日23:59:59，网页登记至11月19日13:00。'],
 ['endfield','11月15日复核终末地国服公告列表，最新活动公告仍为11月4日烟火邀星河与月映申领；没有把来源未列的新维护日或关闭时刻补入日历。已知11月25日维护前窗口继续按06:00显示。'],
 ['arknights','11月15日复核国服情报中心与感谢庆典公告：本日16:00开放SideStory第三段与联合行动寻访，11月16日开放复刻时装第二批；这些窗口已在现有数据中。11月8日后未发现新的活动公告；签到、登录赠礼和干员试用继续隐藏。'],
 ['fgo','11月15日读取国服官方公开新闻接口：新增Archer冠位戴冠战正式开幕后的一周支援、11月17日奏章Ⅰ回顾与美杜莎（Saber）推荐召唤。3700日纪念仅为登录领奖，按统一规则不展示。1亿下载纪念主体与推荐召唤仍按各自官方截止保留。'],
 ['genshin','11月15日读取TapTap原神官方入驻账号：新增11月11日至12月15日幽境危战、其中至11月21日的紊乱爆发期，以及11月13日千星奇域×乐游上海特别联动关卡开放节点。上半祈愿、砺行修远、千星奇域装扮与创作赛现有截止未变。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 game.checked=REVIEW_CHECKED_20261115;game.note=update[1];
}

// Weekly review 2026-11-22. Newly published CN schedules are recorded with
// their own stage, claim and exchange deadlines. Login-only rewards remain
// excluded, and version-open notices without an official clock stay date-only.
const REVIEW_CHECKED_20261122='2026-11-22';

const wowReview20261122={
 'wow-us-legion-20261119':{},
 'wow-us-wq-20261126':{},
 'wow-us-anniversary-2026':{},
 'wow-us-pilgrims-bounty-2026':{},
 'wow-us-winter-veil-2026':{},
 'wow-darkmoon-202612':{},
 'wow-us-bfa-20261210':{},
 'wow-us-sl-20261231':{}
};
for(const id of Object.keys(wowReview20261122)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-11-22 WoW event: '+id);
 event.checked=REVIEW_CHECKED_20261122;
 if(event.usCalendar)event.usCalendar={...event.usCalendar,checked:REVIEW_CHECKED_20261122};
}

const ffReview20261122={checked:REVIEW_CHECKED_20261122,verification:'FF14国服官方公告与专题实时配置实际读取',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-evercold-adventure-book','金曦冒险录·银冬将至','银冬将至冒险录','限时商城','2026-11-16T16:00:00+08:00',null,'在官方道具商城购买限时冒险录，衔接7.5主线并为8.0版本做准备。','官方只公布11月16日16:00上架、8.0版本更新维护开始前下架；8.0维护日期和时刻尚未公布，不推算截止，也不生成精确倒计时。','金曦冒险录·银冬将至；具体内容与价格见道具商城','已完成主线任务「晓月之终途」，并满足道具商城购买与使用条件',{...ffReview20261122,source:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395589',official:'https://actff1.web.sdo.com/project/20261110evercoldcampaign/o3valaygjemh/index.html',dateLabel:'11月16日 16:00 — 8.0版本更新维护前 · 日期待公告'});
const gold90={checked:REVIEW_CHECKED_20261122,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第90期实时配置（GetCurrentActive）与规则核对；背水咖啡厅交叉核对',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold90-duty','黄金的试炼 第90期 · 万魔殿 炼净之狱1','黄金试炼90期','网页活动挑战','2026-11-20T13:00:00+08:00','2026-11-23T00:00:00+08:00','以等级同步方式通关万魔殿 炼净之狱1，取得本期网页登记资格。','指定副本完成期至11月22日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在11月26日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与坐骑、宠物或实物等奖励抽取','正式账号，解锁90级副本万魔殿 炼净之狱1，并以等级同步方式完成',{...gold90,dateLabel:'11月20日 13:00 — 11月22日 23:59:59',deadlineLabel:'11/22 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold90-register','黄金的试炼 第90期 · 网页登记','黄金试炼登记','网页领奖','2026-11-20T13:00:00+08:00','2026-11-26T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold90,parentEvent:'ff14-gold90-duty',dateLabel:'11月20日 13:00 — 11月26日 13:00',deadlineLabel:'11/26 13:00'});
addReviewedEvent20261025('ff14','ff14-gold90-draw','黄金的试炼 第90期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-11-26T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从11月26日13:00开始；结果查询配置开放至11月27日13:00。虚拟奖励进入奖励仓库，实物获奖者须按专题规则及时填写收货信息。','黄金坐骑、黄金大河狸、实物及幸运奖品，以实际抽取结果为准','在第90期登记截止前成功登记',{...gold90,parentEvent:'ff14-gold90-duty',milestone:true,dateLabel:'11月26日 13:00 起抽取'});

const endfieldReview20261122={checked:REVIEW_CHECKED_20261122,source:'https://endfield.hypergryph.com/news/5970',official:'https://endfield.hypergryph.com/news/5970',verification:'终末地国服官方新版本导览公告与前瞻节目情报实际读取'};
addReviewedEvent20261025('endfield','end-new-version-guide-202611','穿越甚大蘑境与你相逢 · 新版本导览奖励','新版本导览奖励','网页活动','2026-11-21T20:00:00+08:00','2026-11-25T06:00:00+08:00','登录新版本导览专题并领取当期浏览奖励。','网页内容会随版本替换；本期领取按钮仅保留至11月25日06:00。成功领取后奖励发至当前登录账号的角色邮箱，同一期每个账号限领一次。','嵌晶玉×1000、折金票×10000、初级认知载体×8、武器检查套组×4','在专题网页登录游戏账号，并已在游戏内完成创建角色',{...endfieldReview20261122,externalActivity:true,dateLabel:'11月21日 20:00 — 11月25日 06:00',deadlineLabel:'11/25 06:00',cutoffBasis:'fixed-schedule'});
addReviewedEvent20261025('endfield','end-mushroom-version-open','穿越甚大蘑境与你相逢 · 版本开放','蘑境版本开放','版本节点','2026-11-25',null,'全新版本于11月25日上线，开放旧水坝区域并加入新干员小刻。','官方前瞻只确认11月25日上线，未把维护完成时刻公布为固定开服时刻；这里只标开放日。阵列建设「旧伤弥合」已预告即将开启，具体起止等待后续正式公告。','新区域旧水坝、新干员小刻与后续版本活动','版本更新后登录；各活动前置条件等待正式公告',{...endfieldReview20261122,externalActivity:false,milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'11月25日上线 · 仅列开放日'});

const arkReview20261122={checked:REVIEW_CHECKED_20261122,source:'https://ak.hypergryph.com/news/2808',official:'https://ak.hypergryph.com/news/2808',verification:'明日方舟国服官方SideStory复刻公告实际读取',externalActivity:false};
addReviewedEvent20261025('arknights','ark-snow-mountain-1101-rerun','SideStory「雪山降临1101」复刻','雪山降临复刻','SideStory','2026-11-22T04:00:00+08:00','2026-12-02T04:00:00+08:00','推进复刻关卡并完成活动任务，获取活动报酬。','活动关卡开放至12月2日03:59；材料兑换所延续至12月6日03:59。轻量复刻继承上次关卡进度，活动结束后于12月6日04:00常驻加入「曲谱」。','6星活动干员溯光星源及信物、主题家具、模组材料、寻访凭证与养成材料','通关主线1-10',{...arkReview20261122,dateLabel:'11月22日 04:00 — 12月2日 03:59',deadlineLabel:'12/02 03:59',timing:'活动关卡至12月2日03:59；兑换所至12月6日03:59。'});
addReviewedEvent20261025('arknights','ark-snow-mountain-1101-shop','雪山降临1101 · 材料兑换所','雪山降临兑换','关联兑换','2026-11-22T04:00:00+08:00','2026-12-06T04:00:00+08:00','使用复刻活动材料兑换奖励。','兑换于12月6日03:59关闭；关联主体活动，不单独显示或计数。','溯光星源信物、家具、寻访凭证、模组与养成材料','持有本期活动材料',{...arkReview20261122,parentEvent:'ark-snow-mountain-1101-rerun',dateLabel:'11月22日 04:00 — 12月6日 03:59',deadlineLabel:'12/06 03:59'});
addReviewedEvent20261025('arknights','ark-thunder-pusher-dark-matter','雷神推进者 · 暗能质子 · 溯光星源','暗能质子时装','限时时装活动','2026-11-22T04:00:00+08:00','2026-12-06T04:00:00+08:00','在时装商店获取溯光星源复刻时装。','本时装与复刻活动同期开放，12月6日03:59下架；不包含干员试用条目。','「雷神推进者」系列时装：暗能质子 - 溯光星源','解锁采购中心，按商店规则获取',{...arkReview20261122,dateLabel:'11月22日 04:00 — 12月6日 03:59',deadlineLabel:'12/06 03:59'});

const fgoReview20261122={checked:REVIEW_CHECKED_20261122,official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方公开新闻接口正文逐项核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-rider-assassin-zero-storm-202611','Rider / Assassin冠位戴冠战 · 风暴罐消耗0','骑杀冠位战支援','养成应援','2026-11-21T17:00:00+08:00','2026-11-28T14:00:00+08:00','挑战Rider与Assassin冠位戴冠战时风暴罐消耗降为0。','11月21日维护预计17:00结束后开放，至11月28日13:59。公告中的七次登录奖励按统一签到排除规则不展示。','两类冠位戴冠战风暴罐消耗0','通关「奏章序幕 Ordeal Call 0」并解锁对应冠位戴冠战',{...fgoReview20261122,source:'https://api.biligame.com/news/18605.action',dateLabel:'11月21日 17:00 — 11月28日 13:59',deadlineLabel:'11/28 13:59'});
addReviewedEvent20261025('fgo','fgo-rider-assassin-summon-202611','Rider / Assassin冠位戴冠战推荐召唤','骑杀冠位召唤','推荐召唤','2026-11-21T17:00:00+08:00','2026-11-28T14:00:00+08:00','33种卡池同时推荐包含限定从者在内的Rider与Assassin职阶从者。','本次不会继承9月Rider池或10月Assassin池的召唤计数；各卡池独立计算确定召唤，详细组合以召唤详情为准。','38骑Rider与33骑Assassin职阶从者的对应推荐召唤','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261122,source:'https://api.biligame.com/news/18604.action',dateLabel:'11月21日 17:00 — 11月28日 13:59',deadlineLabel:'11/28 13:59'});
addReviewedEvent20261025('fgo','fgo-habetrot-fp-summon-202611','哈贝特洛特友情点推荐召唤','哈贝特洛特友情召唤','友情点召唤','2026-11-21T17:00:00+08:00','2026-11-28T14:00:00+08:00','使用友情点参与哈贝特洛特限时推荐召唤。','与Rider / Assassin冠位战支援同期开放；友情点召唤不适用圣晶石卡池确定召唤规则。','概率提升：★4哈贝特洛特','解锁友情点召唤并持有友情点',{...fgoReview20261122,source:'https://api.biligame.com/news/18606.action',dateLabel:'11月21日 17:00 — 11月28日 13:59',deadlineLabel:'11/28 13:59'});
addReviewedEvent20261025('fgo','fgo-fop-oc2-review-202611','Final Order Project · 奏章Ⅱ回顾纪念','终章回顾奏章Ⅱ','主线通关应援','2026-11-24T19:00:00+08:00','2026-12-01T14:00:00+08:00','利用奏章Ⅱ自由关卡首次通关前AP消耗0，补完主线相关内容。','11月24日维护预计19:00结束后开放，至12月1日13:59；公告中的登录奖励不作为日历条目。','奏章Ⅱ自由关卡首次通关前AP消耗0','推进并解锁奏章Ⅱ「不可逆废弃孔 伊底」对应自由关卡',{...fgoReview20261122,source:'https://api.biligame.com/news/18620.action',dateLabel:'11月24日 19:00 — 12月1日 13:59',deadlineLabel:'12/01 13:59'});
addReviewedEvent20261025('fgo','fgo-road-to-final-oc2-monte-cristo','Road to 终章 · 奏章Ⅱ 岩窟王 基督山推荐召唤','奏章Ⅱ基督山召唤','推荐召唤','2026-11-24T19:00:00+08:00','2026-12-01T14:00:00+08:00','参与奏章Ⅱ篇纪念推荐召唤。','★5岩窟王 基督山、★4亚历山德罗·迪·卡利奥斯特罗及限时概念礼装概率提升；通关奏章Ⅱ后剧情限定礼装进入推荐范围。','概率提升：岩窟王 基督山、卡利奥斯特罗及相关礼装','解锁召唤功能，持有圣晶石或呼符；部分礼装推荐需通关奏章Ⅱ',{...fgoReview20261122,source:'https://api.biligame.com/news/18621.action',dateLabel:'11月24日 19:00 — 12月1日 13:59',deadlineLabel:'12/01 13:59'});
addReviewedEvent20261025('fgo','fgo-caster-coronation-prelude','冠位戴冠战：Caster · 开幕前夕纪念','Caster冠位战应援','养成应援','2026-11-24T19:00:00+08:00','2026-12-10T14:00:00+08:00','利用Caster职阶强化、修炼场与任务支援，为12月3日开幕的冠位戴冠战做准备。','活动至12月10日13:59。每日任务追加魔术师养成兑换券的窗口为11月25日00:00至12月8日23:59；纯登录奖励按统一规则不展示。','Caster职阶养成加成、修炼场/AP优惠与魔术师养成兑换券','按公告解锁对应Caster强化、修炼场与任务内容',{...fgoReview20261122,source:'https://api.biligame.com/news/18622.action',dateLabel:'11月24日 19:00 — 12月10日 13:59',deadlineLabel:'12/10 13:59',timing:'总体活动至12月10日13:59；每日任务追加兑换券为11月25日00:00—12月8日23:59。'});
addReviewedEvent20261025('fgo','fgo-caster-coronation-summon','冠位戴冠战：Caster推荐召唤','Caster冠位召唤','推荐召唤','2026-11-24T19:00:00+08:00','2026-12-10T14:00:00+08:00','17种卡池同时推荐包含限定从者在内的41骑Caster职阶从者。','各卡池独立计算确定召唤；对象从者测试关卡同期开放，但按干员试用统一排除规则不另建条目。','41骑Caster职阶从者的对应推荐召唤','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261122,source:'https://api.biligame.com/news/18623.action',dateLabel:'11月24日 19:00 — 12月10日 13:59',deadlineLabel:'12/10 13:59'});
addReviewedEvent20261025('fgo','fgo-over-same-sky-november','OVER THE SAME SKY -NOVEMBER- 推荐召唤','同一片天空11月召唤','推荐召唤','2026-11-24T19:00:00+08:00','2026-12-08T14:00:00+08:00','参与关西区域英灵星行纪念推荐召唤。','限定从者宫本武藏、伊什塔尔、埃列什基伽勒等与关西区域特别概念礼装进入本期召唤；详细组合与日替以游戏内为准。特别兑换券登录发放按统一签到规则不展示。','公告所列从者与关西区域英灵星行概念礼装','解锁召唤功能，持有圣晶石或呼符',{...fgoReview20261122,source:'https://api.biligame.com/news/18619.action',dateLabel:'11月24日 19:00 — 12月8日 13:59',deadlineLabel:'12/08 13:59'});

const genshinPatch20261122={
 'gs-72-pressure-cubes':{checked:REVIEW_CHECKED_20261122,start:'2026-11-20',startAt:'2026-11-20T10:00:00+08:00',end:'2026-11-30',endAt:'2026-11-30T04:00:00+08:00',source:'https://www.taptap.cn/moment/872242613523056958',official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号7.2活动速递第二期官方图片实际读取',dateLabel:'11月20日 10:00 — 11月30日 03:59',deadlineLabel:'11/30 03:59',detail:'参与挖掘与挑战，完成活动目标获取奖励。官方活动速递图片确认精确窗口；参与条件与逐阶段解锁以游戏内说明为准。'},
 'gs-72-photo-record':{checked:REVIEW_CHECKED_20261122,name:'历影定格录',short:'历影定格录',start:'2026-11-27',startAt:'2026-11-27T10:00:00+08:00',end:'2026-12-07',endAt:'2026-12-07T04:00:00+08:00',source:'https://www.taptap.cn/moment/872242613523056958',official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号7.2活动速递第二期官方图片实际读取',dateLabel:'11月27日 10:00 — 12月7日 03:59',deadlineLabel:'12/07 03:59',desc:'完成留影挑战，获取活动奖励。',detail:'官方活动速递图片确认精确窗口；拍摄规则、阶段解锁与参与条件以单项公告和游戏内说明为准。'},
 'gs-72-ley-line-overflow':{checked:REVIEW_CHECKED_20261122,start:'2026-12-07',startAt:'2026-12-07T04:00:00+08:00',end:'2026-12-14',endAt:'2026-12-14T04:00:00+08:00',source:'https://www.taptap.cn/moment/872242613523056958',official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号7.2活动速递第二期官方图片实际读取',dateLabel:'12月7日 04:00 — 12月14日 03:59',deadlineLabel:'12/14 03:59',detail:'消耗原粹树脂领取藏金之花或启示之花秘宝奖励时获得双倍产出，每天共可享受3次双倍掉落机会。'}
};
for(const [id,fields] of Object.entries(genshinPatch20261122)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-11-22 Genshin event: '+id);
 Object.assign(event,fields);delete event.datePrecision;delete event.lastDay;
}
const genshinReview20261122={checked:REVIEW_CHECKED_20261122,source:'https://www.taptap.cn/app/168332/topic?sort=created&type=official',official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号单项公告与官方图片实际读取',externalActivity:false};
addReviewedEvent20261025('genshin','gs-72-phase2-character-wishes','7.2下半角色活动祈愿 · 华黍由仪 / 呀吼吼博物志','7.2下半角色祈愿','角色活动祈愿','2026-11-24T18:00:00+08:00','2026-12-15T15:00:00+08:00','兹白与莉奈娅分别在两期同期角色活动祈愿中概率提升。','两期角色活动祈愿共享保底次数；同期4星为叶洛亚、爱诺、凝光。且试身手属于试用活动，按统一规则不另建条目。','概率提升：兹白、莉奈娅、叶洛亚、爱诺、凝光','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinReview20261122,source:'https://www.taptap.cn/moment/872242613523056958',dateLabel:'11月24日 18:00 — 12月15日 14:59',deadlineLabel:'12/15 14:59'});
addReviewedEvent20261025('genshin','gs-72-phase2-weapon-wish','7.2下半神铸赋形 · 朏魄含光 / 霜结的誓金枝','7.2下半武器祈愿','武器活动祈愿','2026-11-24T18:00:00+08:00','2026-12-15T15:00:00+08:00','朏魄含光、霜结的誓金枝及公告所列4星武器概率提升。','5星武器可使用神铸定轨；定轨、命定值及保底继承规则以祈愿详情为准。','概率提升：朏魄含光、霜结的誓金枝及公告所列4星武器','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinReview20261122,source:'https://www.taptap.cn/moment/872242613523056958',dateLabel:'11月24日 18:00 — 12月15日 14:59',deadlineLabel:'12/15 14:59'});
addReviewedEvent20261025('genshin','gs-72-recorded-wish','集录祈愿 · 炎天铸名','炎天铸名集录祈愿','集录祈愿','2026-11-24T18:00:00+08:00','2026-12-15T15:00:00+08:00','在本期集录祈愿范围中自主定轨1个5星角色或武器。','5星角色范围含瓦雷莎、恰斯卡、希诺宁、玛拉妮、基尼奇；5星武器范围以官方图片与单项公告为准。集录祈愿与溯光祈愿共享保底，和其他祈愿相互独立。','本期定轨5星角色或武器及公告所列4星范围','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinReview20261122,source:'https://www.taptap.cn/moment/872242390428027311',official:'https://www.taptap.cn/moment/872242390428027311',dateLabel:'11月24日 18:00 — 12月15日 14:59',deadlineLabel:'12/15 14:59'});
addReviewedEvent20261025('genshin','gs-tcg-hot-battle-clever-race','七圣召唤 · 热斗模式：奇策竞驰','奇策竞驰','七圣召唤','2026-11-21T10:00:00+08:00','2026-12-07T04:00:00+08:00','使用本期热斗特殊规则参与七圣召唤对局。','投掷阶段直接获得4个万能元素和4个不同随机元素；每回合第一张行动牌费用-2，切换角色总是快速行动。','幸运牌币等奖励；数量以活动界面为准','冒险等阶≥32级，完成序章第三幕「巨龙与自由之歌」和世界任务「骰子、猫与卡牌的战场」',{...genshinReview20261122,source:'https://www.taptap.cn/moment/872238992341340157',official:'https://www.taptap.cn/moment/872238992341340157',dateLabel:'11月21日 10:00 — 12月7日 03:59',deadlineLabel:'12/07 03:59'});

for(const update of [
 ['wow','11月22日复核WoWDB LIVE与Wowhead正式服事件日历：军团再临时光漫游、11月24日世界任务周的美服原始窗口未变，继续映射为国服同周周四05:00结束；周年、感恩节、冬幕节继续只作外服日期参考。WoWDB LIVE当前未给出足以替换既有远期窗口的完整稳定排期，因此未猜测新增远期周常；军团再临副本池与国服机制仍待游戏内核对。'],
 ['ff14','11月22日读取国服官方新闻与黄金试炼实时配置：新增金曦冒险录·银冬将至，因8.0维护日未公布而不生成截止倒计时；新增黄金试炼第90期，指定万魔殿炼净之狱1，挑战至11月22日23:59:59、网页登记至11月26日13:00。'],
 ['endfield','11月22日读取终末地国服新版本导览与前瞻节目情报：新增11月21日20:00至11月25日06:00网页导览奖励，并只标记「穿越甚大蘑境与你相逢」11月25日开放日。小刻、旧水坝和阵列建设「旧伤弥合」已预告，具体活动起止等待正式公告。'],
 ['arknights','11月22日读取国服SideStory「雪山降临1101」复刻公告：关卡11月22日04:00至12月2日03:59，兑换与时装至12月6日03:59，并区分关卡、商店和时装截止。签到、登录赠礼和干员试用继续统一隐藏。'],
 ['fgo','11月22日读取国服官方公开新闻接口：新增Rider/Assassin冠位战风暴罐0消耗与两组召唤，及11月24日起奏章Ⅱ回顾、岩窟王基督山、Caster开幕前夕/推荐召唤和OVER THE SAME SKY-NOVEMBER。所有纯登录奖励继续排除。'],
 ['genshin','11月22日实际读取国服7.2活动速递长图和单项公告：校正压力方块、历影定格录、地脉移涌精确时刻，新增下半角色/武器/集录祈愿与七圣召唤奇策竞驰；且试身手按试用排除，已公布更新日但没有截止的版本节点不推算。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 game.checked=REVIEW_CHECKED_20261122;game.note=update[1];
}

// Fixed deadlines for weekly resets and announced maintenance dates (UTC+8).
const STANDARD_DEADLINE_HOURS={wowWeekly:'05:00',endfieldMaintenance:'06:00'};
for(const e of GAME_EVENTS){
 const wow=e.game==='wow'&&e.weeklyResetDate;
 const endfield=e.game==='endfield'&&e.boundaryDate;
 if(!wow&&!endfield)continue;
 const date=wow?e.weeklyResetDate:e.boundaryDate;
 const clock=wow?STANDARD_DEADLINE_HOURS.wowWeekly:STANDARD_DEADLINE_HOURS.endfieldMaintenance;
 e.cutoffBasis='fixed-schedule';
 e.cutoffChecked=wow?(e.checked||REVIEW_CHECKED_20261108):'2026-10-14';
 e.endAt=date+'T'+clock+':00+08:00';
 e.end=date;
 delete e.datePrecision;
 delete e.lastDay;
 delete e.boundaryDate;
 e.deadlineLabel=date.slice(5).replace('-','/')+' '+clock;
 const opening=(e.dateLabel||e.start).split(' — ')[0];
 e.dateLabel=opening+' — '+date+' '+clock+(wow?'':' · 维护前');
 if(wow)e.timing='周常每周四北京时间05:00结束。';
 else e.timing=[e.timing,'版本维护前活动截至'+date+' 06:00（北京时间）。'].filter(Boolean).join(' ');
 if(endfield){
  for(const field of ['desc','detail'])if(e[field])e[field]=e[field].replaceAll('具体关服时刻待公告','维护开始时间为06:00').replaceAll('维护时刻仍待官方公告','维护开始时间为06:00').replaceAll('具体时刻待公告','维护开始时间为06:00').replaceAll('维护时刻仍待公告','维护开始时间为06:00');
 }
}

// Participation location is explicit metadata, independent of rewards or links.
// Legacy web campaigns include mixed in-game tasks with separate website entry.
const EXTERNAL_ACTIVITY_IDS=new Set([
 'autumn','autumn-wishes','starlight-double','wow-adventure-handbook',
 'ff14-monthcard-gifts','ff14-monthcard-offer','ff14-monthcard-lottery',
 'ff14-pailifang','ff14-gold84-duty','ff14-gold84-draw',
 'ff14-fanfest3-register','ff14-fanfest3-keynote',
 'end-web-fusion','end-preview-gift','ark-sea-creation',
 'gs-anniversary-web','gs-miliastra-web','hsr-web-joy'
]);
for(const e of GAME_EVENTS){
 if(typeof e.externalActivity!=='boolean')e.externalActivity=EXTERNAL_ACTIVITY_IDS.has(e.id);
}
for(const e of GAME_EVENTS){
 if(e.parentEvent&&GAME_EVENTS.find(parent=>parent.id===e.parentEvent)?.externalActivity)e.externalActivity=true;
}

// Star Rail banners and recurring challenge cycles are outside this calendar.
// Keep source history while excluding current, future and archived windows.
const HSR_EXCLUDED_EVENT_TYPES=new Set(['跃迁','活动跃迁','角色跃迁','光锥跃迁','挑战轮换','挑战节点']);
for(const e of GAME_EVENTS){
 if(e.game==='hsr'&&HSR_EXCLUDED_EVENT_TYPES.has(e.type))e.excludedFromCalendar=true;
}

// Operator trials are excluded across current, future and archived windows.
const OPERATOR_TRIAL_EVENT_TYPES=new Set(['干员试用','干员试用活动','干员试用演练']);
for(const e of GAME_EVENTS){
 if(e.operatorTrialActivity===true||OPERATOR_TRIAL_EVENT_TYPES.has(e.type)){
  e.operatorTrialActivity=true;
  e.excludedFromCalendar=true;
 }
}

// Sign-in and login-only reward campaigns are excluded for every game.
// Mixed campaigns keep their independent tasks, bonuses and gameplay.
const SIGNIN_EVENT_TYPES=new Set(['签到','签到活动','网页签到','登录签到','累计登录','登录奖励','登录福利','登录活动']);
const NON_SIGNIN_CAMPAIGN_UPDATES={
 'winds':{
  desc:'10–89级经验 +20%，声望 +50%（两项新声望除外）。',
  detail:'活动在每周服务器重启时开启、结束。祖尔加拉的部队与托卡船长的至交血誓不享受声望加成。90级以下通过任务与拾取获得神秘背包，每日首个为完好背包。经验药水可再加10%，战团绑定；属性与元素药水不能用于团本、大秘境及评级PvP。'
 },
 'end-npu-gift':{
  type:'限时任务',desc:'参与各类玩法，领取干员与武器馈赠。',condition:'完成对应玩法任务'
 },
 'fgo-3300-downloads':{
  desc:'利用纪念活动期间的限时养成与AP消耗优惠。',
  detail:'种火、幕间、强化关卡及其他养成优惠具体窗口以国服说明为准。',
  rewards:'养成与AP消耗优惠',condition:'各类关卡的具体资格以国服活动页面与玩法解锁条件为准',
  timing:'纪念活动总窗口10月8日维护后—10月22日13:59。永久新增职阶星图任务、风暴罐月度交换不会随本期活动结束消失。'
 },
 'hsr-pet-warp':{
  desc:'使用潮玩礼券参与幻宠抽取。',detail:'抽取奖励与礼券使用规则见游戏内。',rewards:'猫猫狸、奇美拉等幻宠'
 },
 'fgo-assassin-celebration':{
  type:'限时任务',
  detail:'冠位战本体常驻；限时福利至10月22日13:59。选定1骑Assassin冠位可得3圣晶石，通关任务最多18个占星茶壶；首批任务10月15日维护后—16日23:59，17、18、19、20日各当天完成，最后批次21日00:00—22日13:59，各批最多3次。任务领取至10月29日13:59，占星茶壶使用至11月30日23:59。注意自动使用风暴罐设为ON时，0消耗期间仍会使用风暴罐以获得星光之砂。永久追加任务不在本期结束时消失。',
  rewards:'3圣晶石、最多18占星茶壶；冠位钻研战风暴罐0消耗',
  condition:'冠位战须通关奏章序幕 Ordeal Call 0；任务能否完成取决于主线进度及冠位选定资格。',
  timing:'限时挑战及任务至10月22日13:59；已完成任务领取至10月29日13:59；占星茶壶至11月30日23:59使用。永久关卡、特殊任务继续开放。'
 },
 'fgo-halloween2026-prelude':{
  desc:'提前强化活动加成从者，利用限时牵绊和养成优惠。',
  detail:'活动总期10月17日19:00—31日13:59。对象从者牵绊获得量+20%只到10月22日13:59，冠位戴冠战不在对象内。10月22日维护后—31日13:59对象从者强化大成功/极大成功率2倍，指定强化关卡和幕间AP减半。魔术礼装「万圣节王室成员」10月22日维护后常驻追加，通关第2部序章的指定章节可免费交换，不设本期交换期限。万圣节主体仅已公布10月22日开幕，未推算结束日期。',
  rewards:'指定从者牵绊及养成优惠',condition:'加成按官方名单与关卡解锁条件',
  timing:'牵绊+20%至10月22日13:59；强化优惠为10月22日维护后—31日13:59。'
 }
};
for(const e of GAME_EVENTS){
 if(NON_SIGNIN_CAMPAIGN_UPDATES[e.id])Object.assign(e,NON_SIGNIN_CAMPAIGN_UPDATES[e.id]);
 if(e.signInActivity===true||SIGNIN_EVENT_TYPES.has(e.type)){
  e.signInActivity=true;
  e.excludedFromCalendar=true;
 }
}
for(const e of GAME_EVENTS){
 if(e.parentEvent&&GAME_EVENTS.find(parent=>parent.id===e.parentEvent)?.excludedFromCalendar)e.excludedFromCalendar=true;
}

// Weekly review 2026-11-29. Starts described only as “after version update”
// stay date-only; maintenance-relative endings remain unknown until a dated
// maintenance notice exists. Sign-in and operator-trial items are not added.
const REVIEW_CHECKED_20261129='2026-11-29';

const wowAnniversary=GAME_EVENTS.find(e=>e.id==='wow-us-anniversary-2026');
if(!wowAnniversary)throw new Error('Missing WoW anniversary event');
Object.assign(wowAnniversary,{
 checked:REVIEW_CHECKED_20261129,
 source:'https://wow.blizzard.cn/news/24316098/index.html',
 official:'https://wow.blizzard.cn/news/24316098/index.html',
 verification:'魔兽世界国服官方22周年公告实际读取',
 confirmed:true,
 dateLabel:'11月17日 — 12月8日 · 国服官方日期',
 deadlineLabel:'12/08 · 仅列日期',
 detail:'国服官方公告确认11月17日至12月8日在塔纳利斯时光之穴举行。活动期间自动获得10%经验与声望增益；每日完成“庆祝便是乐趣！”后总增益提高到20%。公告只列日期，未公布固定开闭时刻，不生成秒级倒计时。',
 rewards:'时空扭曲徽章、荣耀印记、远古魔力、抛光的宠物符咒及周年收藏奖励',
 condition:'从节日欢庆者处接取引导任务，通过奥格瑞玛或暴风城传送门前往时光之穴'
});
delete wowAnniversary.scheduleReference;
delete wowAnniversary.usCalendar;

for(const id of ['wow-adventure-handbook','wow-us-wq-20261126','wow-us-bfa-20261210','wow-us-sl-20261231','wow-darkmoon-202612']){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-11-29 WoW review event: '+id);
 event.checked=REVIEW_CHECKED_20261129;
 if(event.usCalendar)event.usCalendar={...event.usCalendar,checked:REVIEW_CHECKED_20261129};
}
const wowWeekly20261129={checked:REVIEW_CHECKED_20261129,confirmed:true,source:'https://www.wowhead.com/events',crossSource:'https://www.wowdb.com/world-events/weekly/',verification:'Wowhead LIVE与WoWDB LIVE美服正式服事件日历实际读取；按用户指定映射国服周常窗口',externalActivity:false,startAt:null,cutoffBasis:'fixed-schedule',timing:'周常每周四北京时间05:00结束。'};
addReviewedEvent20261025('wow','wow-us-pet-20261203','宠物对战奖励周','宠物对战奖励周','奖励周','2026-12-03','2026-12-10T05:00:00+08:00','活动期间宠物对战经验提高；具体任务与奖励以国服游戏内为准。','美服LIVE日历原始窗口为12月1日07:00至12月8日06:00（America/Los_Angeles，冬令时）；按用户指定的地区轮换规则映射为国服同周周四至下周周四05:00。','本期宠物对战奖励；数量以国服游戏内为准','解锁宠物对战并满足当期周常任务条件',{...wowWeekly20261129,weeklyResetDate:'2026-12-10',dateLabel:'2026-12-03 — 2026-12-10 05:00',deadlineLabel:'12/10 05:00',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-01T07:00:00-08:00',endLocal:'2026-12-08T06:00:00-08:00',checked:REVIEW_CHECKED_20261129}});
addReviewedEvent20261025('wow','wow-us-bg-20261203','战场奖励周','战场奖励周','奖励周','2026-12-03','2026-12-10T05:00:00+08:00','参与随机战场获取当期额外奖励。','美服LIVE日历原始窗口为12月1日07:00至12月8日06:00（America/Los_Angeles，冬令时）；与宠物对战奖励周并行，按用户指定规则映射国服周常窗口。','本期战场奖励；数量以国服游戏内为准','解锁随机战场并满足当期周常任务条件',{...wowWeekly20261129,weeklyResetDate:'2026-12-10',dateLabel:'2026-12-03 — 2026-12-10 05:00',deadlineLabel:'12/10 05:00',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-01T07:00:00-08:00',endLocal:'2026-12-08T06:00:00-08:00',checked:REVIEW_CHECKED_20261129}});
addReviewedEvent20261025('wow','wow-core-echoes-open','至暗之夜：世界之核的回响','世界之核的回响','版本节点','2026-12-03',null,'国服于12月3日上线“世界之核的回响”内容更新。','官方只公布12月3日上线日期，未公布固定开服时刻；这里只标开放日。更新包含新剧情战役、奇闻之境更新、游学探奇、紊乱时间流和万奥宝典扩增。','新剧情、奇闻之境、游学探奇与万奥宝典内容','更新客户端并满足各玩法前置条件',{checked:REVIEW_CHECKED_20261129,source:'https://wow.blizzard.cn/news/24317679/index.html',official:'https://wow.blizzard.cn/news/24317679/index.html',verification:'魔兽世界国服官方内容更新公告实际读取',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月3日上线 · 仅列开放日',externalActivity:false});
addReviewedEvent20261025('wow','wow-turbulent-timeways-202612','紊乱时间流 · 八周活动','紊乱时间流','时光漫游活动','2026-12-03',null,'在连续时光漫游周中叠加时间流学识与时间流精通。','国服官方确认活动随12月3日内容更新同步启动并持续八周，但未公布统一精确结束时刻；不按周数反推秒级截止。任意四周保持时间流精通可获得“紊乱时间流之主 VI”成就与坐骑。','驭空术坐骑永恒鹦鹉玛奇特、时空漫游住宅装饰及当期奖励','完成时空漫游地下城；任意四周保持时间流精通以完成综合成就',{checked:REVIEW_CHECKED_20261129,source:'https://wow.blizzard.cn/news/24317679/index.html',official:'https://wow.blizzard.cn/news/24317679/index.html',verification:'魔兽世界国服官方内容更新公告实际读取',startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月3日上线后 — 持续八周 · 精确截止待公告',externalActivity:false});
addReviewedEvent20261025('wow','wow-find-teammates-2026','测一测找队友','测一测找队友','官网活动','2026-10-06','2026-12-01','在国服官方活动页完成测试并寻找适合的队友。','国服当前活动页列出10月6日至11月30日，只公布日期而未给固定时刻；按完整日期显示，不生成秒级倒计时。','测试与组队匹配体验；是否有额外奖励以活动页面为准','通过魔兽世界国服当前活动页参与',{checked:REVIEW_CHECKED_20261129,source:'https://wow.blizzard.cn/h5/20260911/event/',official:'https://wow.blizzard.cn/h5/20260911/event/',verification:'魔兽世界国服当前活动页实际读取',startAt:null,startPrecision:'day',datePrecision:'day',lastDay:'2026-11-30',dateLabel:'10月6日 — 11月30日 · 仅列日期',deadlineLabel:'11/30 · 仅列日期',externalActivity:true});

const ffReview20261129={checked:REVIEW_CHECKED_20261129,verification:'FF14国服官方公告与专题实际读取',externalActivity:false};
addReviewedEvent20261025('ff14','ff14-moogle-phase2','莫古莫古★大收集 · 天文的行路 第2阶段','莫古莫古第2阶段','收集活动','2026-12-01T16:00:00+08:00','2027-01-12T16:00:00+08:00','完成指定副本、指南书任务与小莫古挑战，收集稀少神典石：天文2章。','第1阶段票据可继续使用；第2阶段起还可用30个天文2章神典石兑换1张交换票据。兑换呜噜怪角笛需要100个天文2章神典石与10张票据。活动受维护影响时实际开启可能延迟。','呜噜怪角笛、渡渡鸟角笛、钻石玲龙魔笛及专题所列兑换奖励','解锁对应副本或玩法，并从旅行莫古力处取得本期指南书',{...ffReview20261129,source:'https://cqnews.web.sdo.com/api/news/newsDetail?gameCode=ff&id=395921',official:'https://actff1.web.sdo.com/project/20261118mogmog/59xh7egc29ya/index.html',dateLabel:'12月1日 16:00 — 2027年1月12日 15:59',deadlineLabel:'1/12 15:59'});
for(const id of ['ff14-moogle-guide-claim','ff14-moogle-exchange']){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing FF14 Moogle child event: '+id);
 event.parentEvent='ff14-moogle-phase2';
 event.checked=REVIEW_CHECKED_20261129;
 event.source='https://actff1.web.sdo.com/project/20261118mogmog/59xh7egc29ya/index.html';
}
const gold91={checked:REVIEW_CHECKED_20261129,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第91期实时配置（GetCurrentActive）与规则核对；背水咖啡厅交叉核对',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold91-duty','黄金的试炼 第91期 · 山中战线泽梅尔要塞','黄金试炼91期','网页活动挑战','2026-11-27T13:00:00+08:00','2026-11-30T00:00:00+08:00','以等级同步方式通关山中战线泽梅尔要塞，取得本期网页登记资格。','指定副本完成期至11月29日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在12月3日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与坐骑、宠物或实物等奖励抽取','正式账号，解锁山中战线泽梅尔要塞，并以等级同步方式完成',{...gold91,dateLabel:'11月27日 13:00 — 11月29日 23:59:59',deadlineLabel:'11/29 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold91-register','黄金的试炼 第91期 · 网页登记','黄金试炼登记','网页领奖','2026-11-27T13:00:00+08:00','2026-12-03T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold91,parentEvent:'ff14-gold91-duty',dateLabel:'11月27日 13:00 — 12月3日 13:00',deadlineLabel:'12/03 13:00'});
addReviewedEvent20261025('ff14','ff14-gold91-draw','黄金的试炼 第91期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-12-03T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从12月3日13:00开始；结果查询至12月4日13:00。虚拟奖励进入奖励仓库，实物获奖者须按专题规则填写收货信息。','黄金坐骑、黄金大河狸、实物及幸运奖品，以实际抽取结果为准','在第91期登记截止前成功登记',{...gold91,parentEvent:'ff14-gold91-duty',milestone:true,dateLabel:'12月3日 13:00 起抽取'});
addReviewedEvent20261025('ff14','ff14-producer-letter-94','第94期制作人来信 · 国服同步转播','第94期制作人来信','直播','2026-12-04T19:00:00+08:00',null,'观看第94期制作人来信国服同步转播。','直播围绕《银海之天舟》计划更新的角色创建系统并结合实机演示；官方注明时间可能按实际情况调整。','版本开发情报与实机演示','通过公告所列Bilibili直播间观看',{checked:REVIEW_CHECKED_20261129,source:'https://cqnews.web.sdo.com/api/news/newsDetail?gameCode=ff&id=395868',official:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/395868',verification:'FF14国服官方转播公告实际读取',externalActivity:true,milestone:true,dateLabel:'12月4日 19:00 开始'});

const endOfficial20261129={checked:REVIEW_CHECKED_20261129,source:'https://endfield.hypergryph.com/news/5979',official:'https://endfield.hypergryph.com/news/5979',verification:'终末地国服官方版本更新说明实际读取',externalActivity:false};
const endVersionOpen=GAME_EVENTS.find(e=>e.id==='end-mushroom-version-open');
if(!endVersionOpen)throw new Error('Missing Endfield version node');
Object.assign(endVersionOpen,{...endOfficial20261129,detail:'官方确认11月25日06:00—12:00停机维护；开服可能提前或延迟，因此这里只保留11月25日版本开放日，不把预计12:00写成固定开服时刻。',dateLabel:'11月25日版本更新后 · 仅列开放日'});
addReviewedEvent20261025('endfield','end-kokodayo-banner','锻砧、行囊与蜜糖 · 小刻特许寻访','小刻特许寻访','特许寻访','2026-11-25','2026-12-23T12:00:00+08:00','参与小刻概率提升特许寻访。','版本更新后开放，官方未把维护预计结束时刻作为固定开池时刻。小刻占当期6星概率提升范围；同期作战演练属于干员试用，按统一规则不另建条目。','概率提升：6星干员小刻','解锁特许寻访并持有相应寻访资源',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 12月23日 11:59',deadlineLabel:'12/23 11:59'});
addReviewedEvent20261025('endfield','end-free-claim-kokodayo','恣游申领 · 甜美交易','恣游申领','武器申领','2026-11-25',null,'在恣游申领中申领概率提升6星长柄武器甜美交易。','版本更新后开放，于从“锻砧、行囊与蜜糖”起计算的3次特许寻访后结束。官方未给统一日历日期，不把相对期数换算成固定截止。','概率提升：甜美交易（长柄武器）','解锁武器申领并持有相应申领资源',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 3次特许寻访后 · 截止日期待公告'});
addReviewedEvent20261025('endfield','end-gilberta-rerun-1','致每一个飘游之愿 · 洁尔佩塔重构寻访1','洁尔佩塔重构寻访','重构寻访','2026-11-25','2026-12-16T12:00:00+08:00','参与洁尔佩塔概率提升重构寻访。','版本更新后开放，至12月16日11:59；官方未把维护预计结束时刻作为固定开池时刻。','概率提升：6星干员洁尔佩塔','解锁重构寻访并持有相应寻访资源',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 12月16日 11:59',deadlineLabel:'12/16 11:59'});
addReviewedEvent20261025('endfield','end-mission-delivered-claim-1','飘行申领 · 使命必达重构申领1','使命必达申领','重构申领','2026-11-25','2026-12-16T12:00:00+08:00','申领概率提升6星施术单元使命必达。','版本更新后开放，至12月16日11:59；全部可能出现的6星武器范围以官方公告为准。','概率提升：使命必达（施术单元）','解锁重构申领并持有相应申领资源',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 12月16日 11:59',deadlineLabel:'12/16 11:59'});
addReviewedEvent20261025('endfield','end-rossi-rerun-1','绯红瑰宝 · 洛茜重构寻访1','洛茜重构寻访','重构寻访','2026-12-16T12:00:00+08:00',null,'参与洛茜概率提升重构寻访。','12月16日12:00开放，官方只写至版本更新维护前；下一次维护日期未知，不推算截止。','概率提升：6星干员洛茜','解锁重构寻访并持有相应寻访资源',{...endOfficial20261129,dateLabel:'12月16日 12:00 — 版本更新维护前 · 日期待公告'});
addReviewedEvent20261025('endfield','end-wolfs-blood-claim-1','赤獠申领 · 狼之绯重构申领1','狼之绯申领','重构申领','2026-12-16T12:00:00+08:00',null,'申领概率提升6星单手剑狼之绯。','12月16日12:00开放，官方只写至版本更新维护前；下一次维护日期未知，不推算截止。','概率提升：狼之绯（单手剑）','解锁重构申领并持有相应申领资源',{...endOfficial20261129,dateLabel:'12月16日 12:00 — 版本更新维护前 · 日期待公告'});
addReviewedEvent20261025('endfield','end-honeycake-prayer','蜜饼是我的祈愿','蜜饼祈愿','叙事活动','2026-11-25',null,'完成支线任务“蜜饼是我的祈愿”领取叙事活动奖励。','活动页面在本版本期间开放；页面下线后，满足条件仍可在任务中继续体验支线并获取奖励。官方未公布版本结束日期，不推算截止。','嵌晶玉×600、初级认知载体等奖励','推进版本剧情并满足支线任务参与条件',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 本版本期间 · 截止待公告'});
addReviewedEvent20261025('endfield','end-array-healing','阵列建设：旧伤弥合','旧伤弥合','建设活动','2026-11-25',null,'通过集成工业生产建设物资，推进重建禁区并完成建设任务。','本版本期间开放；结束后无法继续完成建设任务或领取对应奖励，但仍可游玩重建禁区并取得建设进度奖励。版本结束日期未公布。','嵌晶玉×1000、高阶培养自选箱Ⅱ、存续的痕迹、起源锻造液·Ⅰ型、高级认知载体','推进版本任务并解锁重建禁区与相关工业技术',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 本版本期间 · 截止待公告'});
addReviewedEvent20261025('endfield','end-mushroom-intro','蘑菇！蕈类！真菌！','蘑菇引入活动','引入活动','2026-11-25','2026-12-23T12:00:00+08:00','在武陵旧水坝区域完成指定任务，领取引入活动奖励。','版本更新后开放，至12月23日12:00；开始时刻随实际开服，未使用预计维护结束时刻。','嵌晶玉×1200、存续的痕迹','进入武陵旧水坝并完成活动指定任务',{...endOfficial20261129,startAt:null,startPrecision:'version',dateLabel:'11月25日版本更新后 — 12月23日 12:00',deadlineLabel:'12/23 12:00'});
addReviewedEvent20261025('endfield','end-sanity-supply-dec1','理智补给 · 12月第一期','理智补给12月Ⅰ','养成应援','2026-12-09T04:00:00+08:00','2026-12-16T04:00:00+08:00','每日完成指定任务领取理智补给奖励。','本期为12月9日04:00至12月16日04:00；属于实际游戏任务，不是纯登录签到。','理智消耗许可、应急理智加强剂','活动期间每日完成指定任务',{...endOfficial20261129,dateLabel:'12月9日 04:00 — 12月16日 04:00',deadlineLabel:'12/16 04:00'});
addReviewedEvent20261025('endfield','end-sanity-supply-dec2','理智补给 · 12月第二期','理智补给12月Ⅱ','养成应援','2026-12-31T04:00:00+08:00','2027-01-07T04:00:00+08:00','每日完成指定任务领取理智补给奖励。','本期为12月31日04:00至2027年1月7日04:00；属于实际游戏任务，不是纯登录签到。','理智消耗许可、应急理智加强剂','活动期间每日完成指定任务',{...endOfficial20261129,dateLabel:'12月31日 04:00 — 2027年1月7日 04:00',deadlineLabel:'1/07 04:00'});
addReviewedEvent20261025('endfield','end-arena-tournament','方兴！竞技大会！','竞技大会','挑战活动','2026-12-16T12:00:00+08:00',null,'完成系列挑战关卡，领取竞技大会奖励。','12月16日12:00开放，12月18日04:00更新活动内容；官方只写至版本更新维护前，下一维护日未知。','嵌晶玉×1200、头像框·摘冠者的耀星、高阶培养自选箱Ⅱ、存续的痕迹、高级认知载体','解锁活动并完成对应挑战关卡',{...endOfficial20261129,dateLabel:'12月16日 12:00 — 版本更新维护前 · 日期待公告',timing:'活动内容于12月18日04:00更新。'});
addReviewedEvent20261025('endfield','end-lucky-carrot','“幸运萝卜”的妙趣游乐','幸运萝卜游乐','趣味活动','2026-12-16T12:00:00+08:00',null,'体验巫术乐园系列产品，完成挑战并兑换奖励。','12月16日12:00开放，12月23日04:00更新活动内容；官方只写至版本更新维护前，下一维护日未知。','嵌晶玉×1000、高阶培养自选箱Ⅱ、存续的痕迹、高级认知载体','解锁活动，完成游乐挑战并使用萝卜大钞兑换',{...endOfficial20261129,dateLabel:'12月16日 12:00 — 版本更新维护前 · 日期待公告',timing:'活动内容于12月23日04:00更新。'});
addReviewedEvent20261025('endfield','end-marcher-report','行军者的报到','行军者报到','馈赠任务','2026-12-16T12:00:00+08:00',null,'登录游戏并参与各类玩法，完成馈赠任务。','本活动包含实际玩法任务，不按纯登录签到排除。官方只写至版本更新维护前，下一维护日未知。','满潜能5星干员米米诺、满潜能5星武器明日之星','活动期间登录并完成公告所列玩法任务',{...endOfficial20261129,dateLabel:'12月16日 12:00 — 版本更新维护前 · 日期待公告'});
addReviewedEvent20261025('endfield','end-sort-gifts-web','分拣吧！管礼员','分拣礼盒','网页活动','2026-12-23T12:00:00+08:00',null,'在网页活动中分拣传送带礼盒并完成关卡。','12月23日12:00开放，官方只写至版本更新维护前，下一维护日未知；实际网页入口与更细条件以开放公告为准。','嵌晶玉×300、折金票','登录网页活动并完成分拣关卡',{...endOfficial20261129,externalActivity:true,dateLabel:'12月23日 12:00 — 版本更新维护前 · 日期待公告'});
addReviewedEvent20261025('endfield','end-monument-tyrant','丰碑揭示·暴虐','丰碑揭示暴虐','限时挑战','2026-12-02T12:00:00+08:00','2026-12-23T04:00:00+08:00','在影拓丰碑的暴君武装系列完成对应挑战。','12月2日12:00开放，12月9日04:00更新第二个关卡；限时奖励窗口至12月23日04:00。','嵌晶玉×1200、高阶培养自选箱Ⅱ等奖励','解锁影拓丰碑并完成暴君武装系列对应挑战',{...endOfficial20261129,dateLabel:'12月2日 12:00 — 12月23日 04:00',deadlineLabel:'12/23 04:00',timing:'第二个关卡于12月9日04:00开放。'});
addReviewedEvent20261025('endfield','end-secret-walker-fungi','密境行者特别篇 · 菌类秘事','菌类秘事','开放节点','2026-12-27T12:00:00+08:00',null,'开放密境行者特别篇新空间组“菌类秘事”。','官方公布12月27日12:00更新3个协议空间，未公布关闭日期；这里只标开放节点。','嵌晶玉×600、存续的痕迹等奖励','解锁密境行者并完成新空间组挑战',{...endOfficial20261129,milestone:true,dateLabel:'12月27日 12:00 开放'});
addReviewedEvent20261025('endfield','end-mushroom-creation-call','穿越甚大蘑境与你相逢 · 多平台创作征集','蘑境创作征集','站外投稿','2026-11-26',null,'在哔哩哔哩、抖音、小红书、微博、微信游戏圈或TapTap按对应规则投稿。','各平台活动期限、赛道和奖励规则不同，官方汇总公告没有给统一截止；不把任一平台期限套给全部平台。请从官方汇总页进入对应活动页核对。','现金、平台激励、嵌晶玉、实体周边或3C产品，以各平台规则为准','在对应平台使用指定话题投稿或直播，并满足该平台赛道条件',{checked:REVIEW_CHECKED_20261129,source:'https://endfield.hypergryph.com/news/3890',official:'https://endfield.hypergryph.com/news/3890',verification:'终末地国服官方多平台创作征集汇总公告实际读取',externalActivity:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'11月26日公告 — 各平台截止不同 · 待逐页核对'});
addReviewedEvent20261025('endfield','end-echoes-ticket-2027','2027终末回响·镌宇留声 · 售票开启','终末回响售票','线下活动','2026-11-29T19:00:00+08:00',null,'2027终末回响专场演出“镌宇留声”开启售票。','官方公告确认11月29日19:00开售；售罄或销售结束时刻未在可读取正文中列明，因此只标开售节点。演出场次、票价与购票限制以官方海报和售票平台为准。','专场演出购票资格','通过官方公告指向的售票平台购票',{checked:REVIEW_CHECKED_20261129,source:'https://endfield.hypergryph.com/news/6082',official:'https://endfield.hypergryph.com/news/6082',verification:'终末地国服官方售票公告实际读取',externalActivity:true,milestone:true,dateLabel:'11月29日 19:00 开售'});

const arkReview20261129={checked:REVIEW_CHECKED_20261129,source:'https://ak.hypergryph.com/news/4913',official:'https://ak.hypergryph.com/news/4913',verification:'明日方舟国服官方SideStory活动预告实际读取',externalActivity:false};
addReviewedEvent20261025('arknights','ark-stars-wont-sleep','SideStory「星星不愿入睡」','星星不愿入睡','SideStory','2026-12-02T12:00:00+08:00','2026-12-16T04:00:00+08:00','推进活动关卡并完成白日梦集任务，获取活动奖励。','“美梦时间”12月2日12:00开放，“嬉闹惊梦”12月9日16:00开放；活动关卡均于12月16日03:59关闭。星光集市兑换延续至12月23日03:59，并以关联条目保留提醒。','5星活动干员初旬及信物、梦途休憩小屋家具、寻访凭证、时装、模组与养成材料','通关主线1-10',{...arkReview20261129,dateLabel:'12月2日 12:00 — 12月16日 03:59',deadlineLabel:'12/16 03:59',timing:'嬉闹惊梦12月9日16:00开放；星光集市至12月23日03:59。'});
addReviewedEvent20261025('arknights','ark-stars-wont-sleep-shop','星星不愿入睡 · 星光集市','星光集市兑换','关联兑换','2026-12-02T12:00:00+08:00','2026-12-23T04:00:00+08:00','使用小仙女的赠礼在星光集市兑换奖励。','兑换截至12月23日03:59；关联主体活动，不单独显示或计数。','初旬信物、主题家具、寻访凭证、豆苗时装、模组与养成材料','持有本期活动材料“小仙女的赠礼”',{...arkReview20261129,parentEvent:'ark-stars-wont-sleep',dateLabel:'12月2日 12:00 — 12月23日 03:59',deadlineLabel:'12/23 03:59'});
addReviewedEvent20261025('arknights','ark-wonder-fantasy-night','惊奇幻想夜 · 限时寻访','惊奇幻想夜','寻访','2026-12-02T12:00:00+08:00','2026-12-16T04:00:00+08:00','参与莫菲丝、罗兰、杏仁概率提升标准寻访。','莫菲丝占6星出率50%，罗兰与杏仁合计占5星出率50%；连续150次未获得当期概率提升6星时，下一次6星必为当期概率提升6星。','概率提升：6星莫菲丝；5星罗兰、杏仁','解锁寻访并持有寻访凭证或合成玉',{...arkReview20261129,dateLabel:'12月2日 12:00 — 12月16日 03:59',deadlineLabel:'12/16 03:59'});
addReviewedEvent20261025('arknights','ark-stars-wont-sleep-outfits','星星不愿入睡 · 新装与复刻时装','星星不愿入睡时装','限时时装活动','2026-12-02T12:00:00+08:00','2026-12-16T04:00:00+08:00','在时装商店购买本期新增与复刻时装。','新增赫拉格“严霜之下”、吉星“幻梦奇境”；复刻焰影苇草、历阵锐枪芬、哈洛德、瑰盐、莱伊、龙舌兰对应时装。','公告所列冰原信使、时代、成就之星与闪耀阶梯系列时装','解锁采购中心并按时装商店规则购买',{...arkReview20261129,dateLabel:'12月2日 12:00 — 12月16日 03:59',deadlineLabel:'12/16 03:59'});
addReviewedEvent20261025('arknights','ark-stars-wont-sleep-packs','星星不愿入睡 · 限时组合包','星星不愿入睡礼包','限时商城','2026-12-02T12:00:00+08:00','2026-12-16T04:00:00+08:00','在采购中心购买术师芯片礼包或月夜梦城资金箱。','术师芯片礼包含术师双芯片、芯片和技巧概要；月夜梦城资金箱含至纯源石×13、龙门币×300000。','术师芯片礼包、月夜梦城资金箱','解锁采购中心并按组合包规则购买',{...arkReview20261129,dateLabel:'12月2日 12:00 — 12月16日 03:59',deadlineLabel:'12/16 03:59'});

const fgoReview20261129={checked:REVIEW_CHECKED_20261129,official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方公开新闻接口正文逐项核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-fop-oc3-review-202612','Final Order Project · 奏章Ⅲ回顾纪念','终章回顾奏章Ⅲ','主线通关应援','2026-12-01T19:00:00+08:00','2026-12-08T19:00:00+08:00','利用奏章Ⅲ自由关卡首次通关前AP消耗0，补完主线相关内容。','12月1日维护预计19:00结束后开放，至12月8日18:59；公告中的纯登录奖励不作为日历条目。','奏章Ⅲ自由关卡首次通关前AP消耗0','推进并解锁奏章Ⅲ“新灵长后继战 原型肇始”自由关卡',{...fgoReview20261129,source:'https://api.biligame.com/news/18639.action',dateLabel:'12月1日 19:00 — 12月8日 18:59',deadlineLabel:'12/08 18:59'});
addReviewedEvent20261025('fgo','fgo-road-to-final-oc3-bb-dubai','Road to 终章 · 奏章Ⅲ BB迪拜推荐召唤','奏章ⅢBB迪拜召唤','推荐召唤','2026-12-01T19:00:00+08:00','2026-12-08T14:00:00+08:00','参与奏章Ⅲ篇纪念BB迪拜推荐召唤。','限定★5 BB迪拜、★4特诺奇蒂特兰（MoonCancer）概率提升；通关奏章Ⅲ后，剧情限定概念礼装“连结大海的樱之梦”进入推荐范围。','概率提升：BB迪拜、特诺奇蒂特兰及相关礼装','解锁召唤功能并持有圣晶石或呼符；部分礼装推荐需通关奏章Ⅲ',{...fgoReview20261129,source:'https://api.biligame.com/news/18640.action',dateLabel:'12月1日 19:00 — 12月8日 13:59',deadlineLabel:'12/08 13:59'});
addReviewedEvent20261025('fgo','fgo-final-order-prologue-open','第2部 终章_序 · 开幕','终章序开幕','开放节点','2026-12-01',null,'第2部终章导入章节“第2部 终章_序”开放。','官方写明12月1日维护后开放；版本节点只标开放日，不把预计维护结束时刻写成固定时刻。开放条件为通关奏章Ⅳ“人类裁决法庭 三位一体·梅塔特洛尼俄斯”。','第2部终章导入剧情','通关奏章Ⅳ；无需通关亚种特异点及第2部5.5章、6.5章',{...fgoReview20261129,source:'https://api.biligame.com/news/18642.action',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月1日维护后开放 · 仅列开放日'});
addReviewedEvent20261025('fgo','fgo-caster-coronation-open','冠位戴冠战：Caster · 开幕','Caster冠位战开幕','开放节点','2026-12-03',null,'冠位戴冠战：Caster开放，并解锁终章_序后半条件。','官方只公布12月3日维护后开幕；维护公告尚未给出固定完成时刻，因此只标开放日。','Caster冠位认定战与冠位钻研战内容','通关奏章序幕 Ordeal Call 0并满足冠位战条件',{...fgoReview20261129,source:'https://api.biligame.com/news/18642.action',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月3日维护后开放 · 仅列开放日'});
addReviewedEvent20261025('fgo','fgo-solomon-double-exp','所罗门强化经验值2倍','所罗门养成应援','养成应援','2026-12-03','2026-12-20T14:00:00+08:00','强化★5所罗门时获得经验值提升为2倍。','12月3日维护后开放，维护完成时刻尚未公布；结束为12月20日13:59。若与其他同类效果并存，只生效更高效果。','★5所罗门强化经验值2倍','获得★5所罗门并进行从者强化',{...fgoReview20261129,source:'https://api.biligame.com/news/18642.action',startAt:null,startPrecision:'version',dateLabel:'12月3日维护后 — 12月20日 13:59',deadlineLabel:'12/20 13:59'});
addReviewedEvent20261025('fgo','fgo-lostbelt6-lucky-bag-2','第2部通关应援福袋召唤 · 第2弹','通关应援福袋2','福袋召唤','2026-12-01',null,'通关Lostbelt No.6后，在个人有效期内进行一次福袋召唤。','12月1日维护后追加。每位御主在通关Lostbelt No.6“终幕 终”后的30天内可召唤；已通关者从12月1日维护后首次登录起计算30天。个人窗口不同，不生成统一截止倒计时。','至少1骑公告所列20骑限定★5从者','通关主线第2部Lostbelt No.6“终幕 终”，并在个人30天有效期内使用付费圣晶石召唤',{...fgoReview20261129,source:'https://api.biligame.com/news/18643.action',startAt:null,startPrecision:'version',dateLabel:'12月1日维护后追加 · 个人窗口30天'});
addReviewedEvent20261025('fgo','fgo-final-order-main-open','第2部 终章 · 本篇开幕','第2部终章开幕','开放节点','2026-12-20',null,'第2部终章本篇开放。','官方提前公布12月20日维护后开放；版本节点只标开放日，不推算维护完成时刻。开放条件为通关奏章Ⅳ。','第2部终章本篇剧情','通关奏章Ⅳ“人类裁决法庭 三位一体·梅塔特洛尼俄斯”',{...fgoReview20261129,source:'https://api.biligame.com/news/18642.action',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月20日维护后开放 · 仅列开放日'});

addReviewedEvent20261025('genshin','gs-miliastra-light-season-web','奇域拾光季','奇域拾光季','网页活动','2026-11-27T12:00:00+08:00','2026-12-08T04:00:00+08:00','完成网页任务，领取千星奇域相关奖励。','活动结束后无法参与或领取；游戏内奖励通过邮件发放，邮件有效期30天。数据统计可能延迟1—2小时。','奇偶动作、重现晶簇、千星奇域道具等奖励','冒险等阶≥1级，登录米哈游通行证并绑定原神游戏角色',{checked:REVIEW_CHECKED_20261129,source:'https://www.taptap.cn/moment/875026037455457289',official:'https://act.mihoyo.com',verification:'原神国服TapTap官方入驻账号“西风快报员”单项公告实际读取',externalActivity:true,dateLabel:'11月27日 12:00 — 12月8日 03:59',deadlineLabel:'12/08 03:59'});

for(const update of [
 ['wow','11月29日读取国服22周年与“世界之核的回响”公告，并复核WoWDB/Wowhead LIVE：新增12月3日至10日宠物对战与战场奖励周，按美服当地12月1日07:00至8日06:00映射国服周四05:00；周年改为国服官方日期，紊乱时间流只标12月3日开放与持续八周，不反推精确截止。暗月12月6日至12日固定月度规则不变；团本与大秘境攻略保留，最新可读国服公告未提供新的正式服首领机制差异。'],
 ['ff14','11月29日读取国服官方新闻正文与黄金试炼第91期实时配置：新增12月1日至2027年1月12日莫古第二阶段、第91期泽梅尔要塞挑战/登记/开奖，以及12月4日19:00第94期制作人来信转播。斗兽奇弈属于固定赛季，不纳入活动日历；8.0维护日期仍未公布。'],
 ['endfield','11月29日读取“穿越甚大蘑境与你相逢”国服完整更新说明：补入小刻与两组重构寻访/申领、叙事/建设/引入、两期理智补给、竞技大会、幸运萝卜、丰碑揭示、网页分拣与密境行者更新；累计签到与干员试用继续排除。版本维护前但日期未知的项目不生成截止倒计时，多平台创作征集按平台分别核对。'],
 ['arknights','11月29日读取国服SideStory“星星不愿入睡”完整公告：关卡12月2日12:00至16日03:59，星光集市至23日03:59；新增惊奇幻想夜寻访、时装和限时组合包。商店以parentEvent关联主体；干员试用与签到规则保持排除。'],
 ['fgo','11月29日通过国服官方公开新闻接口逐篇读取奏章Ⅲ回顾、BB迪拜推荐召唤、终章_序、Caster冠位战、所罗门养成与通关应援福袋第2弹。纯登录奖励继续排除；福袋按个人30天窗口显示，不生成统一截止。'],
 ['genshin','11月29日读取TapTap原神官方入驻账号单项公告，新增11月27日12:00至12月8日03:59的“奇域拾光季”网页活动。7.2下半祈愿、历影定格录、地脉移涌、砺行修远、挑战轮换和千星奇域既有精确排期保持不变；未公布截止的版本节点不推算。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 if(!game)throw new Error('Missing game metadata: '+update[0]);
 game.checked=REVIEW_CHECKED_20261129;
 game.note=update[1];
}

// Weekly review 2026-12-06. Exact clocks are used only where the CN notice or
// the named LIVE calendar publishes them. Date-only announcements remain
// date-only, and pure login rewards or trial stages are not reintroduced.
const REVIEW_CHECKED_20261206='2026-12-06';

const wowTurbulentSource='https://wow.blizzard.cn/news/24315283/index.html';
const wowTurbulent=GAME_EVENTS.find(e=>e.id==='wow-turbulent-timeways-202612');
if(!wowTurbulent)throw new Error('Missing turbulent timeways meta event');
Object.assign(wowTurbulent,{
 checked:REVIEW_CHECKED_20261206,
 source:wowTurbulentSource,
 official:wowTurbulentSource,
 crossSource:'https://www.wowhead.com/guide/world-events/turbulent-timeways-timewalking-rewards',
 verification:'魔兽世界国服官方八周轮换公告实际读取；Wowhead LIVE美服正式服事件日历交叉核对',
 end:'2027-01-29',endAt:null,lastDay:'2027-01-28',datePrecision:'day',
 dateLabel:'12月3日 — 2027年1月28日 · 国服官方日期',deadlineLabel:'1/28 · 仅列日期',
 detail:'国服官方确认12月3日至2027年1月28日连续八周时空漫游。完成一次地下城获得时间流学识，完成四个后升级为时间流精通；任意四周保持时间流精通可获“紊乱时间流之主 VI”成就与坐骑。公告只列活动日期，不生成秒级倒计时。'
});

const wowWeekly20261206={
 checked:REVIEW_CHECKED_20261206,confirmed:true,source:wowTurbulentSource,official:wowTurbulentSource,
 crossSource:'https://www.wowhead.com/events',
 verification:'国服官方八周轮换公告；Wowhead LIVE美服正式服事件日历实际读取',
 externalActivity:false,startAt:null,startPrecision:'day',cutoffBasis:'fixed-schedule',
 timing:'周常每周四北京时间05:00结束。'
};
function setWowTurbulentWeek20261206(id,fields){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing turbulent timeways week: '+id);
 Object.assign(event,wowWeekly20261206,fields);
 delete event.datePrecision;delete event.lastDay;delete event.scheduleReference;
}
setWowTurbulentWeek20261206('wow-us-bfa-20261210',{
 start:'2026-12-03',end:'2026-12-10',endAt:'2026-12-10T05:00:00+08:00',weeklyResetDate:'2026-12-10',
 dateLabel:'2026-12-03 — 2026-12-10 05:00',deadlineLabel:'12/10 05:00',
 detail:'国服官方轮换为争霸艾泽拉斯：阿塔达萨、自由镇、诸王之眠、风暴神殿、塞塔里斯神庙和维克雷斯庄园。Wowhead LIVE美服原始窗口为12月1日07:00至8日06:00（America/Los_Angeles，冬令时）；按用户指定地区轮换映射到国服周四窗口。',
 usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-01T07:00:00-08:00',endLocal:'2026-12-08T06:00:00-08:00',mapping:'US-Tuesday-to-CN-Thursday',checked:REVIEW_CHECKED_20261206}
});
setWowTurbulentWeek20261206('wow-us-sl-20261231',{
 start:'2026-12-10',end:'2026-12-17',endAt:'2026-12-17T05:00:00+08:00',weeklyResetDate:'2026-12-17',
 dateLabel:'2026-12-10 — 2026-12-17 05:00',deadlineLabel:'12/17 05:00',
 detail:'国服官方轮换为暗影国度：彼界、晋升高塔、凋魂之殇、通灵战潮、赤红深渊和赎罪大厅。Wowhead LIVE美服原始窗口为12月8日07:00至15日06:00（America/Los_Angeles，冬令时）；按用户指定地区轮换映射到国服周四窗口。',
 usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-08T07:00:00-08:00',endLocal:'2026-12-15T06:00:00-08:00',mapping:'US-Tuesday-to-CN-Thursday',checked:REVIEW_CHECKED_20261206}
});
function addWowTurbulentWeek20261206(id,name,short,start,reset,usStart,usEnd,pool){
 addReviewedEvent20261025('wow',id,name,short,'时光漫游',start,reset+'T05:00:00+08:00',
  '重访当期资料片地下城，完成时光漫游与周常目标。',
  '国服官方本周副本池：'+pool+'。Wowhead LIVE原始美服窗口为'+usStart+'至'+usEnd+'（America/Los_Angeles，冬令时），按用户指定地区轮换映射为国服同周周四至下周周四05:00。',
  '时空扭曲徽章、当期周常与地下城奖励；数量及物品等级以国服游戏内为准',
  '解锁时光漫游地下城并满足国服游戏内参与条件',
  {...wowWeekly20261206,weeklyResetDate:reset,dateLabel:start+' — '+reset+' 05:00',deadlineLabel:reset.slice(5).replace('-','/')+' 05:00',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:usStart+':00-08:00',endLocal:usEnd+':00-08:00',mapping:'US-Tuesday-to-CN-Thursday',checked:REVIEW_CHECKED_20261206}});
}
addWowTurbulentWeek20261206('wow-us-dragonflight-20261217','巨龙时代 · 时光漫游','巨龙时代漫游','2026-12-17','2026-12-24','2026-12-15T07:00','2026-12-22T06:00','艾杰斯亚学院、注能大厅、奈萨鲁斯、红玉新生法池、碧蓝魔馆、蕨皮山谷');
addWowTurbulentWeek20261206('wow-us-classic-20261224','经典旧世 · 时光漫游','经典旧世漫游','2026-12-24','2026-12-31','2026-12-22T07:00','2026-12-29T06:00','死亡矿井、厄运之槌（东/西）、斯坦索姆、祖尔法拉克，以及黑石深渊随机团队副本');
addWowTurbulentWeek20261206('wow-us-tbc-20261231','燃烧的远征 · 时光漫游','燃烧远征漫游','2026-12-31','2027-01-07','2026-12-29T07:00','2027-01-05T06:00','魔导师平台、法力陵墓、鲜血熔炉、生态船、破碎大厅、幽暗沼泽，以及黑暗神殿团队副本');
addWowTurbulentWeek20261206('wow-us-wrath-20270107','巫妖王之怒 · 时光漫游','巫妖王之怒漫游','2027-01-07','2027-01-14','2027-01-05T07:00','2027-01-12T06:00','艾卓-尼鲁布、灵魂洪炉、古达克、闪电大厅、魔枢、乌特加德城堡，以及奥杜尔团队副本');
addWowTurbulentWeek20261206('wow-us-cata-20270114','大地的裂变 · 时光漫游','大地裂变漫游','2027-01-14','2027-01-21','2027-01-12T07:00','2027-01-19T06:00','黑石岩窟、时光之末、托维尔失落之城、巨石之核、旋云之巅、潮汐王座，以及火焰之地团队副本');
addWowTurbulentWeek20261206('wow-us-mop-20270121','熊猫人之谜 · 时光漫游','熊猫人之谜漫游','2027-01-21','2027-01-28','2027-01-19T07:00','2027-01-26T06:00','残阳关、魔古山宫殿、通灵学院、影踪禅院、风暴烈酒酿造厂和青龙寺');

for(const id of ['wow-us-pet-20261203','wow-us-bg-20261203','wow-darkmoon-202612']){
 const event=GAME_EVENTS.find(e=>e.id===id);if(!event)throw new Error('Missing 2026-12-06 WoW review event: '+id);
 event.checked=REVIEW_CHECKED_20261206;if(event.usCalendar)event.usCalendar={...event.usCalendar,checked:REVIEW_CHECKED_20261206};
}
addReviewedEvent20261025('wow','wow-darkmoon-202701','暗月马戏团 · 2027年1月','1月暗月马戏团','月度活动','2027-01-03','2027-01-10','参与暗月岛小游戏、专业任务与收藏活动。','暗月马戏团每月第一个周日开始，持续七个自然日。本期按固定月度规则为2027年1月3日至9日；按日期展示，不编造小时。','暗月奖券、收藏和专业任务奖励','前往暗月岛，满足相应任务或小游戏条件',{checked:REVIEW_CHECKED_20261206,source:'https://wow-achievement-plan.com/events',verification:'用户指定的固定月度排期',externalActivity:false,confirmed:true,scheduleRule:'first-sunday-week',startAt:null,startPrecision:'day',endAt:null,datePrecision:'day',lastDay:'2027-01-09',dateLabel:'2027年1月3日 — 1月9日',deadlineLabel:'1/09'});

const ffReview20261206={checked:REVIEW_CHECKED_20261206,verification:'FF14国服官方公告与专题实时配置实际读取',externalActivity:true};
const gold92={...ffReview20261206,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第92期实时配置（GetCurrentActive）与规则核对；背水咖啡厅交叉核对'};
addReviewedEvent20261025('ff14','ff14-gold92-duty','黄金的试炼 第92期 · 亚历山大机神城 天动之章1','黄金试炼92期','网页活动挑战','2026-12-04T13:00:00+08:00','2026-12-07T00:00:00+08:00','以等级同步方式通关亚历山大机神城 天动之章1，取得本期网页登记资格。','指定副本完成期至12月6日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在12月10日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与坐骑、宠物或实物等奖励抽取','正式账号，解锁60级副本亚历山大机神城 天动之章1，并以等级同步方式完成',{...gold92,dateLabel:'12月4日 13:00 — 12月6日 23:59:59',deadlineLabel:'12/06 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold92-register','黄金的试炼 第92期 · 网页登记','黄金试炼登记','网页领奖','2026-12-04T13:00:00+08:00','2026-12-10T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold92,parentEvent:'ff14-gold92-duty',dateLabel:'12月4日 13:00 — 12月10日 13:00',deadlineLabel:'12/10 13:00'});
addReviewedEvent20261025('ff14','ff14-gold92-draw','黄金的试炼 第92期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-12-10T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从12月10日13:00开始；结果查询配置开放至12月11日13:00。虚拟奖励进入奖励仓库，实物获奖者须按专题规则填写收货信息。','黄金坐骑、黄金大河狸、实物及幸运奖品，以实际抽取结果为准','在第92期登记截止前成功登记',{...gold92,parentEvent:'ff14-gold92-duty',milestone:true,dateLabel:'12月10日 13:00 起抽取'});
addReviewedEvent20261025('ff14','ff14-store-collab-goods-202612','官方道具商城 · 限时联动商品','限时联动商品','网页商城','2026-12-04','2027-04-04T15:00:00+08:00','在FF14国服官方道具商城购买本期联动限定商品。','国服公告写“即日起”开放，未给统一开始钟点，因此只按12月4日公告日覆盖；本期售卖至2027年4月4日15:00。具体商品、价格、角色适用范围和到账规则以商城页面为准。','本期联动限定道具，以官方道具商城陈列为准','登录国服官方道具商城并满足商品购买、角色与账号条件',{checked:REVIEW_CHECKED_20261206,source:'https://cqnews.web.sdo.com/api/news/newsDetail?gameCode=ff&id=396284',official:'https://ff.web.sdo.com/web8/index.html#/newstab/newscont/396284',verification:'FF14国服官方道具商城公告实际读取',externalActivity:true,startAt:null,startPrecision:'day',dateLabel:'12月4日起 — 2027年4月4日 15:00',deadlineLabel:'4/04 15:00'});

for(const event of GAME_EVENTS){
 if(event.game==='endfield'&&event.source==='https://endfield.hypergryph.com/news/5979')event.checked=REVIEW_CHECKED_20261206;
 if(event.game==='arknights'&&event.source==='https://ak.hypergryph.com/news/4913')event.checked=REVIEW_CHECKED_20261206;
}
addReviewedEvent20261025('arknights','ark-stars-wont-sleep-creation','星星不愿入睡 · 多平台创作征集','星星不愿入睡征集','站外投稿','2026-12-02','2027-01-05T00:00:00+08:00','在公告列出的平台按对应赛道进行内容创作、直播或互动。','哔哩哔哩、抖音、微博、小红书、快手、微信游戏圈和QQ频道均截至2027年1月4日23:59；各平台话题、挂载、分区、直播、互动与评选条件不同，须按对应活动页参与。','现金、游戏礼包、数码产品、游戏周边及平台赛道奖励','在所选平台使用指定话题、分区、挂载或互动任务参与',{checked:REVIEW_CHECKED_20261206,source:'https://ak.hypergryph.com/news/8560',official:'https://ak.hypergryph.com/news/8560',verification:'明日方舟国服官方多平台创作征集公告实际读取',externalActivity:true,startAt:null,startPrecision:'day',dateLabel:'12月2日公告后 — 2027年1月4日 23:59',deadlineLabel:'1/04 23:59'});

const fgoReview20261206={checked:REVIEW_CHECKED_20261206,official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方公开新闻接口正文逐项核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-caster-coronation-support-202612','冠位戴冠战：Caster · 开幕纪念支援','Caster冠位战支援','养成应援','2026-12-03','2026-12-10T14:00:00+08:00','挑战Caster冠位戴冠战，利用限时风暴罐0消耗与任务奖励。','冠位战本体常驻；12月10日13:59前冠位钻研战无需消耗风暴罐并更易解放冠位星座。限时任务完成至12月10日13:59、领奖至12月17日13:59；占星茶壶使用至2027年1月31日23:59。纯登录奖励按统一规则不展示。','15圣晶石、7圣杯之滴、Caster专用兽之足迹及冠位战支援','通关奏章序幕 Ordeal Call 0并解锁Caster冠位戴冠战；任务按阶段条件完成',{...fgoReview20261206,source:'https://api.biligame.com/news/18654.action',startAt:null,startPrecision:'maintenance',dateLabel:'12月3日维护后 — 12月10日 13:59',deadlineLabel:'12/10 13:59',timing:'挑战与任务至12月10日13:59；任务领奖至12月17日13:59；占星茶壶至2027年1月31日23:59使用。'});
addReviewedEvent20261025('fgo','fgo-final-supply-operation-202612','最终物资补给作战','最终物资补给','限时活动','2026-12-03','2026-12-10T14:00:00+08:00','在Caster冠位钻研战或活动自由关卡收集魔芒石，参与资源生成。','魔芒石收集至12月10日13:59；未满足终章_序条件的御主也可从活动自由关卡收集。资源生成与奖励抽取另延长至12月17日13:59，并以关联条目保留提醒；结束后魔芒石删除。','圣杯、传承结晶、兽之足迹及从者强化材料','通关并挑战Caster冠位钻研战，或进入活动开放的自由关卡',{...fgoReview20261206,source:'https://api.biligame.com/news/18655.action',startAt:null,startPrecision:'maintenance',dateLabel:'12月3日维护后 — 12月10日 13:59',deadlineLabel:'12/10 13:59',timing:'魔芒石收集至12月10日13:59；资源生成与领奖至12月17日13:59。'});
addReviewedEvent20261025('fgo','fgo-final-supply-generation-202612','最终物资补给作战 · 资源生成','物资补给资源生成','关联领奖','2026-12-03','2026-12-17T14:00:00+08:00','消耗已收集的魔芒石进行资源池抽选。','资源生成与报酬领取至12月17日13:59；关联主体活动，不在总览或日历中单独显示。结束后未使用的魔芒石删除。','圣杯、传承结晶、兽之足迹及从者强化材料','持有本期魔芒石',{...fgoReview20261206,source:'https://api.biligame.com/news/18655.action',parentEvent:'fgo-final-supply-operation-202612',startAt:null,startPrecision:'maintenance',dateLabel:'12月3日维护后 — 12月17日 13:59',deadlineLabel:'12/17 13:59'});
addReviewedEvent20261025('fgo','fgo-fop-oc4-review-202612','Final Order Project · 奏章Ⅳ回顾纪念','终章回顾奏章Ⅳ','主线通关应援','2026-12-08T19:00:00+08:00','2026-12-15T19:00:00+08:00','利用奏章Ⅳ自由关卡首次通关前AP消耗0，补完主线相关内容。','12月8日19:00至15日18:59实施奏章Ⅳ自由关卡首次通关前AP消耗0；撤退时也按活动后的AP消耗结算。','奏章Ⅳ自由关卡首次通关前AP消耗0','推进并解锁奏章Ⅳ“人类裁决法庭 三位一体·梅塔特洛尼俄斯”自由关卡',{...fgoReview20261206,source:'https://api.biligame.com/news/18666.action',dateLabel:'12月8日 19:00 — 12月15日 18:59',deadlineLabel:'12/15 18:59'});
addReviewedEvent20261025('fgo','fgo-road-to-final-oc4-lilith','Road to 终章 · 奏章Ⅳ 莉莉丝推荐召唤','奏章Ⅳ莉莉丝召唤','推荐召唤','2026-12-08T19:00:00+08:00','2026-12-15T14:00:00+08:00','参与奏章Ⅳ篇纪念莉莉丝推荐召唤。','限定★5莉莉丝及公告所列对象从者、概念礼装概率提升；12月10日维护后另有终章开幕全骑推荐召唤中的莉莉丝推荐窗口，不将其截止套入本池。','概率提升：★5莉莉丝及公告所列对象','解锁召唤功能并持有圣晶石或呼符',{...fgoReview20261206,source:'https://api.biligame.com/news/18667.action',dateLabel:'12月8日 19:00 — 12月15日 13:59',deadlineLabel:'12/15 13:59'});

const genshinReview20261206={checked:REVIEW_CHECKED_20261206,official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号公告与官方图片实际读取',externalActivity:false};
const leyLine72=GAME_EVENTS.find(e=>e.id==='gs-72-ley-line-overflow');
if(!leyLine72)throw new Error('Missing Genshin ley line overflow event');
Object.assign(leyLine72,{checked:REVIEW_CHECKED_20261206,source:'https://www.taptap.cn/moment/878049412926934471',official:'https://www.taptap.cn/moment/878049412926934471',verification:'原神国服TapTap官方入驻账号“西风快报员”单项公告实际读取'});
addReviewedEvent20261025('genshin','gs-teyvat-memorial-site','原神·提瓦特纪念站','提瓦特纪念站','网页活动','2026-12-04',null,'登录提瓦特纪念站，翻阅已开放的旅行纪念篇章。','12月4日起开放“旅行者”“派蒙”篇章，后续篇章将陆续免费开放。官方未公布关闭日期，不推算截止；本网站内容仍在开发中，以实际上线为准。','提瓦特纪念册网页体验；官方未公告额外游戏奖励','冒险等阶≥1级，登录米哈游通行证并绑定原神角色',{checked:REVIEW_CHECKED_20261206,source:'https://www.taptap.cn/moment/878050495602626390?group_id=201765',official:'https://www.taptap.cn/moment/878050495602626390?group_id=201765',verification:'原神国服TapTap官方入驻账号“西风快报员”公告实际读取',externalActivity:true,startAt:null,startPrecision:'day',dateLabel:'12月4日起 · 截止未公布'});
addReviewedEvent20261025('genshin','gs-73-long-night-web','长夜剪影 · 7.3版本预约网页活动','长夜剪影','网页活动','2026-12-04','2026-12-16T00:00:00+08:00','预约7.3版本并收集七国长夜剪影，领取活动奖励。','活动至12月15日23:59；结束后无法继续参与或领取，须在关闭前完成收集与领取。','原石×120','登录米哈游通行证，按网页要求预约并收集七国剪影',{checked:REVIEW_CHECKED_20261206,source:'https://www.miyoushe.com/planet/article/79983322',official:'https://www.miyoushe.com/planet/article/79983322',verification:'米游社原神国服活动公告正文实际读取',externalActivity:true,startAt:null,startPrecision:'day',dateLabel:'12月4日 — 12月15日 23:59',deadlineLabel:'12/15 23:59'});
addReviewedEvent20261025('genshin','gs-73-update','7.3版本「她所眷爱的世界」','7.3版本更新','版本节点','2026-12-16',null,'7.3版本于12月16日上线。','官方活动汇总与前瞻回顾只公布12月16日上线，没有把维护完成时刻列为固定开服时刻；这里只标开放日。活动汇总图片已实际读取，但尚未公布各独立限时活动的完整起止日。','7.3版本新剧情、角色、玩法与活动内容','更新客户端后按各玩法与任务条件参与',{...genshinReview20261206,source:'https://www.taptap.cn/moment/878015339458202972',official:'https://www.taptap.cn/moment/878015339458202972',milestone:true,startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月16日上线 · 仅列开放日'});
addReviewedEvent20261025('genshin','gs-miliastra-star-season','千星创作赛 · 汇星季','千星创作赛汇星季','千星奇域创作赛','2026-12-16',null,'以“结伴同游”为主题，在千星奇域内创作并发布具备社交互动体验的奇域。','官方只公布12月16日正式开启，详细投稿、评选和截止规则待正式页面；不推算版本末截止。活动在游戏内编辑并发布作品，按参与方式标记为游戏内活动。','创作赛评选与活动奖励，待正式页面公布','唤醒千星奇域奇偶，并按正式页面要求创作具备多人或异步社交体验的奇域',{...genshinReview20261206,source:'https://www.taptap.cn/moment/878018282467099851?group_id=201765',official:'https://www.taptap.cn/moment/878018282467099851?group_id=201765',startAt:null,startPrecision:'day',dateLabel:'12月16日正式开启 · 截止待公告'});
addReviewedEvent20261025('genshin','gs-miliastra-winter-park','千星奇域 · 暖冬欢趣乐园游','暖冬欢趣乐园游','千星奇域','2026-12-28',null,'完成暖冬任务，领取冬日主题奖励。','官方只公布12月28日起开放，没有给出结束日期或固定时刻；不按版本周期推算截止。','限定动作“生气跺脚”、冬日氛围气泡表情、重现晶簇、奇丽凝晶等奖励','唤醒千星奇域奇偶并完成暖冬任务',{...genshinReview20261206,source:'https://www.taptap.cn/moment/878017947308656978?group_id=201765',official:'https://www.taptap.cn/moment/878017947308656978?group_id=201765',startAt:null,startPrecision:'day',dateLabel:'12月28日起 · 截止待公告'});

for(const update of [
 ['wow','12月6日实际读取国服“紊乱时间流”完整公告与Wowhead LIVE：修正争霸艾泽拉斯为12月3日至10日、暗影国度为12月10日至17日，并补入巨龙时代、经典旧世、燃烧的远征、巫妖王之怒、大地的裂变和熊猫人之谜后续周。各周按用户指定映射至国服周四05:00，保留America/Los_Angeles原始窗口；总活动只按国服12月3日至2027年1月28日日期显示。暗月12月6日至12日及2027年1月3日至9日按固定月度规则。正式服团本/大秘境攻略保留；本周未取得可证实的新首领职责差异，PTR仍不并入正式服。'],
 ['ff14','12月6日读取国服官方新闻正文与黄金试炼第92期实时配置：本期指定亚历山大机神城天动之章1，挑战至12月6日23:59:59，网页登记至12月10日13:00；开奖为关联节点。新增12月4日起至2027年4月4日15:00的官方道具商城限时联动商品。7.59更新说明不作为活动条目，8.0维护日仍未公布。'],
 ['endfield','12月6日复核终末地国服公告列表与“穿越甚大蘑境与你相逢”更新说明：现有12月挑战、理智补给、寻访/申领、网页活动和版本维护前待公告窗口保持不变；未把演唱会售票、创作征集之外的来源未列日期补入，也未推算下一维护日。'],
 ['arknights','12月6日读取国服“星星不愿入睡”创作征集公告：新增12月2日起至2027年1月4日23:59的七平台站外投稿活动。SideStory关卡、星光集市、惊奇幻想夜寻访、时装与礼包现有截止保持不变；签到、纯登录福利与干员试用继续隐藏。'],
 ['fgo','12月6日通过国服官方公开新闻接口逐篇读取Caster冠位战开幕支援、最终物资补给作战、奏章Ⅳ回顾与莉莉丝推荐召唤。魔芒石收集至12月10日13:59，资源生成至17日13:59并以parentEvent关联；纯登录奖励继续排除。'],
 ['genshin','12月6日读取TapTap原神官方入驻账号、米游社国服活动正文与7.3官方长图：新增长夜剪影网页预约、提瓦特纪念站、12月16日7.3开放节点、千星创作赛汇星季和12月28日起暖冬欢趣乐园游；复核12月7日至14日地脉移涌。官方图尚未给出其余7.3独立活动与祈愿完整起止日期，未用版本周期补猜。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 if(!game)throw new Error('Missing game metadata: '+update[0]);
 game.checked=REVIEW_CHECKED_20261206;game.note=update[1];
}

// Weekly review 2026-12-13. New exact clocks below are taken from the named
// CN announcements or LIVE calendars. Version-maintenance and "coming soon"
// notices without a published clock or closing date remain open-ended.
const REVIEW_CHECKED_20261213='2026-12-13';

for(const id of ['wow-us-sl-20261231','wow-us-dragonflight-20261217']){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-12-13 WoW review event: '+id);
 event.checked=REVIEW_CHECKED_20261213;
 if(event.usCalendar)event.usCalendar={...event.usCalendar,checked:REVIEW_CHECKED_20261213};
}
wowTurbulent.checked=REVIEW_CHECKED_20261213;
addReviewedEvent20261025('wow','wow-us-wq-20261210','世界任务奖励周','世界任务奖励周','奖励周','2026-12-10','2026-12-17T05:00:00+08:00','完成世界任务，获取本期额外奖励。','WoWDB LIVE美服正式服事件日历原始窗口为12月8日07:00至15日06:00（America/Los_Angeles，冬令时）。按用户指定的区域轮换规则，将美服当地周二对应国服同周周四，映射为12月10日至17日05:00；具体声望加成、任务和奖励以国服游戏内为准。','本期世界任务奖励；数量与加成以国服游戏内为准','解锁世界任务并满足当期周常任务条件',{checked:REVIEW_CHECKED_20261213,source:'https://www.wowdb.com/world-events/592-world-quest-bonus-event',crossSource:'https://www.wowdb.com/world-events/weekly/',verification:'WoWDB LIVE美服正式服事件日历实际读取；按用户指定区域轮换映射',externalActivity:false,confirmed:true,startAt:null,startPrecision:'day',cutoffBasis:'fixed-schedule',weeklyResetDate:'2026-12-17',dateLabel:'2026-12-10 — 2026-12-17 05:00',deadlineLabel:'12/17 05:00',timing:'周常每周四北京时间05:00结束。',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-08T07:00:00-08:00',endLocal:'2026-12-15T06:00:00-08:00',mapping:'US-Tuesday-to-CN-Thursday',checked:REVIEW_CHECKED_20261213}});
addReviewedEvent20261025('wow','wow-us-delves-20261217','地下堡奖励周','地下堡奖励周','奖励周','2026-12-17','2026-12-24T05:00:00+08:00','参与地下堡，获取本期额外奖励。','Wowhead与WoWDB LIVE美服正式服事件日历原始窗口为12月15日07:00至22日06:00（America/Los_Angeles，冬令时）。按用户指定区域轮换规则映射为国服12月17日至24日05:00；地下堡池、任务奖励与国服机制仍以游戏内实际开放为准。','本期地下堡奖励；数量与物品等级以国服游戏内为准','解锁地下堡并满足当期周常任务条件',{checked:REVIEW_CHECKED_20261213,source:'https://www.wowdb.com/world-events/1559-delves-bonus-event',crossSource:'https://www.wowdb.com/world-events/weekly/',verification:'Wowhead / WoWDB LIVE美服正式服事件日历实际读取；按用户指定区域轮换映射',externalActivity:false,confirmed:true,startAt:null,startPrecision:'day',cutoffBasis:'fixed-schedule',weeklyResetDate:'2026-12-24',dateLabel:'2026-12-17 — 2026-12-24 05:00',deadlineLabel:'12/24 05:00',timing:'周常每周四北京时间05:00结束。',usCalendar:{region:'US',timeZone:'America/Los_Angeles',startLocal:'2026-12-15T07:00:00-08:00',endLocal:'2026-12-22T06:00:00-08:00',mapping:'US-Tuesday-to-CN-Thursday',checked:REVIEW_CHECKED_20261213}});

const ffReview20261213={checked:REVIEW_CHECKED_20261213,verification:'FF14国服官方公告、专题或实时配置实际读取',externalActivity:false};
const gold93={checked:REVIEW_CHECKED_20261213,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',crossSource:'https://ff14.cafe/',verification:'国服官方第93期实时配置（GetCurrentActive）与规则核对；背水咖啡厅仅作交叉参考',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold93-duty','黄金的试炼 第93期 · 亚历山大机神城 启动之章4','黄金试炼93期','网页活动挑战','2026-12-11T13:00:00+08:00','2026-12-14T00:00:00+08:00','以等级同步方式通关亚历山大机神城 启动之章4，取得本期网页登记资格。','指定副本完成期至12月13日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在12月17日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与坐骑、宠物或实物等奖励抽取','正式账号，解锁60级副本亚历山大机神城 启动之章4，并以等级同步方式完成',{...gold93,dateLabel:'12月11日 13:00 — 12月13日 23:59:59',deadlineLabel:'12/13 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold93-register','黄金的试炼 第93期 · 网页登记','黄金试炼登记','网页领奖','2026-12-11T13:00:00+08:00','2026-12-17T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold93,parentEvent:'ff14-gold93-duty',dateLabel:'12月11日 13:00 — 12月17日 13:00',deadlineLabel:'12/17 13:00'});
addReviewedEvent20261025('ff14','ff14-gold93-draw','黄金的试炼 第93期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-12-17T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从12月17日13:00开始；虚拟奖励自动发放，实物获奖者须按专题规则及时查看并填写收货信息。','克律索马罗斯、金色魔导复仇者、巨鲶鱼金轿、隆卡黄金笛、黄金大河狸及实物周边等','在第93期登记截止前成功登记',{...gold93,parentEvent:'ff14-gold93-duty',milestone:true,dateLabel:'12月17日 13:00 起抽取'});
addReviewedEvent20261025('ff14','ff14-starlight-2026','星芒节 · 与承载友情的雪橇','星芒节','季节活动','2026-12-17T16:00:00+08:00','2026-12-31T23:00:00+08:00','前往米·凯特露天剧场，完成星芒节限时任务。','活动任务只能在活动期间接取和推进，12月31日22:59结束后无法完成；部分往届星芒节道具可在季节商店购入。官方专题列出的本期奖励类型为坐骑、庭具与家具。','本期坐骑、庭具、家具及季节商店道具','任意职业15级，从米·凯特露天剧场的阿姆·加兰基处接取任务',{...ffReview20261213,source:'https://cqnews.web.sdo.com/api/news/newsDetail?gameCode=ff&id=396533',official:'https://actff1.web.sdo.com/project/20261208Starlight_Celebration/dwzvq176l1ta/index.html',dateLabel:'12月17日 16:00 — 12月31日 22:59',deadlineLabel:'12/31 22:59'});
addReviewedEvent20261025('ff14','ff14-cp33-2026','FF14 参展上海 CP33','上海CP33','线下活动','2026-12-26','2026-12-28','前往上海CP33的FF14展位，参与拍照集赞、Coser到场、强敌挑战赛与现场周边活动。','展会日期为12月26日至27日，地点为上海国家会展中心6.1号馆CPS32展位。强敌挑战赛整理券只通过线上抽选，报名至12月14日10:00；展会门票需自行购买。现场周边与赠品数量有限，领取和购买规则以展位公告为准。','热舞绿光眼镜、狂热糖潮亚克力卡套、泽莲尼娅主题T恤及现场周边赠品','持有效漫展门票；各现场活动需按拍照集赞、全套Cos、线上中选或副本解锁等对应条件参与',{checked:REVIEW_CHECKED_20261213,source:'https://cqnews.web.sdo.com/api/news/newsDetail?gameCode=ff&id=396329',official:'https://ff.web.sdo.com/web6/news/newsDetail.asp?id=396329&CategoryID=5310',verification:'FF14国服官方上海CP33展会公告正文实际读取',externalActivity:true,startAt:null,startPrecision:'day',endAt:null,datePrecision:'day',lastDay:'2026-12-27',dateLabel:'12月26日 — 12月27日 · 仅列日期'});
addReviewedEvent20261025('ff14','ff14-cp33-challenge-register','上海CP33强敌挑战赛 · 线上抽选报名','CP33挑战赛报名','网页报名','2026-12-08','2026-12-14T10:00:00+08:00','提交强敌挑战赛抽选登记，等待官方企微通知抽选结果。','登记表可重复提交并以最后一次为准；须确保微信石之家小程序已绑定游戏账号。预计12月16日前完成抽选，未及时回复官方企微将视为放弃。此登记作为CP33主体活动的关联提醒，不单独展示或计数。','强敌挑战赛整理券抽选资格','微信石之家小程序绑定游戏账号，并提交官方登记表；漫展门票另行购买',{checked:REVIEW_CHECKED_20261213,source:'https://cqnews.web.sdo.com/api/news/newsDetail?gameCode=ff&id=396326',official:'https://ff.web.sdo.com/web6/news/newsDetail.asp?id=396326&CategoryID=5310',verification:'FF14国服官方CP33强敌挑战赛报名公告正文实际读取',externalActivity:true,parentEvent:'ff14-cp33-2026',startAt:null,startPrecision:'day',dateLabel:'12月8日公告后 — 12月14日 10:00',deadlineLabel:'12/14 10:00'});

addReviewedEvent20261025('endfield','end-awards-thanks-202612','感恩答谢 · 致管理员的谢礼','感恩答谢谢礼','邮件赠礼','2026-12-12T12:00:00+08:00',null,'通过游戏内邮件领取项目组为获奖准备的感恩答谢谢礼。','12月12日至14日每天12:00分别发放一封嵌晶玉×1000邮件，总计3000。发放截止写为下次版本更新维护前，但维护日期和时刻尚未公布，因此不推算关闭日或生成截止倒计时。每封邮件有效期30天；这是一组一次性邮件赠礼，不属于累计登录或签到。','嵌晶玉×3000（连续三日各1000）','版本更新维护前创建游戏角色并解锁邮箱功能',{checked:REVIEW_CHECKED_20261213,source:'https://www.taptap.cn/moment/880408412788099414?group_id=323017',official:'https://endfield.hypergryph.com/news',verification:'终末地国服TapTap官方入驻账号公告实际读取',externalActivity:false,dateLabel:'12月12日 12:00起分批发放 · 版本维护前截止待公告',timing:'12月12日、13日、14日每日12:00各发一封；邮件有效期30天。'});

const arkReview20261213={checked:REVIEW_CHECKED_20261213,source:'https://ak.hypergryph.com/news/4912',official:'https://ak.hypergryph.com/news/4912',verification:'明日方舟国服官方活动公告正文实际读取',externalActivity:false};
addReviewedEvent20261025('arknights','ark-unpermitted-land-rerun','SideStory「未许之地」复刻','未许之地复刻','SideStory','2026-12-16T04:00:00+08:00','2026-12-26T04:00:00+08:00','推进「天空生活展会」「逃离哥伦比亚」活动关卡并完成「浮空舱检修单」任务。','活动关卡至12月26日03:59；活动整体与平流层售楼处兑换延长至12月30日03:59，兑换作为关联提醒保留。轻量化复刻继承此前关卡与首通进度；部分不可重复奖励转换为情报凭证，蚀刻章条件按本次公告调整。','活动干员天空盒、天空生活体验舱家具、模组材料、天空氧气瓶等','通关主线1-10',{...arkReview20261213,dateLabel:'12月16日 04:00 — 12月26日 03:59',deadlineLabel:'12/26 03:59',timing:'关卡至12月26日03:59；任务与平流层售楼处至12月30日03:59。'});
addReviewedEvent20261025('arknights','ark-unpermitted-land-shop','未许之地复刻 · 平流层售楼处','未许之地兑换','商店兑换','2026-12-16T04:00:00+08:00','2026-12-30T04:00:00+08:00','使用天空氧气瓶兑换活动商店物品。','活动关卡12月26日03:59关闭；商店继续至12月30日03:59。此条关联主体活动，不在首页统计或月历中单独展示。','天空盒信物、家具、寻访凭证、高级素材、龙门币与作战记录等','持有本期天空氧气瓶',{...arkReview20261213,parentEvent:'ark-unpermitted-land-rerun',dateLabel:'12月16日 04:00 — 12月30日 03:59',deadlineLabel:'12/30 03:59'});
addReviewedEvent20261025('arknights','ark-above-reality-600m-rerun','现实之上六百米 · 限时寻访复刻','现实之上六百米','寻访','2026-12-16T16:00:00+08:00','2026-12-30T04:00:00+08:00','参与限时标准寻访复刻。','6星娜斯提占6星出率50%；5星响石、嘉辛塔合计占5星出率50%。连续150次未获得本池概率提升6星时，下一次获得的6星必为娜斯提；完整保底与可出现范围以寻访详情为准。','概率提升：娜斯提、响石、嘉辛塔','解锁寻访功能，使用合成玉、源石或寻访凭证',{...arkReview20261213,dateLabel:'12月16日 16:00 — 12月30日 03:59',deadlineLabel:'12/30 03:59'});
addReviewedEvent20261025('arknights','ark-unpermitted-land-shop-items','未许之地复刻 · 新装与主题家具','未许之地时装家具','限时商城','2026-12-16T04:00:00+08:00','2026-12-30T04:00:00+08:00','在采购中心购买天空盒新装“探天”与天空生活体验舱主题家具。','时代系列新装“探天 - 天空盒”限时上架；主题家具部分由活动奖励与兑换获取，部分在家具商店限时售卖。各项均至12月30日03:59。','天空盒新装“探天”与天空生活体验舱主题家具','解锁采购中心；时装与家具按游戏内标价购买，活动部分按关卡与商店条件获取',{...arkReview20261213,dateLabel:'12月16日 04:00 — 12月30日 03:59',deadlineLabel:'12/30 03:59'});

const fgoReview20261213={checked:REVIEW_CHECKED_20261213,official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方公开新闻接口正文逐项核对',externalActivity:false};
addReviewedEvent20261025('fgo','fgo-final-order-eve-202612','「第2部 终章」开幕前夕纪念活动','终章开幕前夕','纪念活动','2026-12-10T19:00:00+08:00','2026-12-20T14:00:00+08:00','利用终章开幕前夕的强化、任务与主线应援，完成终章准备。','主体活动至12月20日维护前。非签到内容包括英灵极点兑换券任务及21种限定礼装交换、从者强化大成功/极大成功率3倍且经验值2倍、冠位星座解放任务等；纯登录奖励已按统一规则移除。任务领奖至12月25日10:59、英灵极点交换至12月25日13:59、冠位任务至12月29日13:59且领奖至2027年1月7日13:59，占星茶壶至1月31日23:59，均作为主体详情提醒。','英灵极点限定概念礼装、强化加成、冠位星座任务奖励及主线支援','通关特异点F并按各任务、主线与冠位星座条件参与',{...fgoReview20261213,source:'https://api.biligame.com/news/18688.action',dateLabel:'12月10日 19:00 — 12月20日 13:59',deadlineLabel:'12/20 13:59',timing:'主体至12月20日维护前；英灵极点交换至12月25日13:59；冠位任务至12月29日13:59。'});
addReviewedEvent20261025('fgo','fgo-all-coronation-zero-pots-202612','全「冠位戴冠战」风暴罐消耗0','全冠位战0消耗','冠位战应援','2026-12-10T19:00:00+08:00','2026-12-20T14:00:00+08:00','挑战全部职阶冠位钻研战时，风暴罐消耗降为0。','所有Saber、Archer、Lancer、Rider、Caster、Assassin、Berserker与Extra冠位戴冠战均在范围内。公告中的10日登录奖励按统一签到规则不展示。','全部冠位钻研战风暴罐消耗0','Caster以外通关奏章序幕 Ordeal Call 0；Caster通关第2部终章_序前半',{...fgoReview20261213,source:'https://api.biligame.com/news/18687.action',dateLabel:'12月10日 19:00 — 12月20日 13:59',deadlineLabel:'12/20 13:59'});
addReviewedEvent20261025('fgo','fgo-heroic-spirit-extreme-summon','「第2部 终章」开幕！英灵极点推荐召唤','英灵极点召唤','推荐召唤','2026-12-10T19:00:00+08:00','2026-12-20T14:00:00+08:00','参与限定概念礼装“英灵极点”推荐召唤。','21种“英灵极点”限定概念礼装为推荐对象；从者不是概率提升对象，因此本池不适用确定召唤。具体从者范围、礼装和每日付费单抽规则以召唤详情为准。','概率提升：21种★4英灵极点限定概念礼装','解锁召唤功能并持有圣晶石或呼符',{...fgoReview20261213,source:'https://api.biligame.com/news/18686.action',dateLabel:'12月10日 19:00 — 12月20日 13:59',deadlineLabel:'12/20 13:59'});
addReviewedEvent20261025('fgo','fgo-final-order-all-servants-summon','「第2部 终章」开幕！从者全骑推荐召唤','终章全骑召唤','推荐召唤','2026-12-10T19:00:00+08:00','2026-12-29T14:00:00+08:00','在分时开放的184种召唤卡池中召唤363骑推荐从者。','各职阶、从者与日程分池开放；同名推荐召唤在重复开放期间继承召唤次数，但不同召唤内容分别计数。具体卡池范围、日程、确定召唤与保底规则以官方召唤详情为准。','363骑从者分时推荐召唤','解锁召唤功能并持有圣晶石或呼符',{...fgoReview20261213,source:'https://api.biligame.com/news/18676.action',crossSource:'https://fgo.wiki/w/%E3%80%8C%E7%AC%AC2%E9%83%A8_%E7%BB%88%E7%AB%A0%E3%80%8D%E5%BC%80%E5%B9%95%EF%BC%81_%E4%BB%8E%E8%80%85%E5%85%A8%E9%AA%91%E6%8E%A8%E8%8D%90%E5%8F%AC%E5%94%A4',dateLabel:'12月10日 19:00 — 12月29日 13:59',deadlineLabel:'12/29 13:59'});
addReviewedEvent20261025('fgo','fgo-final-order-friend-point-summons','「第2部 终章」开幕！6种友情点召唤','终章友情点召唤','友情点召唤','2026-12-10T19:00:00+08:00','2026-12-29T14:00:00+08:00','参与再开放的6种友情点召唤卡池。','6种历史友情点卡池与常驻友情点召唤同时开放；本次各卡池可进行每日1次免费的10连召唤。这是召唤入口内福利，不是累计登录签到。具体卡池内容以召唤详情为准。','6种友情点召唤及各池每日1次免费10连','解锁友情点召唤功能',{...fgoReview20261213,source:'https://api.biligame.com/news/18685.action',dateLabel:'12月10日 19:00 — 12月29日 13:59',deadlineLabel:'12/29 13:59'});
addReviewedEvent20261025('fgo','fgo-final-order-all-chapters-review','Final Order Project · 第2部全章回顾纪念','终章全章回顾','主线通关应援','2026-12-15T19:00:00+08:00','2026-12-20T14:00:00+08:00','利用第2部第1章至奏章Ⅳ自由关卡首次通关前AP消耗0，补完主线内容。','Lostbelt No.1至No.7及奏章I至IV的自由关卡首次通关前AP消耗降为0；主线第1部、亚种特异点、主线物语自由关卡不在范围内。撤退时也按活动后的AP消耗结算。','第2部与奏章I—IV自由关卡首次通关前AP消耗0','推进并解锁第2部与奏章I—IV相应自由关卡',{...fgoReview20261213,source:'https://api.biligame.com/news/18704.action',dateLabel:'12月15日 19:00 — 12月20日 13:59',deadlineLabel:'12/20 13:59'});
const fgoMaintenanceBoundary20261220={
 'fgo-final-order-eve-202612':'12月10日 19:00 — 12月20日维护前 · 时刻待公告',
 'fgo-all-coronation-zero-pots-202612':'12月10日 19:00 — 12月20日维护前 · 时刻待公告',
 'fgo-heroic-spirit-extreme-summon':'12月10日 19:00 — 12月20日维护前 · 时刻待公告',
 'fgo-final-order-all-chapters-review':'12月15日 19:00 — 12月20日维护前 · 时刻待公告'
};
for(const [id,dateLabel] of Object.entries(fgoMaintenanceBoundary20261220)){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing FGO maintenance-boundary event: '+id);
 Object.assign(event,{end:null,endAt:null,boundaryDate:'2026-12-20',dateLabel});
 delete event.deadlineLabel;
}
GAME_EVENTS.find(e=>e.id==='fgo-final-order-eve-202612').timing='主体至12月20日维护前，维护时刻待公告；英灵极点交换至12月25日13:59；冠位任务至12月29日13:59。';
const fgoFinalOpen=GAME_EVENTS.find(e=>e.id==='fgo-final-order-main-open');
if(!fgoFinalOpen)throw new Error('Missing FGO final order open milestone');
Object.assign(fgoFinalOpen,{checked:REVIEW_CHECKED_20261213,source:'https://api.biligame.com/news/18705.action',official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服官方终章开幕公告实际读取',start:'2026-12-20',startAt:null,startPrecision:'day',datePrecision:'day',dateLabel:'12月20日维护后开放 · 仅列开放日'});

const genshinReview20261213={checked:REVIEW_CHECKED_20261213,official:'https://ys.mihoyo.com/main/news',verification:'原神国服TapTap官方入驻账号公告与官方活动汇总图片实际读取',externalActivity:false};
addReviewedEvent20261025('genshin','gs-73-phase1-character-wishes','7.3上半角色活动祈愿 · 极夜初晓时 / 奉星执仪','7.3上半角色祈愿','角色活动祈愿','2026-12-16',null,'安娜丝塔夏与达妮卡分别在两期同期角色活动祈愿中概率提升。','官方角色说明只确认12月16日7.3版本更新后开启，没有公布国服结束日期或固定开服时刻；不按社区卡池周期补写截止。同期4星角色、共享保底与完整概率以游戏内祈愿详情为准。','概率提升：安娜丝塔夏、达妮卡及同期公告所列4星角色','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinReview20261213,source:'https://www.taptap.cn/moment/878052693136901664?group_id=201765',crossSource:'https://www.taptap.cn/moment/878950676380519470',startAt:null,startPrecision:'version',dateLabel:'12月16日 7.3版本更新后 — 截止待公告'});
addReviewedEvent20261025('genshin','gs-73-phase1-weapon-wish','7.3上半神铸赋形 · 银昼 / 春潮','7.3上半武器祈愿','武器活动祈愿','2026-12-16',null,'全新5星武器弓“银昼”与双手剑“春潮”概率提升。','官方武器说明只确认12月16日7.3版本更新后开启，没有公布结束日期或固定开服时刻；不按版本周期推算。同期4星武器、神铸定轨和保底规则以游戏内祈愿详情为准。','概率提升：弓·银昼、双手剑·春潮及同期公告所列4星武器','冒险等阶达到祈愿开放条件，使用纠缠之缘',{...genshinReview20261213,source:'https://www.taptap.cn/moment/879315602882169651',official:'https://www.taptap.cn/moment/879315602882169651',startAt:null,startPrecision:'version',dateLabel:'12月16日 7.3版本更新后 — 截止待公告'});
addReviewedEvent20261025('genshin','gs-73-winds-refrain-flowers-name','风之歌与花之名','风之歌与花之名','版本主题活动','2026-12-31',null,'参与7.3版本主题活动，推进活动剧情与玩法。','官方7.3活动汇总图片确认活动内容，官方武器说明只公布12月31日开启；未公布关闭日期或固定时刻，不按版本周期推算。其余阶段、参与条件和精确截止待单项公告。','双手剑·炎烈狮牙及其精炼材料、原石与活动奖励','具体冒险等阶、魔神任务与活动任务前置待单项公告',{...genshinReview20261213,source:'https://www.taptap.cn/moment/879315602882169651',crossSource:'https://www.taptap.cn/moment/878015339458202972',startAt:null,startPrecision:'day',dateLabel:'12月31日开启 · 截止待公告'});
for(const id of ['gs-73-update','gs-miliastra-star-season','gs-miliastra-winter-park']){
 const event=GAME_EVENTS.find(e=>e.id===id);
 if(!event)throw new Error('Missing 2026-12-13 Genshin review event: '+id);
 event.checked=REVIEW_CHECKED_20261213;
}

for(const update of [
 ['wow','12月13日再次读取Wowhead / WoWDB LIVE与国服紊乱时间流公告：暗影国度漫游与世界任务奖励周为12月10日至17日05:00；下一周巨龙时代漫游与地下堡奖励周为12月17日至24日05:00。新增奖励周保留America/Los_Angeles原始窗口，按用户指定区域轮换映射；现有团本、大秘境与三职责速查保留，本周未取得足以改写正式服攻略的国服实证。'],
 ['ff14','12月13日读取国服官方公告、星芒节专题和黄金试炼第93期实时配置：新增12月17日至31日星芒节、第93期启动之章4挑战/登记/开奖，以及12月26日至27日上海CP33与12月14日10:00线上抽选报名提醒。8.0维护日期仍未公布。'],
 ['endfield','12月13日读取终末地国服官方入驻账号感恩答谢公告：12月12日至14日每日12:00发放嵌晶玉1000，总计3000；创建角色并解锁邮箱的资格截止写为下次版本维护前。维护日期未知，未推算关闭日；一次性邮件未误判为签到。'],
 ['arknights','12月13日读取国服SideStory“未许之地”复刻完整公告：活动关卡12月16日04:00至26日03:59，商店、时装与家具至30日03:59；现实之上六百米寻访为12月16日16:00至30日03:59。商店用parentEvent关联主体；签到和干员试用继续排除。'],
 ['fgo','12月13日通过国服官方公开新闻接口逐篇读取终章开幕前夕、全冠位战0消耗、英灵极点与全骑推荐召唤、6种友情点召唤及第2部全章回顾。登录奖励从混合公告中剔除，任务领奖、礼装交换和占星茶壶期限保留在主体详情；终章本篇仍只标12月20日维护后开放日。'],
 ['genshin','12月13日读取TapTap原神官方入驻账号角色/武器公告与7.3官方活动汇总图片：新增12月16日版本更新后开启的安娜丝塔夏/达妮卡角色祈愿和银昼/春潮武器祈愿，以及12月31日开启的“风之歌与花之名”。详寻殊异之理、战策承总·悬识攻研、祝圣移涌与其余7.3挑战/千星内容仍只有“即将开启”，不补猜截止。']
]){
 const game=GAMES.find(g=>g.id===update[0]);
 if(!game)throw new Error('Missing game metadata: '+update[0]);
 game.checked=REVIEW_CHECKED_20261213;game.note=update[1];
}

// 2026-12-20 国服公告复核
{
const checked='2026-12-20';
const gold94={checked:checked,source:'https://actff1.web.sdo.com/20241130_GoldTrial/',official:'https://actff1.web.sdo.com/20241130_GoldTrial/',verification:'国服官方第94期专题当期挑战、登记与开奖信息',externalActivity:true};
addReviewedEvent20261025('ff14','ff14-gold94-duty','黄金的试炼 第94期 · 魔导神门巴别塔','黄金试炼94期','网页活动挑战','2026-12-18T13:00:00+08:00','2026-12-21T00:00:00+08:00','以等级同步方式通关魔导神门巴别塔，取得本期网页登记资格。','指定副本完成期至12月20日23:59:59；完成后数据通常需要数分钟同步。副本通关不会自动领奖，仍须在12月24日13:00前到官方专题登记；幸运奖励于同日13:00起抽取。','登记后领取金碟币铜卡×2，并参与坐骑、宠物或实物等奖励抽取','正式账号，解锁83级副本魔导神门巴别塔，并以等级同步方式完成',{...gold94,dateLabel:'12月18日 13:00 — 12月20日 23:59:59',deadlineLabel:'12/20 23:59:59'});
addReviewedEvent20261025('ff14','ff14-gold94-register','黄金的试炼 第94期 · 网页登记','黄金试炼登记','网页领奖','2026-12-18T13:00:00+08:00','2026-12-24T13:00:00+08:00','用已完成指定副本的角色在专题页面查询并登记。','每账号每期登记一次；登记截止晚于副本挑战截止，与主体活动关联，不单独计入首页统计。','金碟币铜卡×2及额外奖励抽取资格','已在本期挑战期内完成指定副本，并用对应角色登记',{...gold94,parentEvent:'ff14-gold94-duty',dateLabel:'12月18日 13:00 — 12月24日 13:00',deadlineLabel:'12/24 13:00'});
addReviewedEvent20261025('ff14','ff14-gold94-draw','黄金的试炼 第94期 · 幸运奖励抽取','黄金试炼开奖','开奖节点','2026-12-24T13:00:00+08:00',null,'官方从本期成功登记账号中抽取额外奖励。','开奖从12月24日13:00开始；虚拟奖励自动发放，实物获奖者须按专题规则及时查看并填写收货信息。','克律索马罗斯、金色魔导复仇者、巨鲶鱼金轿、隆卡黄金笛、黄金大河狸及实物周边等','在第94期登记截止前成功登记',{...gold94,parentEvent:'ff14-gold94-duty',milestone:true,dateLabel:'12月24日 13:00 起抽取'});
function update(id,fields={}){
 const e=GAME_EVENTS.find(x=>x.id===id);
 if(!e)throw Error(id);
 return Object.assign(e,{checked},fields);
}
const winter=update('wow-us-winter-veil-2026',{confirmed:true,source:'https://wow.blizzard.cn/news/24315750/',crossSource:'https://www.wowhead.com/events',verification:'国服冬幕节公告，Wowhead 美服日历交叉核对',dateLabel:'12月15日 — 2027年1月2日',detail:'在铁炉堡或奥格瑞玛参加节日任务。12月25日记得到冬幕树下拆礼物。国服公告仅列活动日期。',condition:'前往阵营主城，具体任务等级以游戏内为准',rewards:'冬幕树礼物、节日任务奖励与成就'});
delete winter.scheduleReference;
winter.usCalendar.checked=checked;
for(const id of ['wow-us-dragonflight-20261217','wow-us-classic-20261224','wow-us-tbc-20261231','wow-us-delves-20261217']){
 const e=update(id),u=e.usCalendar;
 const bj=t=>new Date(Date.parse(t)+28800000).toISOString().slice(0,19)+'+08:00';
 Object.assign(u,{startBeijing:bj(u.startLocal),endBeijing:bj(u.endLocal),dateChecked:checked});
}
wowTurbulent.checked=checked;
for(const id of ['ark-unpermitted-land-rerun','ark-unpermitted-land-shop','ark-above-reality-600m-rerun','ark-unpermitted-land-shop-items','ff14-starlight-2026','end-kokodayo-banner','end-rossi-rerun-1','end-wolfs-blood-claim-1','end-mushroom-intro','end-sanity-supply-dec2','end-arena-tournament','end-lucky-carrot','end-marcher-report','end-sort-gifts-web','end-monument-tyrant','end-secret-walker-fungi'])update(id);
update('end-lucky-carrot',{timing:'12月23日04:00追加游乐内容。活动持续至版本维护前，维护日期待公告。'});
const maintenance='https://api.biligame.com/news/18733.action';
for(const id of [...Object.keys(fgoMaintenanceBoundary20261220),'fgo-final-order-sprint','fgo-final-order-countdown']){
 const e=update(id,{end:'2026-12-20',endAt:'2026-12-20T11:00:00+08:00',deadlineLabel:'12/20 11:00 维护前',crossSource:maintenance,verification:'国服12月20日维护公告明确列入关闭清单'});
 delete e.boundaryDate;
 e.dateLabel=e.dateLabel.split(' — ')[0]+' — 12月20日 11:00 维护前';
 e.detail=e.detail.replace(/公告中的[^。]*登录奖励[^。]*。|纯登录奖励已按统一规则移除。/g,'').replace('非签到内容包括','活动包括').replace('等；任务','等。任务');
}
update('fgo-final-order-eve-202612',{timing:'12月20日11:00关闭主体。任务领奖至12月25日10:59，英灵极点交换至当日13:59，冠位任务至12月29日13:59，领奖至1月7日13:59。'});
const finalOrder={checked,source:'https://api.biligame.com/news/18734.action',official:'https://game.bilibili.com/fgo/news.html',verification:'FGO简中国服终章开幕公告',externalActivity:false};
update('fgo-final-order-main-open',{...finalOrder,detail:'12月20日维护后开放，预计16:00结束维护。通关奏章Ⅳ即可，无需通关亚种特异点、5.5章、6.5章及终章序。团体战前还需完成先行开放的主线。'});
addReviewedEvent20261025('fgo','fgo-final-raid-1223','第2部 终章 · 团体战','终章团体战','团体战','2026-12-23T16:00:00+08:00',null,'全服协力削减团体战血槽，决断战出现后无法继续刷对应团体战。','各敌人的团体战血槽由所有御主共享，耗尽后陆续进入决断战。完成全部决断战后继续主线。','关卡掉落及后续主线开放资格','通关奏章Ⅳ并推进12月20日维护后开放的终章主线',{...finalOrder,dateLabel:'12月23日 16:00 起 · 结束取决于全服进度',deadlineLabel:'决断战出现时结束'});
addReviewedEvent20261025('fgo','fgo-final-1000-extended','奏章Ⅳ通关 · 1000圣晶石任务延期','1000圣晶石任务','通关应援','2026-12-20','2027-01-01T00:00:00+08:00','通关奏章Ⅳ，满足终章开放条件后领取1000个圣晶石。','12月20日维护后延长原任务期限，已领取的御主不能重复领取。','圣晶石×1000','通关奏章Ⅳ并满足原任务条件',{...finalOrder,startAt:null,startPrecision:'version',dateLabel:'12月20日维护后延长 — 12月31日 23:59',deadlineLabel:'12/31 23:59'});
const tap20={checked,externalActivity:false,official:'https://ys.mihoyo.com/main/news',verification:'TapTap 原神官方账号西风快报员公告'};
for(const id of ['gs-73-phase1-character-wishes','gs-73-phase1-weapon-wish']){
 const e=update(id);
 Object.assign(e,tap20,{source:'https://www.taptap.cn/moment/881855247218118362',crossSource:e.source,end:'2027-01-05',endAt:'2027-01-05T18:00:00+08:00',dateLabel:'12月16日7.3版本更新后 — 2027年1月5日 17:59',deadlineLabel:'01/05 17:59',detail:e.desc+'本期角色与武器祈愿同时结束。概率和保底规则请查看相应祈愿详情。'});
}
update('gs-training-sixth',{crossSource:'https://www.miyoushe.com/ys/article/79232315',timing:'请在1月25日03:59前选定兑换角色，当期未兑换的命星选择机会不保留。'});
update('gs-miliastra-star-season',{...tap20,source:'https://www.taptap.cn/moment/881912976888565350',end:'2027-01-18',endAt:'2027-01-18T12:00:00+08:00',dateLabel:'12月16日7.3版本更新后 — 1月18日 11:59:59',deadlineLabel:'01/18 11:59:59',condition:'在“我的奇域”发布界面报名汇星季并发布符合主题的作品',detail:'每账号最多投稿两个奇域。同一作品不能由不同账号重复投稿。作品应体现社交互动，使用异步互动可额外加分。',timing:'评审期为1月18日12:00至2月26日10:59:59，之后公示7个自然日。',rewards:'一号创作票券、原石及官方宣传机会'});
addReviewedEvent20261025('genshin','gs-73-difference','详寻殊异之理 · 差异校对挑战','详寻殊异之理','限时玩法','2026-12-18T10:00:00+08:00','2026-12-28T04:00:00+08:00','用特制留影机旋转、缩放立体映影，找出两组情景的差异。','完成魔神任务第七章第八幕及世界任务「早早失败的『图形对抗学』」后体验更佳，两者均非参加门槛。','原石与培养素材','冒险等阶≥20级，完成序章第三幕「巨龙与自由之歌」',{...tap20,source:'https://www.taptap.cn/moment/881944449540687423',dateLabel:'12月18日 10:00 — 12月28日 03:59',deadlineLabel:'12/28 03:59'});
for(const [id,note] of Object.entries({
 wow:'冬幕节持续至1月2日，12月25日可拆礼物。巨龙时代漫游于12月24日05:00结束，接下来是经典旧世。',
 ff14:'黄金的试炼第94期挑战魔导神门巴别塔，12月20日晚结束，网页登记至24日13:00。星芒节持续至31日。',
 endfield:'12月23日小刻寻访至11:59，蘑菇引入活动至12:00，网页活动分拣吧！管礼员于12:00开启。下次维护日期待公告。',
 arknights:'未许之地复刻关卡至12月26日03:59，商店、时装家具与现实之上六百米寻访至30日03:59。',
 fgo:'12月20日11:00维护，维护后开放终章。12月23日16:00开启团体战，奏章Ⅳ通关1000圣晶石任务延至31日23:59。',
 genshin:'详寻殊异之理至12月28日03:59，第一期角色和武器祈愿至1月5日17:59，千星创作赛汇星季投稿至1月18日11:59:59。'
}))Object.assign(GAMES.find(g=>g.id===id),{checked,note});
}
