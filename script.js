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
  "date": "2026-12-04",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "GPT-6.2 市场反响平平，OpenAI Q4 营收不及内部目标",
              "summary": "12月4日消息，据报道，OpenAI 第四季度营收增长未能跟上内部目标，年化营收较内部预期低近 20%，GPT-6.2 发布后市场反响平淡拖累销售。上市前财务压力加大。",
              "link": "https://www.cls.cn/detail/2552716",
              "tags": [
                "营收",
                "GPT-6.2"
              ],
              "source": "财联社",
              "time": "12月4日消息"
            },
            {
              "title": "OpenAI 基金会投入 1 亿美元帮助非营利机构部署 AI",
              "summary": "12月3日，OpenAI 基金会发起 Frontier for All 计划，承诺投入 1 亿美元支持非营利机构将 AI 用于自身服务，包括资助机构聘用为期两年的 AI 工程师、建立自有技术团队，首批邀请美国、南美洲、非洲和亚洲的 30 家机构参与。",
              "link": "https://www.163.com/dy/article/LD8B61A20519QIKK.html",
              "tags": [
                "公益",
                "AI普惠"
              ],
              "source": "网易",
              "time": "12月3日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 将于 12 月 21 日纳入纳斯达克 100 指数",
              "summary": "12月4日消息，纳斯达克宣布，AI 公司 Anthropic 将于 12 月 21 日开盘前起纳入纳斯达克 100 指数，跟踪该指数的数十亿美元被动资金将随之买入。Anthropic 近期刚完成 IPO 上市，此次纳入将进一步提升其市场关注度。",
              "link": "https://www.ithome.com/1/036/735.htm",
              "tags": [
                "纳斯达克",
                "IPO"
              ],
              "source": "IT之家",
              "time": "12月4日消息"
            },
            {
              "title": "Anthropic 上市为加州带来 10 亿美元税收收入",
              "summary": "12月4日消息，据彭博社报道，Anthropic 创纪录的 IPO 为加州带来约 10 亿美元个人所得税收入，相当于该州下一财年预算赤字的一半。分析认为，这笔收入或影响加州后续的 AI 监管力度。",
              "link": "https://cj.sina.com.cn/articles/view/4053300158/f19873be07201gkkn",
              "tags": [
                "税收",
                "IPO"
              ],
              "source": "新浪财经",
              "time": "12月4日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌发布 MedGemma 2 医疗模型，轻量版可手机离线运行",
              "summary": "12月3日，谷歌发布面向医疗应用开发者的开放权重模型 MedGemma 2，新增原生工具调用能力，可查询电子病历、检索医学文献并标注引用段落。E4B 版可在手机、平板和笔记本离线运行，26B 混合专家版支持医学影像与推理。",
              "link": "https://www.ithome.com/1/036/705.htm",
              "tags": [
                "医疗AI",
                "开放权重"
              ],
              "source": "IT之家",
              "time": "12月3日消息"
            },
            {
              "title": "谷歌推出 AI 游戏创作工具 Pillowfort，圈出画面即可让 AI 改",
              "summary": "12月3日，谷歌实验室发布网页工具 Pillowfort，由 Gemini 4 模型系列提供支持，用户输入创意、上传草图即可生成可玩的 2D 和 3D 游戏，试玩时可在画面上圈选、画线或批注让 AI 修改对应内容，成品可生成链接分享或打包下载项目。",
              "link": "https://www.ithome.com/1/036/690.htm",
              "tags": [
                "游戏开发",
                "Gemini"
              ],
              "source": "IT之家",
              "time": "12月3日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "消息称特斯拉与 SpaceX 加速合并谈判，力争圣诞节前宣布",
              "summary": "当地时间12月3日，据 CNBC 报道，特斯拉和 SpaceX 正加紧敲定合并交易条款，力争圣诞节前完成两家万亿美元级公司的合并。特斯拉董事长丹霍姆在股东大会确认特别委员会正推进讨论，但双方尚未达成协议，交易仍面临估值分歧及全球监管审查等挑战。",
              "link": "https://c.m.163.com/news/a/LD9NJ8360511B8LM.html",
              "tags": [
                "合并谈判",
                "SpaceX"
              ],
              "source": "网易",
              "time": "当地时间12月3日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达支持的 31 亿美元 AI 芯片贷款陷入停滞",
              "summary": "12月3日消息，一笔由英伟达支持的 31 亿美元芯片贷款在向贷款机构推介时遇阻，原计划 10 月底前完成的银团分销至今未达成。贷款资金将用于印尼 AI 基础设施公司 Zankore 购买英伟达 GPU，算力供美国金融科技公司使用，英伟达同意通过六年合同支持该交易。",
              "link": "https://36kr.com/newsflashes/4096237163528967",
              "tags": [
                "AI芯片",
                "银团贷款"
              ],
              "source": "36氪",
              "time": "12月3日消息"
            },
            {
              "title": "英伟达向部分员工发放一次性股票奖励，归属期仅两年",
              "summary": "12月4日消息，知情人士透露，在股价大幅下跌后，英伟达向部分员工发放特别限制性股票单位，归属期仅两年，明显短于通常期限，并将原定 2027 年 3 月发放的奖励提前至今年 12 月。此举表明公司正采取行动防止核心员工流失。",
              "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-04/doc-inkaxnvs9691257.shtml",
              "tags": [
                "员工激励",
                "股价"
              ],
              "source": "新浪财经",
              "time": "12月4日消息"
            },
            {
              "title": "黄仁勋听证会手写笔记曝光：严重错误、吸取痛苦教训",
              "summary": "12月4日消息，英伟达 CEO 黄仁勋在美国闭门听证会上的手写笔记被记者拍下，笔记上写着「严重的错误」「惨痛的教训」「更加谨慎」等字样。黄仁勋在听证会尾声表示，这些惨痛的教训将铭记一生。此前他刚经受近 12 小时听证并在安保人员护送下沉默离场。",
              "link": "https://www.ithome.com/1/036/710.htm",
              "tags": [
                "黄仁勋",
                "听证会"
              ],
              "source": "IT之家",
              "time": "12月4日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "曝 Meta 考虑推出手机，智能手表项目也要复活了",
              "summary": "12月3日消息，据彭博社记者 Mark Gurman 报道，Meta 正重新调整硬件战略，考虑开发一款类似智能手机的设备，此前搁置的智能手表项目也重回产品规划。CTO 博斯沃思表示正围绕 Muse AI 打造「设备矩阵」，本周刚推出 299 美元的 Muse Charm 手持设备，计划 2027 年进一步推进硬件布局。",
              "link": "https://tech.ifeng.com/c/8yZ5hp9nkvF",
              "tags": [
                "硬件战略",
                "Muse"
              ],
              "source": "凤凰网",
              "time": "12月3日消息"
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
              "title": "阿里开源 Qwen4-35B-A3B：每次推理仅激活 3B 参数",
              "summary": "12月3日，阿里开源 Qwen4 系列首个模型 Qwen4-35B-A3B，总参数 35B、每次推理仅激活 3B，部分能力可媲美千亿参数的 Qwen3.8-Flash。该模型可在单张显卡上支持百万 Token 上下文，进一步降低大模型部署门槛。",
              "link": "https://www.ithome.com/1/036/777.htm",
              "tags": [
                "开源模型",
                "稀疏激活"
              ],
              "source": "IT之家",
              "time": "12月3日消息"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节 Seed 首次公开大模型路线：朱文佳回应「为何不蒸馏」",
              "summary": "12月3日，字节跳动 Seed 管理层朱文佳在 2026 字节跳动奖学金活动上首次系统分享大模型研发路线，回应「不蒸馏」决定：蒸馏难以持续且会让团队无法获得连贯完整的方法论和经验。字节将集中资源押注 Scaling，并已在国产 AI 芯片上完整跑通预训练。",
              "link": "https://www.ithome.com/1/036/917.htm",
              "tags": [
                "大模型路线",
                "Scaling"
              ],
              "source": "IT之家",
              "time": "12月3日消息"
            },
            {
              "title": "火山引擎：有群众因购买非官方 Seedance API 被诈骗 700 余万",
              "summary": "12月3日，火山引擎发文警示，有群众因购买非官方 Seedance API 被诈骗 700 余万元，平台已对五家违约转售公司采取措施。官方提醒用户通过正规渠道购买 API 服务，谨防上当受骗。",
              "link": "https://app.myzaker.com/news/article.php?pk=6b124e08b15ec021307ec3b0",
              "tags": [
                "API安全",
                "诈骗警示"
              ],
              "source": "ZAKER",
              "time": "12月3日消息"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 为开源 AI 设立三级门槛，前沿能力模型或限制开源",
              "summary": "12月3日，DeepSeek 官网透明度中心发布《AI 系统性风险管理政策摘要》，将模型按风险能力分为 L1、L2、L3 三级并制定发布策略：L3 级模型若达到或超过全球前沿水平，须证明剩余风险处于可接受范围才允许公开权重，L2 及以上级别开源权重发布还须经伦理委员会批准。",
              "link": "https://t.cj.sina.com.cn/articles/view/5213469505/136bf3b41020016twk",
              "tags": [
                "开源政策",
                "AI安全"
              ],
              "source": "新浪财经",
              "time": "12月3日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": []
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米 AI 眼镜 Pro 外观曝光：新增眼动识别，有望 12 月 10 日发布",
              "summary": "12月3日，小米 AI 眼镜 Pro 外观曝光，新增眼动识别功能，有望于 12 月 10 日发布。该日期与三星、谷歌 AI 眼镜开售日撞期，AI 眼镜赛道竞争进一步升温。",
              "link": "https://app.myzaker.com/news/article.php?pk=6b1176428e9f097a8a1f605e",
              "tags": [
                "AI眼镜",
                "眼动识别"
              ],
              "source": "ZAKER",
              "time": "12月3日消息"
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
              "title": "大模型公司抢滩具身智能：MiniMax、月之暗面被曝招聘相关人才",
              "summary": "12月3日消息，MiniMax 近期新开具身智能方向的大模型算法工程师岗位，由公司高层直接对接的 HR 负责、只释放给特定猎头；月之暗面内部也有一个小团队在招具身智能人才，目前仅通过内部关系网推荐。大模型公司正加速布局具身智能赛道。",
              "link": "https://www.nbd.com.cn/articles/2026-12-03/4667281.html",
              "tags": [
                "具身智能",
                "人才争夺"
              ],
              "source": "每日经济新闻",
              "time": "12月3日消息"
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
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax 发布旗舰模型 M4：2.74 万亿参数，用 SSD 分担显存压力",
                  "summary": "12月3日，MiniMax 正式发布新一代原生多模态大模型 M4 并首发上线 MiniMax Code，总参数 2.74 万亿、单 Token 激活 660 亿，支持百万 Token 上下文。M4 在全部注意力层使用新的稀疏注意力机制，把生成阶段大部分缓存放在 SSD 上，已适配华为 950DT 及平头哥真武 M890 等国产芯片超节点。",
                  "link": "https://www.ithome.com/1/036/619.htm",
                  "tags": [
                    "多模态",
                    "国产芯片"
                  ],
                  "source": "IT之家",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "面壁智能",
              "news": [
                {
                  "title": "首个双奥数金牌端侧模型：面壁智能 MiniCPM5 获 CMO 官方金牌认定",
                  "summary": "12月3日消息，面壁智能 MiniCPM5-15B-A2.5B 在 2026 年全国中学生数学奥林匹克竞赛（CMO）决赛 AI 测试中取得 123 分（满分 126 分），获官方金牌认定，成为首个拿下 IMO、CMO 双奥数金牌的端侧模型。该模型仅 15B 总参数、单次激活 2.5B，可在手机、PC 本地运行。",
                  "link": "https://www.yicai.com/news/103466819.html",
                  "tags": [
                    "端侧模型",
                    "数学推理"
                  ],
                  "source": "第一财经",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊上调 Trainium4 性能目标：算力拟达上一代 10 倍",
                  "summary": "12月2日，亚马逊在 AWS re:Invent 大会上更新 Trainium4 路线图，预计这款 AI 芯片于 2027 年下半年推出，目标为 10 倍算力、5 倍内存带宽和 2 倍内存容量，较去年首次公布时至少 6 倍算力的目标大幅上调。Trainium4 将采用 CPTC 量化技术，把键值缓存压缩至约 29%。",
                  "link": "https://m.jrj.com.cn/madapter/finance/2026/12/02060059350282.shtml",
                  "tags": [
                    "AI芯片",
                    "AWS"
                  ],
                  "source": "金融界",
                  "time": "12月2日消息"
                }
              ]
            },
            {
              "title": "HTC",
              "news": [
                {
                  "title": "HTC 随身 AI 设备 VIVEE 开卖，支持触摸互动和双向翻译",
                  "summary": "12月3日，HTC 随身 AI 互动装置 VIVEE 在中国台湾开卖，重 114 克可挂在包上，内置麦克风、扬声器和 OLED 屏幕，用户触摸或转动设备时它会用屏幕表情和振动回应。设备初次启用会随机分配一种性格并随互动逐步改变，支持七种语言回应和双向即时翻译，单机早鸟价 2990 新台币。",
                  "link": "https://m.163.com/dy/article/LADA75LH0556HT7C.html",
                  "tags": [
                    "AI硬件",
                    "陪伴设备"
                  ],
                  "source": "网易",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "灵光 App 连接能力增至 63 项，新增 Steam、Notion、携程等 9 项服务",
                  "summary": "12月3日，蚂蚁集团旗下个人 AI 助理灵光 App 连接器生态再次扩容，新增 Steam、Notion、同花顺、高德、携程、知乎等 9 个连接能力，可调用的外部服务连接总数从 54 项增至 63 项，能力边界从办公、生活、出行延伸至游戏娱乐、知识管理和金融信息等场景。",
                  "link": "https://d.youth.cn/newtech/202612/t20261203_16996921.htm",
                  "tags": [
                    "AI助理",
                    "生态互联"
                  ],
                  "source": "中国青年网",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "全球最佳转录 AI 模型：微软推出 MAI Transcribe 2.5",
                  "summary": "12月3日，微软发布语音识别模型 MAI Transcribe 2.5，支持 65 种语言，一小时音频可在 6 秒内转完，词错率 2.5%、延迟 0.13 秒，定价为每小时音频 0.10 美元。该模型在流式转录基准上刷新纪录，语音 AI 赛道竞争进一步加剧。",
                  "link": "https://www.aiera.com.cn/asi-item.html?id=1116bce3",
                  "tags": [
                    "语音识别",
                    "流式转录"
                  ],
                  "source": "新智元",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "Mistral",
              "news": [
                {
                  "title": "Mistral 发布首个物理基础模型 Crashtral，可毫米级预测碰撞形变",
                  "summary": "12月3日，法国 AI 公司 Mistral 发布其首个物理基础模型 Crashtral，面向整车碰撞场景，可以毫米级精度预测结构形变，把汽车焊点也塞进 Token 计算，几秒即可算出正面碰撞形变。Mistral 计划 2027 年 1 月开源该模型。",
                  "link": "https://aiera.com.cn/asi-item.html?id=1b3ba861",
                  "tags": [
                    "物理模型",
                    "仿真"
                  ],
                  "source": "新智元",
                  "time": "12月3日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏发布世界模型技术报告，已应用于第二代 VLA 模型研发",
                  "summary": "12月3日，小鹏发布世界模型技术报告，用世界模型搭建了一座有时空记忆的虚拟城市，已应用于第二代 VLA 模型的研发与验证。该技术通过虚拟环境模拟真实道路场景，加速自动驾驶模型的训练与迭代。",
                  "link": "https://www.xiaopeng.com/news/company_news/5548.html",
                  "tags": [
                    "世界模型",
                    "自动驾驶"
                  ],
                  "source": "小鹏官网",
                  "time": "12月3日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "何小鹏：人形机器人 IRON 定价将超 30 万元，利润有望超汽车业务",
                  "summary": "12月1日，小鹏集团董事长何小鹏接受彭博社采访表示，人形机器人 IRON 的售价将超过 30 万元，利润率可能在 50% 左右，初期用于门店导购和博物馆导览，按现有生产计划约 98% 的机器人将供外部商业伙伴使用。他预计未来 3 至 5 年机器人业务利润有望超过汽车业务，2027 年 1 月开始量产。",
                  "link": "https://caifuhao.eastmoney.com/news/20261201113127814023070",
                  "tags": [
                    "人形机器人",
                    "商业化"
                  ],
                  "source": "东方财富",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "马斯克：特斯拉 Optimus 人形机器人预计 2027 年 Q4 规模化生产",
                  "summary": "12月3日，马斯克表示，特斯拉 Optimus 人形机器人预计 2027 年第四季度实现规模化生产。这是特斯拉对 Optimus 规模化生产给出的最新时间表，人形机器人赛道竞争进一步加剧。",
                  "link": "https://www.ithome.com/1/036/794.htm",
                  "tags": [
                    "人形机器人",
                    "量产"
                  ],
                  "source": "IT之家",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "Counterpoint",
              "news": [
                {
                  "title": "Counterpoint：今年 Q3 全球人形机器人出货突破 1.6 万台",
                  "summary": "12月3日，Counterpoint Research 数据显示，2026 年第三季度全球人形机器人出货量突破 1.6 万台，服务场景成为核心增长驱动力。随着技术进步和成本下降，人形机器人正从工业场景向商业服务、家庭等场景加速渗透。",
                  "link": "https://www.sohu.com/a/1110096814_114760",
                  "tags": [
                    "出货量",
                    "行业数据"
                  ],
                  "source": "搜狐",
                  "time": "12月3日消息"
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
              "title": "Databricks 新一轮融资",
              "news": [
                {
                  "title": "Databricks 据悉洽谈新一轮融资，估值将达 2320 亿美元",
                  "summary": "当地时间12月2日，知情人士透露，Databricks 正在洽谈新一轮融资，估值将达到 2320 亿美元（不含此次筹集的资金），TPG 正就领投该轮融资进行商讨，计划筹集 20 亿至 30 亿美元。若交易达成，Databricks 将进一步巩固其作为全球最具价值初创企业之一的地位。",
                  "link": "http://finance.sina.com.cn/roll/2026-12-03/doc-inkavcqk6466915.shtml",
                  "tags": [
                    "融资",
                    "数据平台"
                  ],
                  "source": "新浪财经",
                  "time": "当地时间12月2日消息"
                }
              ]
            },
            {
              "title": "乐享科技 Pre-A+ 轮",
              "news": [
                {
                  "title": "乐享科技完成数亿元 Pre-A+ 轮融资，人形机器人已交付逾 2000 台",
                  "summary": "12月3日，人形机器人公司乐享科技披露，已于 9 月完成数亿元 Pre-A+ 轮融资，成立以来完成五轮融资、累计金额超 10 亿元。其面向家用场景设计的小型人形机器人 M1「小迷你」自 10 月起具备批量生产和交付能力，截至 11 月底已交付超过 2000 台，已进入康养、幼儿园和智能家居等场景。",
                  "link": "https://news.mysteel.com/a/26120409/84596527019DF6F5.html",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "我的钢铁网",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "中科天塔 A++ 轮",
              "news": [
                {
                  "title": "中科天塔完成 3 亿元 A++ 轮融资，推进「华山」大模型研发",
                  "summary": "12月3日，中科天塔宣布完成 3 亿元 A++ 轮融资，由建信投资领投，中银资产、西安财金、长安汇通、中信建投资本跟投。本轮募集资金将主要用于新一代星载激光通信终端产线建设及「华山」大模型的研发升级，推动企业从软件服务商向「软硬一体型」企业转型。",
                  "link": "http://finance.sina.com.cn/jjxw/2026-12-03/doc-inkavqei2275918.shtml",
                  "tags": [
                    "商业航天",
                    "大模型"
                  ],
                  "source": "新浪财经",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "三生万智 种子轮",
              "news": [
                {
                  "title": "三生万智完成 1.4 亿元种子轮融资，布局生物混合智能",
                  "summary": "12月3日，生物混合智能科技企业三生万智宣布完成 1.4 亿元种子轮融资，由中科创星领投，智微资本、永珺星芒、创合汇资本联合投资。融资金额将主要用于核心技术研发、首条产品管线推进及团队建设。",
                  "link": "https://36kr.com/newsflashes/4095863341138437",
                  "tags": [
                    "生物混合智能",
                    "种子轮"
                  ],
                  "source": "36氪",
                  "time": "12月3日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "八家科技巨头",
              "news": [
                {
                  "title": "苹果、OpenAI 等八家科技巨头呼吁升级互联网加密技术",
                  "summary": "12月3日，苹果、微软、谷歌、亚马逊、Anthropic、Cloudflare、OpenAI 和甲骨文联合发声，支持各类机构尽快迁移至美国国家标准与技术研究院的后量子密码标准。此前美国国家安全局要求 OpenAI 和 Anthropic 暂停公开 AI 密码学研究，两家实验室曾向政府披露 AI 发现的针对结构化格密码的理论攻击方法。",
                  "link": "https://stock.10jqka.com.cn/20261203/c682497809.shtml",
                  "tags": [
                    "后量子密码",
                    "AI安全"
                  ],
                  "source": "同花顺",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "AI 开发者涉黄获刑案",
              "news": [
                {
                  "title": "国内首起 AI 开发者涉黄获刑案二审宣判：罪名微调、刑期不变",
                  "summary": "12月3日上午，国内首起 AI 服务提供者涉黄获刑案在上海市第一中级人民法院二审当庭宣判，法院终审判决两名被告人犯制作、传播淫秽物品牟利罪，分别获刑四年、一年半。案涉 AI 伴侣聊天应用 Alien Chat 中高频次、大比例的聊天记录被法院认定为淫秽物品。",
                  "link": "https://news.fznews.com.cn/gngj/20261203/7047474egF.shtml",
                  "tags": [
                    "AI监管",
                    "司法案例"
                  ],
                  "source": "福州新闻网",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "白宫超级智能工作组",
              "news": [
                {
                  "title": "白宫超级智能工作组与六家企业会面，要求年底前落实 AI 模型安全监督",
                  "summary": "12月3日消息，白宫超级智能工作组与六家 AI 企业会面，要求年底前落实 AI 模型安全监督机制，进一步压实前沿 AI 开发者的安全义务。",
                  "link": "https://www.ithome.com/1/036/811.htm",
                  "tags": [
                    "AI监管",
                    "白宫"
                  ],
                  "source": "IT之家",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "李想（理想汽车 CEO）",
              "news": [
                {
                  "title": "李想：汽车行业将走向理性化整合，具身智能规模化还需五年",
                  "summary": "12月3日，理想汽车 CEO 李想表示，汽车行业将走向理性化整合，具身智能形成规模化经济价值至少还需五年，对具身智能的商业化进程给出谨慎预期。",
                  "link": "https://tech.ifeng.com/c/8ya2JSGV970",
                  "tags": [
                    "具身智能",
                    "行业观点"
                  ],
                  "source": "凤凰网",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "2026 字节跳动奖学金",
              "news": [
                {
                  "title": "2026 字节跳动奖学金名单公布：平均年龄 25 岁，每人 20 万元",
                  "summary": "12月3日，2026 字节跳动奖学金名单公布，24 人获奖，平均年龄 25 岁，每人奖金 20 万元、导师另获 10 万元，首次出现一位本科生。获奖者来自清华、北大、麻省理工等 11 所高校，研究覆盖基础大模型、视觉智能、机器学习系统、具身智能、AI for Science、芯片等前沿方向。",
                  "link": "http://field.10jqka.com.cn/20261203/c682498827.shtml",
                  "tags": [
                    "AI人才",
                    "奖学金"
                  ],
                  "source": "同花顺",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "马克龙（法国总统）",
              "news": [
                {
                  "title": "马克龙：欧洲必须参与 AI 竞争，不能只做中美技术的消费者",
                  "summary": "12月3日，法国总统马克龙在 Adopt AI 峰会上表示，欧洲必须参与 AI 竞争，不能只做中美技术的消费者，呼吁欧洲在 AI 领域采取更积极的姿态。",
                  "link": "https://original.ifeng.com/c/8yYlw1vOzQw",
                  "tags": [
                    "AI竞争",
                    "欧洲"
                  ],
                  "source": "凤凰网",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "陶哲轩",
              "news": [
                {
                  "title": "陶哲轩呼吁美国改革科研资助体系，应对 AI 生成「数学垃圾」泛滥",
                  "summary": "12月3日，数学家陶哲轩呼吁美国改革科研资助体系，应对 AI 生成「数学垃圾」泛滥。随着 AI 批量产出数学证明，科研评审与资助机制面临新的甄别挑战。",
                  "link": "https://news.17173.com/content/12042026/073059491.shtml",
                  "tags": [
                    "AI数学",
                    "科研体系"
                  ],
                  "source": "17173",
                  "time": "12月3日消息"
                }
              ]
            },
            {
              "title": "OpenAI 数据中心碳排放",
              "news": [
                {
                  "title": "两机构向联合国投诉 OpenAI：数据中心气候污染相当于两国年排放",
                  "summary": "12月3日，两机构向联合国人权理事会投诉 OpenAI，指其 AI 数据中心的气候污染相当于爱尔兰、挪威两国年排放之和，AI 巨头在能源消耗与碳排放上的责任边界成为焦点。",
                  "link": "https://newstock.cfi.cn/p20261203000305.html",
                  "tags": [
                    "碳排放",
                    "数据中心"
                  ],
                  "source": "中财网",
                  "time": "12月3日消息"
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
          "date": "2026-12-02",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "110T tokens",
              "change": "↑49%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "18.7T tokens",
              "change": "↓42%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.2T tokens",
              "change": "↓8%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "11.1T tokens",
              "change": "↓16%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "7.31T tokens",
              "change": "↑13%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.19T tokens",
              "change": "↓8%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.9T tokens",
              "change": "↑4%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.49T tokens",
              "change": "↑3%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.49T tokens",
              "change": "↑17%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "4.4T tokens",
              "change": "↑261%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.33T tokens",
              "change": "↑4%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.45T tokens",
              "change": "↑7%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.29T tokens",
              "change": "↑15%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.11T tokens",
              "change": "↑3%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "2.91T tokens",
              "change": "↓13%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.78T tokens",
              "change": "↑10%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.7T tokens",
              "change": "↓1%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.55T tokens",
              "change": "↑2%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.5T tokens",
              "change": "↓14%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "1.98T tokens",
              "change": "↓11%"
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
