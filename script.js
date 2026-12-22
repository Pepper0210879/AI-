// ==================== 新闻数据（每日更新此对象即可） ====================
const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';
const LAST_UPDATE_KEY = 'ai-news-last-update';
const LAST_VIEWED_DATE_KEY = 'ai-news-last-viewed-date';
const VENDOR_DISPLAY = {
    "OpenAI":       { color: "#7ab8d6", softBg: "#edf5fa", initial: "O", logo: "logos/OpenAI.png" },
    "Anthropic":    { color: "#c4a882", softBg: "#faf5ee", initial: "A", logo: "logos/Anthropic.png" },
    "Google":       { color: "#8ac4a0", softBg: "#effaf3", initial: "G", logo: "logos/Google.png" },
    "xAI":          { color: "#8ab4d4", softBg: "#eef5fb", initial: "X", logo: "logos/xAI.png" },
    "NVIDIA":       { color: "#a8c47a", softBg: "#f4f9ee", initial: "N", logo: "logos/NVDIA.png" },
    "Meta":         { color: "#8a9ad4", softBg: "#eff0fa", initial: "M", logo: "logos/Meta.png" },
    "微软":         { color: "#00A4EF", softBg: "#E6F5FD", initial: "微", logo: "logos/微软.jpg" },
    "阿里云":       { color: "#d4a06a", softBg: "#faf5ee", initial: "阿", logo: "logos/阿里云.png" },
    "火山引擎":     { color: "#8aaed4", softBg: "#eef5fb", initial: "火", logo: "logos/火山引擎.png" },
    "DeepSeek":     { color: "#7ab8d6", softBg: "#edf5fa", initial: "D", logo: "logos/DeepSeek.png" },
    "腾讯":         { color: "#8ac4a0", softBg: "#effaf3", initial: "腾", logo: "logos/腾讯.png" },
    "智谱AI":       { color: "#b4a0d4", softBg: "#f5f0fa", initial: "智", logo: "logos/智谱.png" },
    "智谱 AI":      { color: "#b4a0d4", softBg: "#f5f0fa", initial: "智", logo: "logos/智谱.png" },
    "MiniMax":      { color: "#d4a0b4", softBg: "#faf0f4", initial: "M", logo: "logos/MiniMax.png" },
    "月之暗面":     { color: "#b4a0d4", softBg: "#f5f0fa", initial: "月", logo: "logos/月之暗面.png" },
    "华为":         { color: "#d4a0a0", softBg: "#faf0f0", initial: "华", logo: "logos/华为.jpg" },
    "三星":         { color: "#8aaed4", softBg: "#eef5fb", initial: "三" },
    "小米":         { color: "#d4a882", softBg: "#faf5ee", initial: "米", logo: "logos/小米.jpg" },
    "昆仑万维":     { color: "#a0b0d4", softBg: "#f2f4fa", initial: "昆" },
    "字节跳动":     { color: "#8ab4d4", softBg: "#eef5fb", initial: "字" },
    "Stability AI": { color: "#b4a0d4", softBg: "#f5f0fa", initial: "S" },
    "波士顿动力":   { color: "#d4a0a0", softBg: "#faf0f0", initial: "B" },
    "Waymo":        { color: "#8ac4a0", softBg: "#effaf3", initial: "W" },
    "特斯拉":       { color: "#d4a0a0", softBg: "#faf0f0", initial: "T" },
    "新智具身":     { color: "#b4a0d4", softBg: "#f5f0fa", initial: "新" },
    "零一汽车":     { color: "#a8c47a", softBg: "#f4f9ee", initial: "零" },
    "蚂蚁灵波":     { color: "#d4a06a", softBg: "#faf5ee", initial: "蚂" },
    "Figure":       { color: "#8a9ad4", softBg: "#eff0fa", initial: "F" },
    "文远知行":     { color: "#7ab8d6", softBg: "#edf5fa", initial: "文" },
    "小马智行":     { color: "#8ac4a0", softBg: "#effaf3", initial: "马" },
    "QuestMobile":  { color: "#b4a0d4", softBg: "#f5f0fa", initial: "Q" },
    "支付宝":       { color: "#4a90d9", softBg: "#eef5fb", initial: "支" },
    "SK 海力士":    { color: "#8a9ad4", softBg: "#eff0fa", initial: "S" },
    "快手":         { color: "#d4a06a", softBg: "#faf5ee", initial: "快", logo: "logos/其他厂商/快手.png" },
    "台积电":       { color: "#8ac4a0", softBg: "#effaf3", initial: "台" },
    "蚂蚁集团":     { color: "#4a90d9", softBg: "#eef5fb", initial: "蚂" },
    "蔚来":         { color: "#7ab8d6", softBg: "#edf5fa", initial: "蔚" },
    "问界 M9":      { color: "#d4a0a0", softBg: "#faf0f0", initial: "问" },
    "星尘智能":     { color: "#b4a0d4", softBg: "#f5f0fa", initial: "星" },
    "Figure AI":    { color: "#8a9ad4", softBg: "#eff0fa", initial: "F" },
    "长鑫科技":     { color: "#a8c47a", softBg: "#f4f9ee", initial: "长" },
    "杉岩数据":     { color: "#7ab8d6", softBg: "#edf5fa", initial: "杉" },
    "FuriosaAI":    { color: "#d4a882", softBg: "#faf5ee", initial: "F" },
    "百川智能":     { color: "#7ab8d6", softBg: "#edf5fa", initial: "百" },
    "面壁智能":     { color: "#b4a0d4", softBg: "#f5f0fa", initial: "面" },
    "擎朗智能":     { color: "#d4a882", softBg: "#faf5ee", initial: "擎" },
    "光轮智能":     { color: "#a8c47a", softBg: "#f4f9ee", initial: "光" },
    "美团":         { color: "#d4a06a", softBg: "#faf5ee", initial: "美" },
    "抖音":         { color: "#8ab4d4", softBg: "#eef5fb", initial: "抖" },
    "星巴克":       { color: "#8ac4a0", softBg: "#effaf3", initial: "星" },
    "黄仁勋":       { color: "#a8c47a", softBg: "#f4f9ee", initial: "黄" },
    "Demis Hassabis": { color: "#8a9ad4", softBg: "#eff0fa", initial: "H" },
    "SK海力士":     { color: "#8a9ad4", softBg: "#eff0fa", initial: "S" },
    "小米汽车":     { color: "#d4a882", softBg: "#faf5ee", initial: "车" },
    "OpenRouter":   { color: "#7ab8d6", softBg: "#edf5fa", initial: "O" },
    "MiniMax":      { color: "#d4a0b4", softBg: "#faf0f4", initial: "M", logo: "logos/MiniMax.png" },
    "小鹏汽车":     { color: "#8ac4a0", softBg: "#effaf3", initial: "鹏" },
    "小鹏 IRON":    { color: "#8a9ad4", softBg: "#eff0fa", initial: "I" },
    "苹果":         { color: "#a0a8b0", softBg: "#f2f4f5", initial: "苹", logo: "logos/其他厂商/苹果.png" },
    "自变量机器人": { color: "#b4a0d4", softBg: "#f5f0fa", initial: "自" },
    "荣耀":         { color: "#4a90d9", softBg: "#eef5fb", initial: "荣" },
    "罗福莉（小米大模型负责人）": { color: "#d4a882", softBg: "#faf5ee", initial: "罗" },
    "黄仁勋（NVIDIA CEO）": { color: "#a8c47a", softBg: "#f4f9ee", initial: "黄" },
    "英特尔":         { color: "#0071c5", softBg: "#e6f0f8", initial: "英", logo: "https://www.google.com/s2/favicons?domain=intel.com&sz=64" },
    "鸿海（富士康）": { color: "#e60012", softBg: "#fde8ec", initial: "鸿", logo: "https://www.google.com/s2/favicons?domain=foxconn.com&sz=64" },
    "网易有道":       { color: "#e4393c", softBg: "#fde8ec", initial: "有", logo: "https://www.google.com/s2/favicons?domain=youdao.com&sz=64" },
    "宇树科技":       { color: "#1a1a2e", softBg: "#e8e8f0", initial: "宇", logo: "https://www.google.com/s2/favicons?domain=unitree.com&sz=64" },
    "Vbot 维他动力":  { color: "#00d4aa", softBg: "#e6faf5", initial: "V", logo: "https://www.google.com/s2/favicons?domain=vbot.ai&sz=64" },
    "博登智能":       { color: "#4a90d9", softBg: "#eef5fb", initial: "博", logo: "https://www.google.com/s2/favicons?domain=bodenai.com&sz=64" },
    "软银集团":       { color: "#c0c0c0", softBg: "#f5f5f5", initial: "软", logo: "https://www.google.com/s2/favicons?domain=softbank.jp&sz=64" },
    "_tag_map": {
        "三星": "三星", "小米": "小米", "MiMo": "小米", "小米汽车": "小米",
        "昆仑万维": "昆仑万维", "字节跳动": "字节跳动", "豆包": "字节跳动",
        "OpenAI": "OpenAI", "Anthropic": "Anthropic", "Google": "Google",
        "NVIDIA": "NVIDIA", "Meta": "Meta", "DeepSeek": "DeepSeek",
        "腾讯": "腾讯", "通义千问": "阿里云", "华为": "华为",
        "波士顿动力": "波士顿动力", "Atlas": "波士顿动力",
        "Waymo": "Waymo", "Robotaxi": "小马智行",
        "特斯拉": "特斯拉",
        "新智具身": "新智具身", "触觉": "新智具身",
        "零一汽车": "零一汽车",
        "蚂蚁灵波": "蚂蚁灵波",
        "文远知行": "文远知行",
        "小马智行": "小马智行",
        "QuestMobile": "QuestMobile",
        "支付宝": "支付宝", "AI支付": "支付宝",
        "SK海力士": "SK海力士", "HBM": "SK海力士",
        "百川智能": "百川智能", "医疗AI": "百川智能",
        "面壁智能": "面壁智能", "端侧AI": "面壁智能",
        "擎朗智能": "擎朗智能", "人形机器人": "擎朗智能",
        "光轮智能": "光轮智能",
        "美团": "美团", "Skill": "美团",
        "抖音": "抖音", "AI安全": "抖音",
        "星巴克": "星巴克", "AI应用": "星巴克",
        "黄仁勋": "黄仁勋",
        "Hassabis": "Demis Hassabis",
        "AI芯片": "NVIDIA",
        "蚂蚁集团": "支付宝",
        "物理AI": "光轮智能",
        "小米汽车": "小米"
    }
}
const NEWS_DATA = {
  "date": "2026-12-22",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 发布 GPT-Ada，可设计芯片并控制机器人",
              "summary": "当地时间12月21日，OpenAI 宣布推出 Voyager 计划，向部分企业和研究机构开放内部前沿模型，首个模型为 GPT-Ada，早期合作伙伴包括 AMD、Shopify 等。GPT-Ada 擅长芯片设计、内核优化与软件工程，从零设计的 64 位 RISC-V CPU 核吞吐量达参考核的 5 倍，并能在实验室真实机器人及仿真环境中完成控制任务。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34759319",
              "tags": [
                "前沿模型",
                "芯片设计",
                "机器人"
              ],
              "source": "澎湃新闻",
              "time": "当地时间12月21日"
            },
            {
              "title": "OpenAI 发布网络安全模型 GPT-6.2 Cyber",
              "summary": "当地时间12月21日，OpenAI 发布内部网络安全模型 GPT-6.2 Cyber，在 ExploitBench Plus 测试中击败 GPT-6.3 Astra、Gemini Titanium 等竞品，利用已知 Chrome 漏洞执行代码的成功率达 82.7%。OpenAI 同步放宽安全限制，并扩大 Daybreak Blue 项目范围。",
              "link": "https://www.ithome.com/1/045/429.htm",
              "tags": [
                "网络安全",
                "漏洞利用"
              ],
              "source": "IT之家",
              "time": "当地时间12月21日"
            },
            {
              "title": "曝 OpenAI 为三星开发 Hey ChatGPT 语音唤醒",
              "summary": "12月22日消息，OpenAI 被曝正在为三星 Galaxy 设备开发专属「Hey ChatGPT」语音唤醒功能，若落地，ChatGPT 或获得手机系统级语音入口。媒体对 ChatGPT 安卓应用进行拆解，发现相关唤醒词字符串，以及指向与三星日历、相册、提醒等原生应用联动的代码。",
              "link": "https://cj.sina.com.cn/articles/view/1644983660/620c756c02001zbmz",
              "tags": [
                "语音唤醒",
                "系统集成"
              ],
              "source": "新浪财经",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6",
              "summary": "当地时间12月22日，Anthropic 发布新一代大模型 Claude Opus 5.6 和 Sonnet 5.6，重点提升编程、视觉理解与空间感知能力，并新增 Claude 3D Builds 功能，可根据指令创建和修改 3D 模型。API 每 Token 定价与上一代保持一致，Sonnet 5.6 成为免费方案默认模型。",
              "link": "https://ishare.ifeng.com/c/s/8z3LQYFcI6C",
              "tags": [
                "基座模型",
                "3D建模",
                "空间推理"
              ],
              "source": "凤凰网科技",
              "time": "当地时间12月22日"
            },
            {
              "title": "Anthropic 入指首日股价跌超 10%",
              "summary": "12月21日美股开盘后，正式纳入纳斯达克100指数的 Anthropic（ANT）股价一度跌超 10%，报 139.56 美元，市值跌破两万亿美元。此前该股已连续六个交易日上涨，近期因宣布限制外部用户使用未来版本 Claude 开展大模型预训练研究而陷入争议。",
              "link": "https://m.zhitongcaijing.com/content/detail/1540938.html",
              "tags": [
                "股价",
                "纳斯达克100"
              ],
              "source": "智通财经",
              "time": "12月21日"
            },
            {
              "title": "Anthropic 修订 Claude 宪法，设七条铁律",
              "summary": "12月22日消息，Anthropic 更新《Claude 宪法》，新增七条不可逾越的硬性约束，覆盖反人类、夺权、网络攻击、大规模杀伤性武器等高危行为，并要求 Claude 跨 AI 协作时标记可疑指令、未经人类确认不得执行破坏性操作，强化高自主性下的 AI 安全底线。",
              "link": "https://www.ithome.com/1/045/443.htm",
              "tags": [
                "AI安全",
                "对齐"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌上线手机版 Antigravity，移动端 AI 编程",
              "summary": "当地时间12月21日，谷歌发布博文，宣布旗下 AI 编程智能体工具 Antigravity 已作为原生移动应用登陆 Android 和 iOS 移动端，用户可在手机上通过自然语言指挥 AI 编写代码。",
              "link": "https://www.ithome.com/1/045/434.htm",
              "tags": [
                "AI编程",
                "移动端"
              ],
              "source": "IT之家",
              "time": "当地时间12月21日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX 向 920 万美国儿童捐赠股票",
              "summary": "12月22日消息，SpaceX 在「向每位符合条件的美国儿童捐赠一股股票」承诺的首次分配中，已将一股 A 类普通股存入截至 12 月 17 日所有已认领账户，共为 920 万个账户提供资金。马斯克个人也向每个账户额外捐出一股，所有在 2026 年底前出生的儿童均有资格获得两股。",
              "link": "https://weibo.com/ttarticle/p/show?id=2309405378852611555751",
              "tags": [
                "股票捐赠",
                "儿童账户"
              ],
              "source": "财联社",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋年终信致歉：将全力以赴重赢信任",
              "summary": "12月22日消息，英伟达首席执行官黄仁勋在内部年终信中再次向员工致歉，称「我让你们失望了」，承诺「全力以赴」重塑信任与 AI 版图，试图提振因近期争议而受挫的员工士气。",
              "link": "https://m.huanqiu.com/article/4UX1VAJ6qdK",
              "tags": [
                "CEO致歉",
                "员工信"
              ],
              "source": "环球网",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 推出 Muse Network，智能体可互联协作",
              "summary": "当地时间12月22日，Meta 宣布为个人 AI 智能体 Muse 推出 Muse Network 与共享空间功能，双方智能体可在后台直接对话，代为比对日历、敲定约会或出行计划，并同步接入 WhatsApp。智能体间通过加密通道直接交换消息，超出预设规则的内容须经用户本人批准后方可发送。",
              "link": "https://www.ithome.com/1/045/435.htm",
              "tags": [
                "AI智能体",
                "多智能体协作"
              ],
              "source": "IT之家",
              "time": "当地时间12月22日"
            }
          ]
        }
      ]
    },
    "domestic": {
      "vendors": [
        {
          "name": "阿里云",
          "news": [
            {
              "title": "阿里携手嵊泗打造全国首个 Token 自由岛",
              "summary": "12月22日，浙江嵊泗县与阿里公益、千问办公联合宣布，将在黄龙岛打造全国首个「Token 自由岛」，面向数字游民和旅居游客提供免费 AI 服务，登岛住宿可免费申领一年 AI 会员。",
              "link": "https://www.ithome.com/1/045/545.htm",
              "tags": [
                "AI会员",
                "千问",
                "数字游民"
              ],
              "source": "IT之家",
              "time": "12月22日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "首款纯血豆包车型 AIVA ME7 开启预订",
              "summary": "12月21日，赛力斯赛豆科技旗下首款量产车型 AIVA ME7 在「AIVA 生命进化日」开启预订，预售价 25 万至 35 万元。该车首搭与火山引擎联合打造的豆包座舱助手双擎版，采用端云协同架构，支持免唤醒词、多人互动区分及自然连续对话，并具备记忆与主动服务能力。",
              "link": "https://www.ithome.com/1/045/159.htm",
              "tags": [
                "豆包座舱",
                "智能汽车",
                "端云协同"
              ],
              "source": "IT之家",
              "time": "12月21日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 将首次向普通用户收费",
              "summary": "12月21日消息，DeepSeek 即将在网页和 App 端推出付费功能。不同于主流 AI 助手普遍采用的订阅制，DeepSeek 选择按量计费，网页和 App 端默认免费，用户用完免费额度后可自行开启付费，收费标准参考 DeepSeek API 价格。这将是 DeepSeek 成立以来首次向普通用户提供付费服务。",
              "link": "https://www.ithome.com/1/045/360.htm",
              "tags": [
                "商业化",
                "按量计费"
              ],
              "source": "IT之家",
              "time": "12月21日消息"
            },
            {
              "title": "DeepSeek V4.1 Flash 首周调用量登顶全球",
              "summary": "12月21日消息，据 OpenRouter 数据测算，12 月 14 日发布的 DeepSeek V4.1 Flash 1214 上线首周调用量达 110 万亿 Token，占全球总盘子的三分之一以上并登顶。上周全球大模型总调用量 308 万亿 Token，前五名中中国模型占四席，前三名均为 DeepSeek 系列。",
              "link": "http://finance.sina.com.cn/tech/roll/2026-12-21/doc-inkewkkt7649766.shtml",
              "tags": [
                "调用量",
                "OpenRouter"
              ],
              "source": "新浪科技",
              "time": "12月21日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯混元 Hy4.1 flash 开放公测",
              "summary": "12月21日，腾讯混元宣布轻量模型 Hy4.1 flash 完成研发，面向日常办公等生产力场景开放公测。官方称其以约 1/12 的成本取得略好于旗舰版 Hy4 的效果，本次公测采用限量白名单，首批用户可在 WorkBuddy 中测试任务完成、Agent 能力和前端生成等场景。",
              "link": "http://finance.sina.com.cn/tech/roll/2026-12-21/doc-inkewuyp7679508.shtml",
              "tags": [
                "轻量模型",
                "公测"
              ],
              "source": "新浪科技",
              "time": "12月21日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "REDMI Note 18 Pro 首搭跌倒风险预警",
              "summary": "12月21日消息，小米 REDMI Note 18 全系出厂搭载澎湃 OS 4 系统，Note 18 Pro 首搭跌倒风险预警，支持步态实时检测。其三大步态健康 AI 模型可识别潜在跌倒风险，感知常见五大步态，精准检测步行步速。",
              "link": "https://www.onlinedown.net/article/10051554.htm",
              "tags": [
                "健康监测",
                "步态AI"
              ],
              "source": "IT之家",
              "time": "12月21日消息"
            }
          ]
        },
        {
          "name": "智谱AI",
          "news": []
        },
        {
          "name": "月之暗面",
          "news": [
            {
              "title": "月之暗面发布 Kimi K3.2 Flash 模型",
              "summary": "12月22日，月之暗面发布首个 Flash 模型 Kimi K3.2 Flash，支持百万 Tokens 上下文，并针对国产芯片优化适配。基准测试显示，K3.2 Flash 在代码、推理和 Agent 任务上均有不错表现，但在更难任务上仍弱于 K3.1 Pro。",
              "link": "https://www.ithome.com/1/045/486.htm",
              "tags": [
                "Flash模型",
                "国产芯片"
              ],
              "source": "IT之家",
              "time": "12月22日"
            },
            {
              "title": "汤臣倍健 7000 万元认购月之暗面 F 轮股份",
              "summary": "12月21日消息，汤臣倍健公告称，因 Moonshot AI 股权架构重组，投资标的变更为北京月之暗面科技股份有限公司，公司已签署 F 轮《增资协议》，以 7000 万元认购月之暗面 F 轮股份，完成后合计持有 0.13% 股权。这是汤臣倍健年内第三次对月之暗面追加投资。",
              "link": "https://www.nbd.com.cn/rss/zaker/articles/4683593.html",
              "tags": [
                "融资",
                "F轮"
              ],
              "source": "每日经济新闻",
              "time": "12月21日消息"
            }
          ]
        },
        {
          "name": "华为",
          "news": []
        }
      ]
    },
    "other": {
      "categories": [
        {
          "name": "其他厂商",
          "cards": [
            {
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊首次向第三方 AI 助手开放购物服务",
                  "summary": "12月21日，亚马逊宣布与 AI 智能体初创企业 Instinct 达成合作，使其成为首个获得官方授权、集成亚马逊购物服务的第三方个人 AI 助手。当用户在 Instinct 上寻求购物帮助时，可看到来自 Alexa for Shopping 的商品推荐，点击链接跳转亚马逊完成购买。",
                  "link": "https://www.ebrun.com/ebrungo/zb/731078.shtml",
                  "tags": [
                    "AI购物",
                    "智能体"
                  ],
                  "source": "亿邦动力",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "苹果 Siri 团队研发新一代 AI 智能体",
                  "summary": "12月20日消息，苹果 Siri 团队正在研发可在 iPhone 等设备上运行的新一代 AI 智能体。招聘信息显示，公司正招聘 Siri 智能体建模机器学习研究工程师，工作内容包括训练大语言模型理解用户请求并完成任务，同时优化模型运行效率以支持在设备端运行。",
                  "link": "https://m.huanqiu.com/article/4UVLcJt3iUD",
                  "tags": [
                    "AI智能体",
                    "端侧AI"
                  ],
                  "source": "环球网",
                  "time": "12月20日消息"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软 CEO 纳德拉呼吁向网络安全开放 AI 工具",
                  "summary": "当地时间12月20日，微软首席执行官纳德拉在社交平台发文呼吁，以更低成本向网络安全专业人员提前开放先进 AI 工具，并警告能力日益增强的 AI 系统正使软件漏洞更易被识别和利用。",
                  "link": "https://www.thepaper.cn/newsDetail_forward_34752950",
                  "tags": [
                    "AI安全",
                    "网络安全"
                  ],
                  "source": "澎湃新闻",
                  "time": "当地时间12月20日"
                }
              ]
            },
            {
              "title": "三星",
              "news": [
                {
                  "title": "机构：三星明年 HBM 出货份额有望超 SK 海力士",
                  "summary": "12月21日消息，市场研究机构 Counterpoint 预计，三星电子明年 HBM 出货量市场份额将达到 40%，超过 SK 海力士的 37% 升至第一位；今年 SK 海力士预计以 46% 位居第一，三星以 31% 排名第二。美光市场份额预计从 22% 升至 23%。",
                  "link": "https://cj.sina.com.cn/articles/view/8330648469/1f08b9b9507201e60d",
                  "tags": [
                    "HBM",
                    "存储芯片"
                  ],
                  "source": "新浪财经",
                  "time": "12月21日消息"
                }
              ]
            },
            {
              "title": "美团",
              "news": [
                {
                  "title": "美团推出「小美」App，AI 钱包可代下单",
                  "summary": "12月21日，美团推出「小美」App，这款个人助理基于 Personal Agent 架构，支持持续记忆、情景感知和跨时间执行，经用户授权后可连接日历、邮箱等服务，并在对话中完成筛选、比价、下单和履约跟进。「AI 钱包」需用户单独充值并设置预算上限与授权规则。",
                  "link": "https://g.pconline.com.cn/x/2187/21878848.html",
                  "tags": [
                    "AI助手",
                    "AI钱包"
                  ],
                  "source": "太平洋科技",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax 与四家国产 EDA 龙头达成战略合作",
                  "summary": "12月22日，MiniMax 官宣与华大九天、概伦电子、鸿芯微纳、芯和半导体四家国产 EDA 龙头达成战略合作，联合研发芯片设计智能体、推进模拟及数字芯片设计、探索芯片封装方案，目前已接入 10 余款国产 EDA 工具。",
                  "link": "https://www.ithome.com/1/045/673.htm",
                  "tags": [
                    "芯片设计",
                    "国产EDA"
                  ],
                  "source": "IT之家",
                  "time": "12月22日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "速腾聚创",
              "news": [
                {
                  "title": "速腾聚创发布 3D 安全激光雷达 Safety Airy",
                  "summary": "12月22日，速腾聚创发布全球首款 3D 安全激光雷达 Safety Airy，面向工业场景，发布即交付。其具备 270°×90° 立体视场角，可获取更完整的三维环境信息，提供超大半径 3D 预警区和保护区，并具备多档可配置检测能力。",
                  "link": "https://www.ithome.com/1/045/708.htm",
                  "tags": [
                    "激光雷达",
                    "工业安全"
                  ],
                  "source": "IT之家",
                  "time": "12月22日"
                }
              ]
            },
            {
              "title": "元戎启行",
              "news": [
                {
                  "title": "元戎启行新一代 Robotaxi 在深圳启动示范运营",
                  "summary": "12月22日消息，元戎启行基于量产车辆打造的新一代自动驾驶出租车（Robotaxi）在深圳正式启动示范运营，凭借规模化量产优势加速拓展全球市场。",
                  "link": "https://www.stcn.com/article/detail/4390027.html",
                  "tags": [
                    "Robotaxi",
                    "示范运营"
                  ],
                  "source": "证券时报",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏 Robotaxi 正式面向公众开放",
                  "summary": "12月22日，小鹏 Robotaxi 正式面向公众开放，用户可通过「小鹏 YOYO 自动驾驶」小程序体验，标志着小鹏自动驾驶从技术验证跨越到用户开放运营。",
                  "link": "https://www.xiaopeng.com/news/company_news/5633.html",
                  "tags": [
                    "Robotaxi",
                    "自动驾驶"
                  ],
                  "source": "小鹏官网",
                  "time": "12月22日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "魔法原子",
              "news": [
                {
                  "title": "曝魔法原子 CTO 陈春玉离职",
                  "summary": "12月22日消息，魔法原子 CTO 陈春玉已卸任 CTO 及法定代表人、董事、经理等职务，相关职位由总裁顾诗韬接任。公司回应称属正常经营变更，陈春玉转为技术顾问。",
                  "link": "https://www.ithome.com/1/045/450.htm",
                  "tags": [
                    "人事变动",
                    "具身智能"
                  ],
                  "source": "IT之家",
                  "time": "12月22日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "AI出海",
          "cards": []
        },
        {
          "name": "投资资讯",
          "cards": [
            {
              "title": "合肥深度睡眠",
              "news": [
                {
                  "title": "合肥深度睡眠获科大讯飞战略投资",
                  "summary": "12月22日消息，「合肥深度睡眠」已获科大讯飞及其旗下生态企业的战略投资。融资完成后，公司将加速 AI 助眠硬件产品的研发、迭代与市场落地。",
                  "link": "https://36kr.com/newsflashes/4121517734007042",
                  "tags": [
                    "AI助眠",
                    "战略投资"
                  ],
                  "source": "36氪",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "实感智能",
              "news": [
                {
                  "title": "实感智能完成 3000 万元天使轮融资",
                  "summary": "12月22日消息，空间物理 AI 感知公司「实感智能」完成 3000 万元天使轮融资，由国内代码型闪存芯片设计企业芯天下领投。本轮资金主要用于第一代产品投向海内外市场的销售拓展与产品研发迭代。",
                  "link": "https://36kr.com/p/4121318044684292",
                  "tags": [
                    "天使轮",
                    "AI感知"
                  ],
                  "source": "36氪",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "优艾智合",
              "news": [
                {
                  "title": "优艾智合冲刺港股 IPO，有望成移动操作机器人第一股",
                  "summary": "12月21日消息，移动操作机器人公司优艾智合启动港股招股，引入合肥国资为基石投资者，有望成为「移动操作机器人第一股」。公司业务覆盖晶圆厂、燃煤电厂等工业场景。",
                  "link": "http://finance.sina.com.cn/stock/hkstock/hkzmt/2026-12-21/doc-inkevxve3156678.shtml",
                  "tags": [
                    "IPO",
                    "工业机器人"
                  ],
                  "source": "新浪财经",
                  "time": "12月21日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "美国国会",
              "news": [
                {
                  "title": "美国众议院通过 AI 芯片出口管制法案",
                  "summary": "当地时间12月21日，美国众议院以 331 票赞成、0 票反对通过一揽子限制中国获取先进 AI 芯片的出口管制法案，并送交特朗普签署。该立法包含《人工智能监督法案》《MATCH 法案》和《芯片安全法案》三项法案内容。",
                  "link": "https://xnews.jin10.com/details/238137",
                  "tags": [
                    "芯片管制",
                    "出口限制"
                  ],
                  "source": "金十数据",
                  "time": "当地时间12月21日"
                }
              ]
            },
            {
              "title": "Counterpoint",
              "news": [
                {
                  "title": "Anthropic 营收领跑全球大模型，单用户月均营收是 OpenAI 的 7 倍",
                  "summary": "12月22日消息，Counterpoint《2026 年第三季度全球大语言模型市场观察》显示，Anthropic 每位用户月均营收为 18.16 美元，约为 OpenAI 的 7 倍、微软的 6 倍，用户规模增速达 158%。该指标包含企业和 API 服务营收，不能直接等同于消费者订阅金额。",
                  "link": "https://cj.sina.com.cn/articles/view/9082276182/21d58895607201kr7w",
                  "tags": [
                    "营收报告",
                    "大模型市场"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "汉语盘点",
              "news": [
                {
                  "title": "2026 年度字词揭晓：「智」「词元」入选",
                  "summary": "12月21日，「汉语盘点 2026」活动在京揭晓年度字词，经语料库大数据推荐、专家评议和网友投票，2026 国内年度字为「智」、年度词为「词元（Token）」；国际年度字为「人」、年度词为「人工智能治理」。",
                  "link": "https://sdxw.iqilu.com/w/article/YS0yMS0xNzU1NDAzNg.html",
                  "tags": [
                    "年度字词",
                    "人工智能治理"
                  ],
                  "source": "新华社",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "斯坦福",
              "news": [
                {
                  "title": "斯坦福 CS329Z 公开 Agent 工程课程课件",
                  "summary": "12月22日消息，斯坦福 CS329Z《Engineering AI Agents》课程已结课，公开全部课件、18 节课堂录像和开源作业。课程由杨笛一、John Yang 等人主讲，聚焦 Agent 工程化落地，吴恩达参与客座对谈。",
                  "link": "https://cs329z.stanford.edu/",
                  "tags": [
                    "Agent工程",
                    "开源课程"
                  ],
                  "source": "斯坦福",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "大睡理论",
              "news": [
                {
                  "title": "中国「大睡理论」走红海外科技圈",
                  "summary": "12月21日消息，中国互联网流行的「大睡理论」——「AI 负责卷，人负责睡」——走红海外并引发共鸣。其核心观点是，既然大模型进化速度过快，与其熬夜追赶，不如先休息等待 AI 解决问题。《黑神话：悟空》制作人冯骥等业内人士也建议普通人不必因 AI 焦虑而盲目买课。",
                  "link": "https://news.mydrivers.com/1/1174/1174963.htm",
                  "tags": [
                    "AI焦虑",
                    "行业观点"
                  ],
                  "source": "快科技",
                  "time": "12月21日消息"
                }
              ]
            },
            {
              "title": "独立开发者",
              "news": [
                {
                  "title": "开发者 5 年游戏被 ChatGPT 20 分钟仿制后退圈",
                  "summary": "12月22日消息，独立开发者 Rozz Games 耗时 5 年打造的 Steam 好评赛车游戏，被人用 ChatGPT 花 11 美元、20 分钟仿制并免费发布。该开发者宣布 2027 年 2 月退出游戏行业，引发大量玩家购买正版支持。",
                  "link": "https://www.gamersky.com/news/202612/2275538.shtml",
                  "tags": [
                    "Vibe Coding",
                    "独立开发者"
                  ],
                  "source": "游民星空",
                  "time": "12月22日消息"
                }
              ]
            }
          ]
        }
      ]
    },
    "ranking": {
      "platforms": [
        {
          "name": "LMArena",
          "date": "2026-09-13",
          "link": "https://lmarena.ai/leaderboard/text",
          "rankings": [
            {
              "model": "claude-fable-5",
              "score": "1506",
              "change": "±5"
            },
            {
              "model": "claude-opus-4-6-high",
              "score": "1505",
              "change": "±4"
            },
            {
              "model": "claude-opus-4-7-high",
              "score": "1502",
              "change": "±4"
            },
            {
              "model": "muse-spark-1.2 (xHigh)",
              "score": "1500",
              "change": "±11"
            },
            {
              "model": "claude-fable-5.1-max",
              "score": "1498",
              "change": "±8"
            },
            {
              "model": "claude-opus-4-6",
              "score": "1497",
              "change": "±3"
            },
            {
              "model": "claude-opus-4-7",
              "score": "1494",
              "change": "±4"
            },
            {
              "model": "muse-spark-1.3-max",
              "score": "1493",
              "change": "±9"
            },
            {
              "model": "gemini-3.8-flash-high",
              "score": "1493",
              "change": "±9"
            },
            {
              "model": "claude-opus-5-high",
              "score": "1493",
              "change": "±4"
            },
            {
              "model": "muse-spark-1.1",
              "score": "1493",
              "change": "±5"
            },
            {
              "model": "gemini-3.7-flash-high",
              "score": "1490",
              "change": "±8"
            },
            {
              "model": "muse-spark",
              "score": "1488",
              "change": "±6"
            },
            {
              "model": "claude-opus-5-max",
              "score": "1487",
              "change": "±5"
            },
            {
              "model": "gemini-3.1-pro-preview",
              "score": "1487",
              "change": "±3"
            },
            {
              "model": "gemini-3-pro",
              "score": "1485",
              "change": "±4"
            },
            {
              "model": "kimi-k3-max",
              "score": "1485",
              "change": "±5"
            },
            {
              "model": "gpt-5.6-sol-xhigh",
              "score": "1483",
              "change": "±5"
            },
            {
              "model": "glm-5.3-max",
              "score": "1483",
              "change": "±6"
            },
            {
              "model": "gpt-5.5-high",
              "score": "1482",
              "change": "±4"
            }
          ]
        },
        {
          "name": "OpenRouter",
          "date": "2026-12-21",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "121T tokens",
              "change": "↑>999%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "44T tokens",
              "change": "↓49%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11.6T tokens",
              "change": "↓7%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "8.57T tokens",
              "change": "↓23%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "8.42T tokens",
              "change": "↓41%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "8.19T tokens",
              "change": "↓5%"
            },
            {
              "model": "Hy4 flash",
              "score": "6.27T tokens",
              "change": "↓12%"
            },
            {
              "model": "Muse Ember 1.1 (free)",
              "score": "5.8T tokens",
              "change": "↓68%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "4.8T tokens",
              "change": "↓42%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "4.61T tokens",
              "change": "↑>999%"
            },
            {
              "model": "Jev 1.13",
              "score": "4.22T tokens",
              "change": "↑39%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "4.02T tokens",
              "change": "↑87%"
            },
            {
              "model": "GLM 5.4",
              "score": "3.58T tokens",
              "change": "↑63%"
            },
            {
              "model": "Jev 1.14",
              "score": "3.51T tokens",
              "change": "↑15%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "3.3T tokens",
              "change": "↓2%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "3.25T tokens",
              "change": "↓7%"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "3.24T tokens",
              "change": "↓3%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "3.1T tokens",
              "change": "↓25%"
            },
            {
              "model": "GPT-6.2 Sol",
              "score": "2.63T tokens",
              "change": "↓1%"
            },
            {
              "model": "Nemotron 3 Ultra (free)",
              "score": "2.42T tokens",
              "change": "↓32%"
            }
          ]
        },
        {
          "name": "Product Hunt",
          "date": "2026-09-16",
          "link": "https://www.producthunt.com/",
          "rankings": [
            {
              "name": "Weave Router 2.0",
              "category": "Open Source",
              "rank": 1,
              "link": "https://weaverouter.com"
            },
            {
              "name": "Appwrite 2.0",
              "category": "Open Source",
              "rank": 2,
              "link": "https://appwrite.io"
            },
            {
              "name": "Gemini 3.8 & 3.8 Live Extended Thinking",
              "category": "Bots",
              "rank": 3,
              "link": "https://gemini.google.com"
            },
            {
              "name": "Toki Coordination",
              "category": "Productivity",
              "rank": 4,
              "link": "https://toki.co"
            },
            {
              "name": "CAT ME app",
              "category": "Cats",
              "rank": 5,
              "link": "https://catme.app"
            },
            {
              "name": "Expand Board for macOS",
              "category": "Mac",
              "rank": 6,
              "link": "https://expandboard.app"
            },
            {
              "name": "Thread",
              "category": "Android",
              "rank": 7,
              "link": "https://thread.so"
            },
            {
              "name": "Fide Island",
              "category": "Mac",
              "rank": 8,
              "link": "https://fide.is"
            },
            {
              "name": "Twigg",
              "category": "API",
              "rank": 9,
              "link": "https://twigg.ai"
            },
            {
              "name": "Viktor.com",
              "category": "Productivity",
              "rank": 0,
              "link": "https://viktor.com"
            },
            {
              "name": "ZeroClick",
              "category": "Payments",
              "rank": 10,
              "link": "https://zeroclick.ai"
            },
            {
              "name": "Jottoo",
              "category": "Productivity",
              "rank": 11,
              "link": "https://jottoo.ai"
            },
            {
              "name": "flat.social",
              "category": "Events",
              "rank": 12,
              "link": "https://flat.social"
            },
            {
              "name": "Project Feed",
              "category": "Design Tools",
              "rank": 13,
              "link": "https://projectfeed.co"
            },
            {
              "name": "Convo",
              "category": "Sales",
              "rank": 14,
              "link": "https://convo.ai"
            },
            {
              "name": "LM-Kit One",
              "category": "API",
              "rank": 0,
              "link": "https://lm-kit.com"
            },
            {
              "name": "PeakHour 6",
              "category": "Mac",
              "rank": 15,
              "link": "https://peakhour.app"
            },
            {
              "name": "CreatorHat",
              "category": "Safari Extensions",
              "rank": 16,
              "link": "https://creatorhat.com"
            },
            {
              "name": "PhraseVault 3.0",
              "category": "Mac",
              "rank": 17,
              "link": "https://phrasevault.app"
            }
          ]
        }
      ]
    }
  }
};
const CATEGORY_DISPLAY = {
    "其他厂商":   { icon: "fas fa-building",    color: "#a0a8b0", softBg: "#f2f4f5" },
    "自动驾驶":   { icon: "fas fa-car",          color: "#82c4d4", softBg: "#eefafc" },
    "具身智能":   { icon: "fas fa-robot",        color: "#d4b482", softBg: "#faf6ee" },
    "AI出海":     { icon: "fas fa-ship",         color: "#8ac4a0", softBg: "#effaf3" },
    "投资资讯":   { icon: "fas fa-chart-line",   color: "#d4c482", softBg: "#faf9ee" },
    "行业趋势&观点":   { icon: "fas fa-lightbulb",    color: "#b4a0d4", softBg: "#f5f0fa" }
};

const PLATFORM_DISPLAY = {
    "LMArena":     { color: "#7ab8d6", softBg: "#edf5fa", initial: "L" },
    "OpenRouter":  { color: "#b4a0d4", softBg: "#f5f0fa", initial: "O" },
    "Product Hunt":{ color: "#d4a882", softBg: "#faf5ee", initial: "P" }
};

function enrichData(data) {
    if (!data || !data.sections) return;
    const secMeta = {
        overseas: { title: "海外主要厂商", icon: "fas fa-globe-americas", iconClass: "overseas" },
        domestic: { title: "国内主要厂商", icon: "fas fa-flag", iconClass: "domestic" },
        other:    { title: "其他关注", icon: "fas fa-layer-group", iconClass: "other" },
        ranking:  { title: "榜单情况", icon: "fas fa-trophy", iconClass: "ranking" }
    };
    for (const [key, meta] of Object.entries(secMeta)) {
        if (data.sections[key]) Object.assign(data.sections[key], meta);
    }
    for (const secKey of ['overseas', 'domestic']) {
        const vendors = data?.sections?.[secKey]?.vendors;
        if (!vendors) continue;
        for (const v of vendors) {
            const cfg = VENDOR_DISPLAY[v.name];
            if (cfg) { v.color = cfg.color; v.softBg = cfg.softBg; v.initial = cfg.initial; v.logo = cfg.logo; }
        }
    }
    const categories = data?.sections?.other?.categories;
    if (categories) {
        for (const c of categories) {
            const cfg = CATEGORY_DISPLAY[c.name];
            if (cfg) { c.icon = cfg.icon; c.color = cfg.color; c.softBg = cfg.softBg; }
        }
    }
    const platforms = data?.sections?.ranking?.platforms;
    if (platforms) {
        for (const p of platforms) {
            const cfg = PLATFORM_DISPLAY[p.name];
            if (cfg) { p.color = cfg.color; p.softBg = cfg.softBg; p.initial = cfg.initial; }
        }
    }
}

function resolveVendorByTags(tags) {
    if (!tags || !tags.length) return null;
    const map = VENDOR_DISPLAY._tag_map;
    for (const tag of tags) {
        if (map[tag]) return VENDOR_DISPLAY[map[tag]];
    }
    return null;
}

function resolveCompanyName(tags) {
    if (!tags || !tags.length) return null;
    const map = VENDOR_DISPLAY._tag_map;
    for (const tag of tags) {
        if (map[tag]) return map[tag];
    }
    return null;
}

function loadNewsData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            const ranking = parsed?.sections?.ranking?.platforms;
            if (ranking) {
                const firstItem = ranking[0]?.rankings?.[0];
                if (firstItem && ('change' in firstItem || 'upvotes' in firstItem)) {
                    localStorage.removeItem(STORAGE_KEY);
                    throw new Error('旧格式数据，已清除');
                }
            }
            enrichData(parsed);
            return parsed;
        }
    } catch (e) { /* ignore corrupt data */ }
    const data = JSON.parse(JSON.stringify(NEWS_DATA));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
}

async function loadNewsDataFromJSON() {
    autoConfirmBeforeRefresh();
    let lsData = null;
    let rawData = null;
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) lsData = JSON.parse(saved);
    } catch (e) { /* ignore */ }
    if (window.__RAW_DATA) rawData = window.__RAW_DATA;
    const rawDate = rawData?.date || '';
    const lsDate = lsData?.date || '';
    const lsEditTime = lsData?._manualEdit ? new Date(lsData._manualEdit).getTime() : 0;
    const rawEditTime = rawData?._manualEdit ? new Date(rawData._manualEdit).getTime() : 0;
    const isManualEdit = lsData?._manualEdit && lsDate === rawDate && lsEditTime >= rawEditTime;
    if (lsDate > rawDate || isManualEdit) {
        if (lsData) {
            delete lsData._manualEdit;
            enrichData(lsData);
            console.log('已从 localStorage 加载新闻数据（用户编辑优先）');
            return lsData;
        }
    }
    if (rawData) {
        enrichData(rawData);
        const cleanData = JSON.parse(JSON.stringify(rawData));
        delete cleanData._generated;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanData));
        localStorage.setItem(LAST_UPDATE_KEY, rawDate);
        console.log('已从 data.js 加载新闻数据（v' + rawDate + '）');
        return rawData;
    }
    if (lsData) {
        enrichData(lsData);
        console.log('已从 localStorage 加载新闻数据');
        return lsData;
    }
    try {
        const resp = await fetch('data.json?v=' + Date.now(), { cache: 'no-store' });
        if (resp.ok) {
            const data = await resp.json();
            enrichData(data);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            setLastUpdateTime(data.date);
            console.log('已从 data.json 加载新闻数据（v' + data.date + '）');
            return data;
        }
    } catch (e) {
        console.log('data.json fetch 不可用，尝试回退');
    }
    return loadNewsData();
}

function seedConfirmedData() {
    try {
        const INVALID_DATES = ['2026-05-26'];
        const confirmed = JSON.parse(localStorage.getItem(CONFIRMED_KEY) || '{}');
        let changed = false;
        for (const d of INVALID_DATES) {
            if (confirmed[d]) {
                delete confirmed[d];
                changed = true;
                console.log('清除无效日期:', d);
            }
        }
        const seedVersion = window.__SEED_VERSION || 1;
        const cachedVersion = localStorage.getItem('ai-news-seed-version');
        if (String(seedVersion) !== cachedVersion) {
            localStorage.removeItem(CONFIRMED_KEY);
            localStorage.removeItem(STORAGE_KEY);
            localStorage.setItem('ai-news-seed-version', String(seedVersion));
            console.log('种子数据版本更新，已自动清除全部缓存，刷新后即见最新数据');
        }
        if (window.__SEED_CONFIRMED) {
            for (const [dateStr, data] of Object.entries(window.__SEED_CONFIRMED)) {
                confirmed[dateStr] = data;
                changed = true;
            }
            if (Object.keys(window.__SEED_CONFIRMED).length > 0) {
                console.log('种子数据已同步:', Object.keys(window.__SEED_CONFIRMED).join(', '));
            }
        }
        if (changed) {
            localStorage.setItem(CONFIRMED_KEY, JSON.stringify(confirmed));
        }
    } catch (e) { /* ignore */ }
}

function autoConfirmBeforeRefresh() {
    seedConfirmedData();
    try {
        const oldSaved = localStorage.getItem(STORAGE_KEY);
        if (!oldSaved) return;
        const oldData = JSON.parse(oldSaved);
        const oldDate = oldData.date;
        if (!oldDate) return;
        const confirmed = JSON.parse(localStorage.getItem(CONFIRMED_KEY) || '{}');
        if (!confirmed[oldDate]) {
            confirmed[oldDate] = JSON.parse(JSON.stringify(oldData));
            localStorage.setItem(CONFIRMED_KEY, JSON.stringify(confirmed));
            console.log('自动确认遗漏日期:', oldDate);
        }
    } catch (e) { /* ignore */ }
}

let newsData = null;
let dataReady = (async () => {
    newsData = await loadNewsDataFromJSON();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPage);
    } else {
        initPage();
    }
})();

function initPage() {
    const todayStr = getTodayStr();
    const currentDate = newsData?.date || todayStr;
    const savedDate = localStorage.getItem(LAST_VIEWED_DATE_KEY);
    if (savedDate && currentDate > savedDate) {
        localStorage.setItem(LAST_VIEWED_DATE_KEY, currentDate);
        console.log(`网页已更新：从 ${savedDate} 自动刷新到最新日期 ${currentDate}`);
    }
    updateHeaderDate();
    renderContent();
    setupEventListeners();
}

const state = {
    currentCategory: 'all',
    isLoading: false
};

function updateHeaderDate(dateStr) {
    const today = new Date();
    const d = dateStr ? new Date(dateStr + 'T00:00:00') : today;
    const timeEl = document.getElementById('update-time');
    if (timeEl) {
        const lastUpdate = getLastUpdateTime();
        if (lastUpdate) {
            const lu = new Date(lastUpdate);
            const datePart = `${lu.getMonth() + 1}月${lu.getDate()}日`;
            const timePart = lu.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
            timeEl.textContent = `${datePart} ${timePart}`;
        } else if (dateStr) {
            timeEl.textContent = d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        } else {
            const now = new Date();
            const datePart = `${now.getMonth() + 1}月${now.getDate()}日`;
            const timePart = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
            timeEl.textContent = `${datePart} ${timePart}`;
        }
    }
    const dateEl = document.getElementById('header-date');
    if (dateEl) {
        const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        dateEl.textContent = `${d.getMonth() + 1}月${d.getDate()}日 ${weekdays[d.getDay()]} · 早报`;
    }
}

function getLastUpdateTime() {
    try {
        const ts = localStorage.getItem(LAST_UPDATE_KEY);
        return ts || null;
    } catch (e) {
        return null;
    }
}

function setLastUpdateTime(dateStr) {
    localStorage.setItem(LAST_UPDATE_KEY, dateStr || new Date().toISOString().slice(0, 10));
}

function renderContent(filter = 'all') {
    const grid = document.getElementById('content-grid');
    grid.innerHTML = '';
    const sections = newsData.sections;
    if (filter === 'all' || filter === 'overseas') {
        grid.appendChild(renderVendorCards('overseas', sections.overseas, [2, 2, 2]));
    }
    if (filter === 'all' || filter === 'domestic') {
        grid.appendChild(renderVendorCards('domestic', sections.domestic, [2, 2, 2, 2]));
    }
    if (filter === 'all' || filter === 'other') {
        grid.appendChild(renderOtherSection(sections.other));
    }
    if (filter === 'all' || filter === 'ranking') {
        grid.appendChild(renderRankingSection(sections.ranking));
    }
}

function renderVendorSection(key, section) {
    const el = document.createElement('section');
    el.className = 'content-section';
    el.dataset.category = key;
    const totalNews = section.vendors.reduce((sum, v) => sum + v.news.length, 0);
    el.innerHTML = `
        <div class="section-header">
            <div class="section-title">
                <div class="section-icon ${section.iconClass}">
                    <i class="${section.icon}"></i>
                </div>
                <h2>${section.title}</h2>
            </div>
            <span class="item-count">${totalNews} 条</span>
        </div>
        ${section.vendors.map(vendor => renderVendorGroup(vendor)).join('')}
    `;
    return el;
}

function renderVendorCards(key, section, rowSizes = []) {
    const el = document.createElement('section');
    el.className = 'content-section';
    el.dataset.category = key;
    const totalNews = section.vendors.reduce((sum, v) => sum + v.news.length, 0);
    let vendorIdx = 0;
    const rowsHtml = rowSizes.map(size => {
        const rowVendors = section.vendors.slice(vendorIdx, vendorIdx + size);
        vendorIdx += size;
        const cardsHtml = rowVendors.map((vendor, i) => {
            const actualIdx = vendorIdx - size + i;
            const hasNews = vendor.news.length > 0;
            const newsListHtml = hasNews
                ? vendor.news.map(n => `
                    <div class="vendor-card-news-item">
                        <div class="vendor-card-news-title">${n.title}</div>
                    </div>
                `).join('')
                : (() => {
                    const recentNews = getRecentNewsForVendor(vendor.name, key);
                    if (recentNews.length === 0) {
                        return '<div class="vendor-card-empty">本日无新闻</div>';
                    }
                    const recentHtml = recentNews.map(n => {
                        const d = new Date(n.date + 'T00:00:00');
                        const dateLabel = `${d.getMonth() + 1}月${d.getDate()}日早报`;
                        const title = n.title.length > 25 ? n.title.slice(0, 25) + '...' : n.title;
                        return `<div class="vendor-card-recent-item"><span class="vendor-card-recent-date">${dateLabel}</span><span class="vendor-card-recent-title"${n.link ? ` data-link="${n.link}"` : ''}>${title}</span></div>`;
                    }).join('');
                    return `<div class="vendor-card-empty"><div class="vendor-card-empty-label">本日无新闻，关注近期新闻</div><div class="vendor-card-recent">${recentHtml}</div></div>`;
                })();
            return `
                <div class="vendor-card" data-category="${key}" data-vendor-index="${actualIdx}" tabindex="0" role="button" aria-label="查看 ${vendor.name} 详情">
                    <div class="vendor-card-header">
                        <div class="vendor-card-icon${vendor.logo ? ' has-logo' : ''}" style="background: ${vendor.softBg}; color: ${vendor.color}; border: 1px solid ${vendor.color}30;">
                            ${vendor.logo ? `<img src="${vendor.logo}" alt="${vendor.name}" class="vendor-card-logo-img" onerror="this.style.display='none';this.parentElement.textContent='${vendor.initial}';this.parentElement.classList.remove('has-logo');">` : vendor.initial}
                        </div>
                        <span class="vendor-card-name">${vendor.name}</span>
                        <span class="vendor-card-news-count">${vendor.news.length} 条</span>
                    </div>
                    <div class="vendor-card-news-list">
                        ${newsListHtml}
                    </div>
                </div>
            `;
        }).join('');
        return `<div class="vendor-cards-row" style="--cols: ${size}">${cardsHtml}</div>`;
    }).join('');
    el.innerHTML = `
        <div class="section-header" data-toggle-section>
            <div class="section-title">
                <div class="section-icon ${section.iconClass}">
                    <i class="${section.icon}"></i>
                </div>
                <h2>${section.title}</h2>
            </div>
            <div class="section-header-right">
                <span class="item-count">${totalNews} 条</span>
                <span class="section-toggle"><i class="fas fa-chevron-down"></i></span>
            </div>
        </div>
        ${rowsHtml}
    `;
    return el;
}

function renderVendorGroup(vendor) {
    const logoHtml = vendor.logo
        ? `<img src="${vendor.logo}" alt="${vendor.name}" class="vendor-logo-img" onerror="this.style.display='none';this.parentElement.textContent='${vendor.initial}';this.parentElement.classList.remove('has-logo');">`
        : vendor.initial;
    const logoClass = vendor.logo ? ' has-logo' : '';
    return `
        <div class="vendor-group">
            <div class="vendor-header">
                <div class="vendor-icon${logoClass}" style="background: ${vendor.softBg}; color: ${vendor.color}; border: 1px solid ${vendor.color}30;">
                    ${logoHtml}
                </div>
                <h3>${vendor.name}</h3>
                <span class="vendor-news-count">${vendor.news.length} 条新闻</span>
            </div>
            <div class="items-list">
                ${vendor.news.map(item => renderNewsItem(item, vendor)).join('')}
            </div>
        </div>
    `;
}

function renderNewsItem(item, vendor) {
    const color = vendor.color;
    const softBg = vendor.softBg;
    return `
        <article class="news-item">
            <div class="item-header">
                <span class="source-badge" style="background: ${softBg}; color: ${color}; border: 1px solid ${color}30;">${item.source}</span>
                <span class="time-badge">${item.time}</span>
            </div>
            <h3 class="item-title">${item.title}</h3>
            <p class="item-summary">${item.summary}</p>
            <a class="item-link" href="${item.link}" target="_blank" rel="noopener">
                <i class="fas fa-external-link-alt"></i>
                查看原文
            </a>
            ${item.tags ? `<div class="item-tags">${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
        </article>
    `;
}

function renderOtherSection(section) {
    const el = document.createElement('section');
    el.className = 'content-section';
    el.dataset.category = 'other';
    const activeCategories = section.categories
        .map((c, i) => ({ ...c, origIndex: i }))
        .filter(c => c.cards && c.cards.length > 0);
    const totalNews = activeCategories.reduce((sum, c) => sum + c.cards.reduce((s, card) => s + card.news.length, 0), 0);
    el.setAttribute('id', 'other-section');
    if (activeCategories.length === 0) {
        el.innerHTML = `
            <div class="section-header" data-toggle-section>
                <div class="section-title">
                    <div class="section-icon ${section.iconClass}">
                        <i class="${section.icon}"></i>
                    </div>
                    <h2>${section.title}</h2>
                </div>
                <div class="section-header-right">
                    <span class="item-count">0 条</span>
                    <span class="section-toggle"><i class="fas fa-chevron-down"></i></span>
                </div>
            </div>
            <div class="vendor-card-empty" style="padding: 2rem;">本日无新闻</div>
        `;
        return el;
    }
    const firstCat = activeCategories[0];
    el.innerHTML = `
        <div class="section-header" data-toggle-section>
            <div class="section-title">
                <div class="section-icon ${section.iconClass}">
                    <i class="${section.icon}"></i>
                </div>
                <h2>${section.title}</h2>
            </div>
            <div class="section-header-right">
                <span class="item-count">${totalNews} 条</span>
                <span class="section-toggle"><i class="fas fa-chevron-down"></i></span>
            </div>
        </div>
        <div class="other-tabs">
            ${activeCategories.map((c, i) => `
                <button class="other-tab ${i === 0 ? 'active' : ''}" data-cat-index="${c.origIndex}">
                    <i class="${c.icon}"></i> ${c.name}
                </button>
            `).join('')}
        </div>
        <div class="vendor-cards-row" id="other-cards-row" style="--cols: 2">
            ${renderOtherCards(firstCat, firstCat.origIndex)}
        </div>
    `;
    setTimeout(() => {
        el.querySelectorAll('.other-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const idx = parseInt(tab.dataset.catIndex);
                const cat = section.categories[idx];
                el.querySelectorAll('.other-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const row = el.querySelector('#other-cards-row');
                row.innerHTML = renderOtherCards(cat, idx);
            });
        });
    }, 0);
    return el;
}

function renderOtherCards(cat, catIndex) {
    if (!cat.cards || cat.cards.length === 0) {
        return '<div class="vendor-card vendor-card--empty"><div class="vendor-card-empty">本日无新闻</div></div>';
    }
    return cat.cards.map((card, cardIdx) => {
        const vd = VENDOR_DISPLAY[card.title];
        let iconHtml;
        if (vd) {
            const cardLogo = vd.logo
                ? `<img src="${vd.logo}" alt="${card.title}" class="vendor-card-logo-img" onerror="this.style.display='none';this.parentElement.textContent='${vd.initial}';">`
                : vd.initial;
            const cardLogoClass = vd.logo ? ' has-logo' : '';
            iconHtml = `<div class="vendor-card-icon${cardLogoClass}" style="background: ${vd.softBg}; color: ${vd.color}; border: 1px solid ${vd.color}30;">${cardLogo}</div>`;
        } else {
            iconHtml = `<div class="vendor-card-icon" style="background: ${cat.softBg}; color: ${cat.color}; border: 1px solid ${cat.color}30;"><i class="${cat.icon}" style="font-size: 0.8rem;"></i></div>`;
        }
        const newsItemsHtml = card.news.map((item, newsIdx) => `
            <div class="vendor-card-news-item" data-card-index="${cardIdx}" data-news-index="${newsIdx}">
                <div class="vendor-card-news-title">${item.title}</div>
            </div>
        `).join('');
        return `
        <div class="vendor-card other-news-card" data-cat-index="${catIndex}" data-card-index="${cardIdx}" tabindex="0" role="button" aria-label="查看详情">
            <div class="vendor-card-header">
                ${iconHtml}
                <span class="vendor-card-name">${card.title}</span>
            </div>
            <div class="vendor-card-news-list">
                ${newsItemsHtml}
            </div>
        </div>
        `;
    }).join('');
}

function renderRankingSection(section) {
    const el = document.createElement('section');
    el.className = 'content-section';
    el.dataset.category = 'ranking';
    el.innerHTML = `
        <div class="section-header" data-toggle-section>
            <div class="section-title">
                <div class="section-icon ${section.iconClass}">
                    <i class="${section.icon}"></i>
                </div>
                <h2>${section.title}</h2>
            </div>
            <div class="section-header-right">
                <span class="item-count">${section.platforms.length} 个榜单</span>
                <span class="section-toggle"><i class="fas fa-chevron-down"></i></span>
            </div>
        </div>
        <div class="ranking-grid">
            ${section.platforms.map(p => renderRankingCard(p)).join('')}
        </div>
    `;
    return el;
}

function renderRankingCard(platform) {
    const isPH = platform.rankings.length > 0 && 'name' in platform.rankings[0];
    const linkAttr = platform.link ? `href="${platform.link}" target="_blank" rel="noopener" title="查看完整榜单"` : '';
    return `
        <div class="ranking-card">
            <a class="ranking-card-header" ${linkAttr}>
                <div class="ranking-platform">
                    <div class="ranking-platform-icon" style="background: ${platform.softBg}; color: ${platform.color}; border: 1px solid ${platform.color}30;">
                        ${platform.initial}
                    </div>
                    <h4>${platform.name}</h4>
                    ${platform.link ? '<i class="fas fa-external-link-alt ranking-link-icon"></i>' : ''}
                </div>
                <span class="ranking-date">${platform.date}</span>
            </a>
            <div class="ranking-list">
                ${platform.rankings.map((r, i) => `
                    <div class="ranking-item">
                        <span class="ranking-num ${i < 3 ? 'top' + (i + 1) : 'other'}">${i + 1}</span>
                        ${isPH && r.link
                            ? `<a class="ranking-model ranking-model-link" href="${r.link}" target="_blank" rel="noopener" title="访问 ${r.name} 官网">${r.name}</a>`
                            : `<span class="ranking-model">${isPH ? r.name : r.model}</span>`
                        }
                        ${isPH
                            ? `<span class="ranking-category">${r.category || ''}</span>`
                            : `<span class="ranking-score">${r.score}</span>`
                        }
                        ${!isPH && r.change
                            ? `<span class="ranking-change ${r.change.startsWith('↑') || r.change.startsWith('+') ? 'up' : r.change.startsWith('↓') || r.change.startsWith('-') ? 'down' : 'flat'}">${r.change}</span>`
                            : ''
                        }
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function setupEventListeners() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchCategory(btn));
    });
    setupDateSelector();
    document.querySelector('.export-btn').addEventListener('click', () => {
        showToast('正在打开打印对话框，选择「存储为PDF」即可...');
        setTimeout(() => window.print(), 500);
    });
    setupBackToTop();
    setupKeyboardNav();
    document.getElementById('content-grid').addEventListener('click', (e) => {
        const title = e.target.closest('.vendor-card-recent-title[data-link]');
        if (!title) return;
        e.stopPropagation();
        e.preventDefault();
        window.open(title.dataset.link, '_blank', 'noopener');
    });
    document.getElementById('content-grid').addEventListener('click', (e) => {
        const card = e.target.closest('.vendor-card');
        if (!card) return;
        const category = card.dataset.category;
        const vendorIndex = parseInt(card.dataset.vendorIndex);
        openVendorModal(category, vendorIndex);
    });
    document.getElementById('content-grid').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const card = e.target.closest('.vendor-card');
            if (!card) return;
            e.preventDefault();
            if (card.classList.contains('other-news-card')) {
                const catIndex = parseInt(card.dataset.catIndex);
                const cardIndex = parseInt(card.dataset.cardIndex);
                const firstItem = card.querySelector('.vendor-card-news-item');
                const newsIndex = firstItem ? parseInt(firstItem.dataset.newsIndex) : 0;
                openOtherNewsModal(catIndex, cardIndex, newsIndex);
                return;
            }
            const category = card.dataset.category;
            const vendorIndex = parseInt(card.dataset.vendorIndex);
            openVendorModal(category, vendorIndex);
        }
    });
    document.getElementById('content-grid').addEventListener('click', (e) => {
        const card = e.target.closest('.other-news-card');
        if (!card) return;
        const catIndex = parseInt(card.dataset.catIndex);
        const cardIndex = parseInt(card.dataset.cardIndex);
        const newsItem = e.target.closest('.vendor-card-news-item');
        const newsIndex = newsItem ? parseInt(newsItem.dataset.newsIndex) : 0;
        openOtherNewsModal(catIndex, cardIndex, newsIndex);
    });
    document.getElementById('modal-close').addEventListener('click', closeVendorModal);
    document.getElementById('vendor-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeVendorModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (document.getElementById('vendor-modal').classList.contains('active')) {
                closeVendorModal();
            } else if (document.getElementById('source-modal').classList.contains('active')) {
                closeSourceModal();
            }
        }
    });
    document.getElementById('source-info-btn').addEventListener('click', openSourceModal);
    document.getElementById('source-modal-close').addEventListener('click', closeSourceModal);
    document.getElementById('source-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeSourceModal();
    });
    document.getElementById('content-grid').addEventListener('click', (e) => {
        const header = e.target.closest('[data-toggle-section]');
        if (!header) return;
        const section = header.closest('.content-section');
        if (section) section.classList.toggle('collapsed');
    });
}

function switchCategory(btn) {
    state.currentCategory = btn.dataset.category;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderContent(state.currentCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupDateSelector() {
    const dateInput = document.getElementById('custom-date-input');
    const dateBtn = document.getElementById('custom-date-btn');
    const todayStr = getTodayStr();
    const confirmed = getConfirmedDates();
    const confirmedDates = Object.keys(confirmed).sort();
    const minDate = confirmedDates.length > 0 ? confirmedDates[0] : todayStr;
    dateInput.min = minDate;
    dateInput.max = todayStr;
    const displayDate = newsData?.date || todayStr;
    dateInput.value = displayDate;
    let lastValidDate = displayDate;
    dateBtn.addEventListener('click', () => {
        if (dateInput.classList.contains('visible')) {
            dateInput.classList.remove('visible');
            return;
        }
        dateInput.classList.add('visible');
        dateInput.showPicker ? dateInput.showPicker() : dateInput.focus();
    });
    dateInput.addEventListener('change', () => {
        const selected = dateInput.value;
        if (!selected) return;
        if (selected !== todayStr && !confirmed[selected]) {
            showToast(`${selected} 暂无内容，不可选择`);
            dateInput.value = lastValidDate;
            return;
        }
        lastValidDate = selected;
        localStorage.setItem(LAST_VIEWED_DATE_KEY, selected);
        dateInput.classList.remove('visible');
        showLoading();
        setTimeout(() => {
            hideLoading();
            if (selected === todayStr) {
                loadTodayData();
                updateHeaderDate();
                renderContent(state.currentCategory);
            } else {
                const snap = loadConfirmedDate(selected);
                if (snap) {
                    newsData = snap;
                    enrichData(newsData);
                    updateHeaderDate(selected);
                    renderContent(state.currentCategory);
                }
            }
        }, 200);
    });
}

function getTodayStr() {
    return new Date().toISOString().split('T')[0];
}

function getConfirmedDates() {
    try {
        return JSON.parse(localStorage.getItem(CONFIRMED_KEY) || '{}');
    } catch (e) {
        return {};
    }
}

function loadConfirmedDate(dateStr) {
    const confirmed = getConfirmedDates();
    return confirmed[dateStr] || null;
}

function getRecentNewsForVendor(vendorName, sectionKey) {
    const confirmed = getConfirmedDates();
    const todayStr = getTodayStr();
    const cutoffDate = new Date(todayStr);
    cutoffDate.setDate(cutoffDate.getDate() - 7);
    const cutoffStr = cutoffDate.toISOString().slice(0, 10);
    const dates = Object.keys(confirmed)
        .filter(d => d !== todayStr && d >= cutoffStr)
        .sort()
        .reverse();
    const seen = new Set();
    const result = [];
    for (const dateStr of dates) {
        if (result.length >= 3) break;
        const data = confirmed[dateStr];
        const vendors = data?.sections?.[sectionKey]?.vendors;
        if (!vendors) continue;
        const vendor = vendors.find(v => v.name === vendorName);
        if (!vendor || !vendor.news) continue;
        for (const item of vendor.news) {
            if (result.length >= 3) break;
            if (seen.has(item.title)) continue;
            seen.add(item.title);
            result.push({ title: item.title, date: data.date || dateStr, link: item.link || '' });
        }
    }
    return result;
}

function loadTodayData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            newsData = JSON.parse(saved);
            enrichData(newsData);
            return;
        }
    } catch (e) {}
    if (window.__RAW_DATA) {
        newsData = window.__RAW_DATA;
        enrichData(newsData);
    }
}

function setupBackToTop() {
    const btn = document.getElementById('back-to-top');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                btn.classList.toggle('visible', window.scrollY > 500);
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function setupKeyboardNav() {
    document.querySelector('.category-tabs').addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const tabs = [...document.querySelectorAll('.tab-btn')];
            const currentIdx = tabs.indexOf(document.activeElement);
            const nextIdx = e.key === 'ArrowRight'
                ? (currentIdx + 1) % tabs.length
                : (currentIdx - 1 + tabs.length) % tabs.length;
            tabs[nextIdx].focus();
            tabs[nextIdx].click();
        }
    });
}

function openVendorModal(category, vendorIndex) {
    const vendor = newsData.sections[category].vendors[vendorIndex];
    if (!vendor || vendor.news.length === 0) return;
    const iconEl = document.getElementById('modal-vendor-icon');
    iconEl.style.cssText = `background: ${vendor.softBg}; color: ${vendor.color}; border: 1px solid ${vendor.color}30;`;
    if (vendor.logo) {
        iconEl.innerHTML = `<img src="${vendor.logo}" alt="${vendor.name}" class="vendor-logo-img" onerror="this.style.display='none';this.parentElement.textContent='${vendor.initial}';this.parentElement.classList.remove('has-logo');">`;
        iconEl.classList.add('has-logo');
    } else {
        iconEl.textContent = vendor.initial;
        iconEl.classList.remove('has-logo');
    }
    document.getElementById('modal-vendor-name').textContent = vendor.name;
    document.getElementById('modal-news-count').textContent = `共 ${vendor.news.length} 条新闻`;
    renderModalBody(vendor);
    document.getElementById('vendor-modal').classList.add('active');
    document.body.classList.add('modal-open');
}

function closeVendorModal() {
    document.getElementById('vendor-modal').classList.remove('active');
    document.body.classList.remove('modal-open');
}

function openSourceModal() {
    document.getElementById('source-modal').classList.add('active');
    document.body.classList.add('modal-open');
}

function closeSourceModal() {
    document.getElementById('source-modal').classList.remove('active');
    document.body.classList.remove('modal-open');
}

function openOtherNewsModal(catIndex, cardIndex, newsIndex) {
    const cat = newsData.sections.other.categories[catIndex];
    const card = cat.cards[cardIndex];
    const item = card.news[newsIndex];
    if (!item) return;
    const cardTitle = card.title;
    const vd = VENDOR_DISPLAY[cardTitle];
    const iconEl2 = document.getElementById('modal-vendor-icon');
    if (vd) {
        iconEl2.style.cssText = `background: ${vd.softBg}; color: ${vd.color}; border: 1px solid ${vd.color}30;`;
        if (vd.logo) {
            iconEl2.innerHTML = `<img src="${vd.logo}" alt="${cardTitle}" class="vendor-logo-img" onerror="this.style.display='none';this.parentElement.textContent='${vd.initial}';this.parentElement.classList.remove('has-logo');">`;
            iconEl2.classList.add('has-logo');
        } else {
            iconEl2.textContent = vd.initial;
            iconEl2.classList.remove('has-logo');
        }
    } else {
        iconEl2.style.cssText = `background: ${cat.softBg}; color: ${cat.color}; border: 1px solid ${cat.color}30;`;
        iconEl2.innerHTML = `<i class="${cat.icon}" style="font-size: 0.8rem;"></i>`;
        iconEl2.classList.remove('has-logo');
    }
    document.getElementById('modal-vendor-name').textContent = cardTitle;
    document.getElementById('modal-news-count').textContent = '';
    const dateStr = formatNewsDate(newsData.date);
    document.getElementById('modal-body').innerHTML = `
        <div class="modal-news-block">
            <h3 class="modal-news-title">${item.title}</h3>
            <div class="modal-news-meta">
                <a class="modal-news-source" href="${item.link}" target="_blank" rel="noopener" style="background: ${cat.softBg}; color: ${cat.color}; border: 1px solid ${cat.color}30;">
                    ${item.source}
                </a>
                ${item.tags ? item.tags.map(t => `<span class="tag">${t}</span>`).join('') : ''}
            </div>
            <p class="modal-news-summary">${item.summary}</p>
        </div>
    `;
    document.getElementById('vendor-modal').classList.add('active');
    document.body.classList.add('modal-open');
}

function renderModalBody(vendor) {
    const bodyEl = document.getElementById('modal-body');
    const dateStr = formatNewsDate(newsData.date);
    bodyEl.innerHTML = vendor.news.map((item, i) => `
        <div class="modal-news-block ${i > 0 ? 'modal-news-block--divider' : ''}">
            <h3 class="modal-news-title">${item.title}</h3>
            <div class="modal-news-meta">
                <a class="modal-news-source" href="${item.link}" target="_blank" rel="noopener" style="background: ${vendor.softBg}; color: ${vendor.color}; border: 1px solid ${vendor.color}30;">
                    ${item.source}
                </a>
                ${item.tags ? item.tags.map(t => `<span class="tag">${t}</span>`).join('') : ''}
            </div>
            <p class="modal-news-summary">${item.summary}</p>
        </div>
    `).join('');
}

function formatNewsDate(dateStr) {
    const parts = dateStr.split('-');
    return `${parseInt(parts[1])}月${parseInt(parts[2])}日`;
}

function formatHeaderDate() {
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const d = new Date();
    return `${d.getMonth() + 1}月${d.getDate()}日 ${weekdays[d.getDay()]}`;
}

function downloadReport() {
    const d = new Date();
    const dateStr = d.toLocaleDateString('zh-CN').replace(/\//g, '-');
    const sections = newsData.sections;
    let md = `# 每日AI早报 — ${d.toLocaleDateString('zh-CN')}\n\n`;
    md += `> 生成时间: ${d.toLocaleString('zh-CN')}\n\n---\n\n`;
    md += '## 🌍 海外主要厂商\n\n';
    sections.overseas.vendors.forEach(v => {
        md += `### ${v.name}\n\n`;
        v.news.forEach(n => {
            md += `- **${n.title}**  \n`;
            md += `  ${n.summary}  \n`;
            md += `  📎 [查看原文](${n.link}) | 🕐 ${n.time}\n\n`;
        });
    });
    md += '## 🇨🇳 国内主要厂商\n\n';
    sections.domestic.vendors.forEach(v => {
        md += `### ${v.name}\n\n`;
        v.news.forEach(n => {
            md += `- **${n.title}**  \n`;
            md += `  ${n.summary}  \n`;
            md += `  📎 [查看原文](${n.link}) | 🕐 ${n.time}\n\n`;
        });
    });
    md += '## 📦 其他关注\n\n';
    sections.other.categories.forEach(c => {
        md += `### ${c.name}\n\n`;
        c.news.forEach(n => {
            md += `- **${n.title}**  \n`;
            md += `  ${n.summary}  \n`;
            md += `  📎 [查看原文](${n.link}) | 🕐 ${n.time}\n\n`;
        });
    });
    md += '## 🏆 榜单情况\n\n';
    sections.ranking.platforms.forEach(p => {
        md += `### ${p.name} (${p.date})\n\n`;
        md += '| 排名 | 名称 | 分数 |\n|:---:|------|------|\n';
        const items = p.rankings || [];
        items.forEach((r, i) => {
            const name = r.model || r.name || '';
            const score = r.score || r.upvotes || '';
            md += `| ${i + 1} | ${name} | ${score} |\n`;
        });
        md += '\n';
    });
    md += `---\n\n*由每日AI早报自动生成*\n`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AI早报_${dateStr}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function showLoading() {
    state.isLoading = true;
    document.getElementById('loading-overlay').classList.add('active');
}

function hideLoading() {
    state.isLoading = false;
    document.getElementById('loading-overlay').classList.remove('active');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

console.log('%c每日AI早报', 'color: #4a9eff; font-size: 20px; font-weight: bold;');
console.log('%c每天为你精选AI领域最新动态', 'color: #a0a0b0; font-size: 14px;');
