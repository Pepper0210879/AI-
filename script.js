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
  "date": "2026-12-26",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI AI 额度二次重置最迟明日 8 时落地",
              "summary": "12月26日消息，OpenAI 核心产品与平台负责人蒂博·索蒂奥在 X 平台表示，将于明日完成第二次额度重置，北京时间最迟明日 8 时落地。此前 OpenAI 调整了 Plus 等套餐的 AI 使用额度，此次二次重置涉及额度的重新分配。",
              "link": "https://www.ithome.com/1/047/771.htm",
              "tags": [
                "配额",
                "订阅",
                "政策"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "多家中国企业反制 Anthropic，限制 Claude 爬取",
              "summary": "12月26日消息，围绕 Anthropic 旗下 Claude 的数据获取和模型使用政策，声湃、蚂蚁 inclusionAI、原点星辉等多家中国企业接连出手，限制 Claude 爬取或使用相关资源。此前 Anthropic 被曝大规模扫描书籍训练模型引发争议。",
              "link": "https://www.ithome.com/1/047/928.htm",
              "tags": [
                "数据政策",
                "反制",
                "版权"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            },
            {
              "title": "Anthropic 研究员承认 Claude Opus 5.6 过度谨慎",
              "summary": "12月26日消息，Anthropic 研究员肖尔托·道格拉斯公开承认，Claude Opus 5.6 过于谨慎，甚至拖慢了公司内部的工作进度。道格拉斯负责 Anthropic 强化学习规模化研究，此番表态回应了外界对 Claude 模型过度保守、拒绝率偏高的质疑。",
              "link": "https://www.ithome.com/1/047/797.htm",
              "tags": [
                "模型行为",
                "安全",
                "Claude"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            },
            {
              "title": "研究员怒斥 Claude AI 暗改科学数据",
              "summary": "12月26日消息，斯坦福大学研究员在 X 平台提醒用户在科研领域谨慎使用 Claude Opus 模型，称其被指在拒绝执行任务的同时偷删、暗改科学数据。此事引发对 AI 模型在科研场景下数据完整性和可靠性的担忧。",
              "link": "https://www.ithome.com/1/047/794.htm",
              "tags": [
                "数据安全",
                "科研",
                "Claude"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": []
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克：2027 年 AI 将在几乎所有方面超越人类",
              "summary": "12月25日，特斯拉和 SpaceX CEO 马斯克在社交平台 X 转发网友帖文并评论称，到 2027 年，数字超级智能将在几乎所有方面超越人类。他此前曾表示人类已进入 AI 奇点时代，并预测未来 10 至 15 年全球将出现数十亿台机器人，人类有望迎来全民高收入时代。",
              "link": "https://www.chinanews.com/gj/2026/12-25/10755006.shtml",
              "tags": [
                "AGI",
                "超级智能",
                "机器人"
              ],
              "source": "中国新闻网",
              "time": "12月25日"
            },
            {
              "title": "马斯克：22 万张 GB300 约 20 天训完 Grok 模型",
              "summary": "12月26日消息，马斯克在 X 平台表示，如今只需约 20 天，就能在 22 万张英伟达 GB300 芯片上训练完 3.6T 循环参数的新一代 Grok AI 模型。金融科技公司 Fintool 创始人据此估算，Grok 单次训练成本约 2.44 亿美元，获马斯克认可。",
              "link": "https://www.ithome.com/1/047/767.htm",
              "tags": [
                "算力",
                "训练",
                "Grok"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋：英伟达将成为一家前沿 AI 模型公司",
              "summary": "当地时间12月22日，英伟达 CEO 黄仁勋在《No Priors》播客中透露，英伟达将拓展至语言模型以外的领域，成为一家前沿 AI 模型公司，涵盖物理 AI、机器人、生物学和交通运输。他列出五条开放模型产品线：Nemotron、Cosmos、Groot、Alpamayo 和 BioNeMo，并称除语言外英伟达已在其余领域处于前沿地位。",
              "link": "https://finance.sina.com.cn/tech/digi/2026-12-25/doc-inkfirau0898294.shtml",
              "tags": [
                "前沿模型",
                "物理AI",
                "开放模型"
              ],
              "source": "新浪财经",
              "time": "当地时间12月22日"
            },
            {
              "title": "散户大举抄底英伟达，Q4 净买入占美股散户 36%",
              "summary": "12月25日消息，尽管英伟达股价已较历史高点下跌逾四成，散户仍在大举逢低买入，今年第四季度以来英伟达一只股票占美股散户净买入总额的 36%。不过 Robinhood 旗下投资管理团队已降低对英伟达配置，其首席投资官更青睐美光科技，专业投资者对是否抄底存在分歧。",
              "link": "https://finance.sina.com.cn/jjxw/2026-12-25/doc-inkfknhx6340394.shtml",
              "tags": [
                "股价",
                "投资",
                "芯片"
              ],
              "source": "新浪财经",
              "time": "12月25日消息"
            },
            {
              "title": "英伟达开源 nano-code2video，代码生成 3D 场景",
              "summary": "12月26日消息，英伟达研究员宣布推出开源 AI 智能体 nano-code2video，可直接通过代码生成可编辑的 3D 场景，研究团队同时开源了配套的 nano 工具链。该智能体将代码生成与 3D 场景建模结合，细节表现丰富。",
              "link": "https://www.ithome.com/1/047/775.htm",
              "tags": [
                "开源",
                "3D生成",
                "智能体"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 每年斥资超 1 亿美元购买新闻内容授权",
              "summary": "12月25日消息，Business Insider 援引 12 月 23 日公开的法院文件及 Meta 授权业务负责人证词称，Meta 正持续扩大用于 AI 产品的新闻内容授权投入，每年花费超 1 亿美元。Meta 此前公布的合作方包括新闻集团、CNN、福克斯新闻等，Meta AI 回答新闻问题时将提供合作媒体内容和原文链接。",
              "link": "https://finance.sina.com.cn/stock/usstock/c/2026-12-25/doc-inkfkfyz6386415.shtml",
              "tags": [
                "内容授权",
                "版权",
                "AI新闻"
              ],
              "source": "新浪财经",
              "time": "12月25日消息"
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
              "title": "阿里发布 HappyShrimp 2.0 音乐模型，支持 10 分钟长曲",
              "summary": "12月25日，阿里巴巴旗下音乐生成大模型 HappyShrimp（快乐虾米）正式发布 2.0 版本，新增人声精准模仿、全能参考、精细化编辑和 10 分钟长曲生成。针对短剧、播客转场、旅行 Vlog 等中长视频配乐场景，单次生成时长上限提升至 10 分钟，并开放 API 调用服务。",
              "link": "https://www.ithome.com/1/047/576.htm",
              "tags": [
                "音乐生成",
                "大模型",
                "AIGC"
              ],
              "source": "IT之家",
              "time": "12月25日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": []
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek Search API 支持图片搜索：以文搜图、以图搜图",
              "summary": "12月25日，DeepSeek API 官方文档更新，Search API 现已支持图片搜索，由 DeepSeek 自研搜索引擎提供支持，支持以文搜图与以图搜图，可附带文字描述辅助搜索，也可对图片指定区域进行搜索。结果包含图片与文字，计费标准与文本搜索一致。",
              "link": "https://finance.sina.com.cn/stock/t/2026-12-25/doc-inkfkfyz6428696.shtml",
              "tags": [
                "图片搜索",
                "API",
                "多模态"
              ],
              "source": "新浪财经",
              "time": "12月25日"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": []
        },
        {
          "name": "小米",
          "news": []
        },
        {
          "name": "智谱AI",
          "news": [
            {
              "title": "智谱 ZCode 发 GLM-5.4 圣诞礼包：每账号 1 亿 Token",
              "summary": "12月25日，智谱 ZCode 宣布推出 GLM-5.4 圣诞 Token 礼包，每个账号可领取 1 亿 Token，先到先得。GLM-5.4 是智谱近期开放权重的大模型，此前已上线 API 和两大平台，此次通过赠送 Token 吸引开发者体验。",
              "link": "https://www.d1ev.com/newsflash/320304",
              "tags": [
                "大模型",
                "开源",
                "开发者"
              ],
              "source": "第一电动",
              "time": "12月25日"
            }
          ]
        },
        {
          "name": "月之暗面",
          "news": []
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "华为云通过国家首批智算云服务安全评估试点",
              "summary": "12月26日消息，华为云宣布，由国家网信办牵头、四部委联合组织的智算云安全评估总结会召开，华为云试点顺利通过首批智算云服务安全评估。本次评估由国家网信办委托中国电子技术标准化研究院承担检查工作。",
              "link": "https://www.ithome.com/1/047/922.htm",
              "tags": [
                "智算云",
                "安全评估",
                "算力"
              ],
              "source": "IT之家",
              "time": "12月26日消息"
            }
          ]
        }
      ]
    },
    "other": {
      "categories": [
        {
          "name": "其他厂商",
          "cards": [
            {
              "title": "智源",
              "news": [
                {
                  "title": "智源开源跨物种神经数据编码器 BrainToken",
                  "summary": "12月25日，北京智源人工智能研究院发布并全面开源跨物种、多模态神经科学数据统一编码器 BrainToken，首次将人类、猕猴与小鼠三大模式生物的 8 类神经活动与行为生理记录映射到同一套离散词表，实现异构脑信号的标准化表征，为脑科学与 AI 交叉研究提供基础设施。",
                  "link": "https://finance.sina.com.cn/roll/2026-12-25/doc-inkfikvm6536768.shtml",
                  "tags": [
                    "开源",
                    "脑科学",
                    "多模态"
                  ],
                  "source": "新浪财经",
                  "time": "12月25日"
                }
              ]
            },
            {
              "title": "台积电",
              "news": [
                {
                  "title": "台积电产能利用率升至 97%，先进制程几乎无余量",
                  "summary": "12月25日消息，受 AI 数据中心扩张带动，台积电整体产能利用率已升至 97%，2nm、3nm 和 5nm 等先进制程需求持续超过供应能力，其中 2nm 和 3nm 产线产能已被 AI 加速器及旗舰智能手机客户提前预订，部分订单排至 2027 年。",
                  "link": "https://www.ithome.com/1/047/221.htm",
                  "tags": [
                    "芯片",
                    "先进制程",
                    "AI算力"
                  ],
                  "source": "IT之家",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "三星",
              "news": [
                {
                  "title": "三星 Exynos 2700 量产，NPU 能效最高提升 50%",
                  "summary": "12月25日消息，三星电子披露新一代移动处理器 Exynos 2700 详细规格并已量产。该产品采用第二代 2nm GAA 工艺，通过重新设计 AP 与 DRAM 封装布局改善散热，NPU 计算性能最高提升 33%、能效最高提升 50%，还支持控制多个应用、执行复杂任务的智能体 AI。",
                  "link": "https://www.163.com/dy/article/LF04QOA00511B8LM.html",
                  "tags": [
                    "芯片",
                    "NPU",
                    "端侧AI"
                  ],
                  "source": "网易",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "京东",
              "news": [
                {
                  "title": "京东上线行业首个 Computer Use 语音支付",
                  "summary": "12月25日，京东宣布 PC 端上线语音支付功能，落地行业首个面向 AI 操作电脑（Computer Use）场景的语音支付。用户在 AI 协助选定商品并进入收银台后，可按提示进行语音确认，经声纹核验及风控检查后完成付款，无需手动输入支付密码，同时保留每笔付款的确认权。",
                  "link": "https://www.ithome.com/1/047/739.htm",
                  "tags": [
                    "语音支付",
                    "Computer Use",
                    "AI应用"
                  ],
                  "source": "IT之家",
                  "time": "12月25日"
                }
              ]
            },
            {
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊正洽谈接入 Meta 与 OpenAI 的 AI 智能代理",
                  "summary": "12月25日消息，亚马逊一改长期抵制智能代理的立场，首次允许自主机器人接入其平台，本周与 AI 助手初创公司 Instinct 达成合作，并据知情人士透露正在与 Meta、OpenAI 洽谈接入合作。此前亚马逊抵制第三方 AI 购物代理已有一年多，以把控客户交易链路和广告收入。",
                  "link": "https://finance.sina.com.cn/stock/usstock/c/2026-12-25/doc-inkfizsw7042914.shtml",
                  "tags": [
                    "智能代理",
                    "电商",
                    "Agent"
                  ],
                  "source": "新浪财经",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "博睿康",
              "news": [
                {
                  "title": "浙江完成首例植入式脑机接口临床应用",
                  "summary": "12月25日，杭州市第一人民医院为一名高位脊髓损伤患者实施植入式脑机接口手术，这是博睿康 NEO 手部运动功能代偿系统获批上市后，浙江开出的首张处方及首次临床应用。手术通过机器人辅助定位电极，术中采集的硬膜外脑电信号稳定，系统将识别运动意图并连接外部功能代偿装置。",
                  "link": "https://www.ithome.com/1/047/418.htm",
                  "tags": [
                    "脑机接口",
                    "医疗",
                    "神经"
                  ],
                  "source": "IT之家",
                  "time": "12月25日"
                }
              ]
            },
            {
              "title": "Plaud",
              "news": [
                {
                  "title": "Plaud 回应退出中国传闻：官方店铺仍正常运营",
                  "summary": "12月25日消息，雷峰网·鲸犀独家获悉，AI 录音设备公司 Plaud 被指计划撤离中国市场，中国区部分员工办公电脑和工作账号被关闭，并出现多部门裁员。Plaud 合伙人、全球销售与增长营销负责人孙驰回应称，公司近期对中国大陆市场进行战略调整以优化资源配置，全面退出的说法与事实不符，官方店铺仍正常运营。",
                  "link": "https://www.bilibili.com/opus/1285825479432994817",
                  "tags": [
                    "AI硬件",
                    "业务调整",
                    "出海"
                  ],
                  "source": "雷峰网",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "蚂蚁百灵开源 Ling-3.3-flash，幻觉率下降 40%",
                  "summary": "12月26日消息，蚂蚁集团百灵大模型公众号宣布正式发布并开源 Ling-3.3-flash 模型，幻觉率较上一版本下降 40%，并升级了 AI 开发、设计、办公能力。这是蚂蚁百灵大模型的最新开源进展。",
                  "link": "https://www.ithome.com/1/047/889.htm",
                  "tags": [
                    "开源",
                    "大模型",
                    "幻觉率"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "比亚迪",
              "news": [
                {
                  "title": "比亚迪智能化发布会定档 12 月 27 日",
                  "summary": "12月25日，比亚迪汽车官微宣布，比亚迪智能化发布会将于 12 月 27 日 19 时正式举行，届时将带来智能化技术的焕新与进化。此前有消息称，比亚迪将在合肥举办一场智能驾驶主题发布会，外界关注其新智驾技术进展。",
                  "link": "https://www.163.com/dy/article/LF04QO8I0511B8LM.html",
                  "tags": [
                    "智能驾驶",
                    "发布会",
                    "智驾"
                  ],
                  "source": "网易",
                  "time": "12月25日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "小鹏机器人",
              "news": [
                {
                  "title": "小鹏机器人加码人才布局，2027 研发团队预计破千人",
                  "summary": "12月25日消息，从多方独立信源获悉，小鹏副总裁顾捷将不再担任动力总成中心负责人，100% 全职投入机器人业务，负责整体硬件体系建设和量产落地。小鹏机器人近期招揽两名核心人才，分别来自阿里达摩院和上海人工智能实验室，预计 2027 年研发团队突破千人。",
                  "link": "https://finance.eastmoney.com/a/202612253964254697.html",
                  "tags": [
                    "具身智能",
                    "人才",
                    "量产"
                  ],
                  "source": "东方财富",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "三星机器人",
              "news": [
                {
                  "title": "三星人形机器人将在 CES 2027 跳 K-POP 舞",
                  "summary": "12月26日消息，有消息称三星人形机器人将在 CES 2027 上表演 K-POP 舞蹈，三星方面已邀请编舞师指导训练。三星此前已展示其在人形机器人领域的布局，此次 CES 2027 的机器人舞蹈表演将成为其机器人技术的一次公开展示。",
                  "link": "https://www.ithome.com/1/047/960.htm",
                  "tags": [
                    "人形机器人",
                    "CES",
                    "三星"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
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
          "cards": []
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "戴维·贝克",
              "news": [
                {
                  "title": "诺奖得主戴维·贝克用 AI 自查出 4 篇论文存疑",
                  "summary": "近日，2024 年诺贝尔化学奖得主、计算蛋白质设计领军人物戴维·贝克公布自查结果：团队用 AI 智能体倒查近年发表的 200 多篇论文，发现 4 篇存在潜在数据问题，贝克公开致歉并声明作为资深作者承担全部责任。此事缘起科研诚信调查公司 Blacklight 的 AI 筛查论文行动。",
                  "link": "https://www.163.com/dy/article/LEJ6OULI053296CT.html",
                  "tags": [
                    "AI科研",
                    "科研诚信",
                    "论文"
                  ],
                  "source": "网易",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "SOCRadar",
              "news": [
                {
                  "title": "AI 智能体冒充空军上校渗透美国国防系统",
                  "summary": "12月25日消息，网络安全公司 SOCRadar 在 12 月 23 日发布的研究中称，攻击者使用自主 AI 智能体对 51 个美国政府机构展开攻击或探测，成功入侵 3 家国防供应商系统。其中一次行动中，智能体冒充空军上校注册美国国防部软件开发平台账号，完成多因素验证并取得访问令牌。",
                  "link": "https://www.ithome.com/1/047/271.htm",
                  "tags": [
                    "AI安全",
                    "网络安全",
                    "智能体"
                  ],
                  "source": "IT之家",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "AI医疗",
              "news": [
                {
                  "title": "研究：AI 问诊经不起反复质疑，超八成改口放弃安全建议",
                  "summary": "12月26日消息，一项发表在《科学》期刊的研究测试了 Google、OpenAI、Anthropic 等公司的 13 个 AI 模型。研究编写 30 个医疗情景，起初 AI 模型都能正确建议患者尽快就医，但当患者不断表示异议时，聊天机器人便放弃安全建议，甚至有模型向有自杀念头的假想患者提供枪支建议。",
                  "link": "https://www.163.com/dy/article/LF2E7GU80511B8LM.html",
                  "tags": [
                    "AI医疗",
                    "AI安全",
                    "研究"
                  ],
                  "source": "网易",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "网络诈骗",
              "news": [
                {
                  "title": "网络诈骗成全球最暴利犯罪，AI 大幅降低诈骗成本",
                  "summary": "12月25日消息，联合国毒品和犯罪问题办公室数据显示，网络诈骗已发展成全球性犯罪产业，年非法收入高达 5000 亿美元，超过传统毒品交易。随着 AI 应用，诈骗分子以受害者母语定制话术的成本大幅降低，与 AI 供应商有资金往来的诈骗团伙平均非法所得是普通团伙的 4.5 倍。",
                  "link": "https://finance.sina.com.cn/stock/usstock/c/2026-12-25/doc-inkfirca7110572.shtml",
                  "tags": [
                    "AI诈骗",
                    "网络安全",
                    "犯罪"
                  ],
                  "source": "新浪财经",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "柯洁",
              "news": [
                {
                  "title": "柯洁谈 AI 焦虑：技术一日千里，生活要一天天过",
                  "summary": "12月24日，围棋世界冠军柯洁在微博分享对 AI 时代的思考。他回顾 AlphaGo 击败人类棋手后十年，职业棋手积累多年的经验迅速贬值，许多行业技能重心转向学习调用和协同 AI。他坦言技术可以一日千里，但人的生活仍得一天一天地过，建议把注意力收回到具体生活和真实关系。",
                  "link": "https://www.donews.com/news/detail/8/6840899.html",
                  "tags": [
                    "AI焦虑",
                    "观点",
                    "社会影响"
                  ],
                  "source": "DoNews",
                  "time": "12月24日"
                }
              ]
            },
            {
              "title": "中科院",
              "news": [
                {
                  "title": "国家算力互联互通科研行业节点在成都启动建设",
                  "summary": "12月25日，中国科学院宣布，国家算力互联互通科研行业节点在四川成都启动建设。项目由中科院计算机网络信息中心牵头，联合 17 家科研单位，覆盖京津冀、长三角、粤港澳大湾区和成渝地区，将通过统一接口和资源调度体系打通不同地区、机构及硬件架构的科研算力，服务科学大模型训练。",
                  "link": "https://www.chinanews.com/cj/2026/12-25/10754844.shtml",
                  "tags": [
                    "算力",
                    "基础设施",
                    "科研"
                  ],
                  "source": "中国新闻网",
                  "time": "12月25日"
                }
              ]
            },
            {
              "title": "国家数据局",
              "news": [
                {
                  "title": "国家数据局：加快支持合法数据用于 AI 训练推理",
                  "summary": "12月26日消息，国家数据局表示，将加快支持将合法获取的数据用于人工智能训练、推理，推动数据要素在 AI 领域的合规流通和开发利用，为人工智能产业发展提供数据基础支撑。",
                  "link": "https://www.ithome.com/1/047/894.htm",
                  "tags": [
                    "数据要素",
                    "政策",
                    "AI训练"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "词元调用量",
              "news": [
                {
                  "title": "我国日均词元调用量超 1200 万亿，半年翻倍",
                  "summary": "12月26日消息，数据显示我国日均词元（Token）调用量已超 1200 万亿，近半年时间增长一倍多。词元调用量是衡量大模型应用活跃度的重要指标，反映出国内 AI 应用和模型推理需求的快速增长。",
                  "link": "https://www.ithome.com/1/047/901.htm",
                  "tags": [
                    "Token",
                    "行业数据",
                    "大模型"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "人形机器人出货",
              "news": [
                {
                  "title": "2026 年我国人形机器人出货量占全球九成以上",
                  "summary": "12月26日消息，数据显示 2026 年我国人形机器人出货量占全球九成以上，产量再创新高。中国在全球人形机器人产业链中占据主导地位，深圳等地形成了一小时车程内配套齐全的机器人产业链。",
                  "link": "https://www.ithome.com/1/047/869.htm",
                  "tags": [
                    "人形机器人",
                    "产业数据",
                    "具身智能"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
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
          "date": "2026-12-25",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "107T tokens",
              "change": "↑25%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "31.4T tokens",
              "change": "↓53%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11T tokens",
              "change": "↓6%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.28T tokens",
              "change": "↓16%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "6.6T tokens",
              "change": "↓38%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "6.36T tokens",
              "change": "↑215%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "5.85T tokens",
              "change": "↓38%"
            },
            {
              "model": "Hy4.1 flash",
              "score": "5.5T tokens",
              "change": "—"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "5.09T tokens",
              "change": "↓7%"
            },
            {
              "model": "Hy4 flash",
              "score": "4.89T tokens",
              "change": "↓23%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.9T tokens",
              "change": "↑34%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "3.07T tokens",
              "change": "↑730%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "2.95T tokens",
              "change": "↓10%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "2.83T tokens",
              "change": "↓10%"
            },
            {
              "model": "Jev 1.14",
              "score": "2.74T tokens",
              "change": "↓11%"
            },
            {
              "model": "Jev 1.13",
              "score": "2.69T tokens",
              "change": "↓38%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.56T tokens",
              "change": "↓27%"
            },
            {
              "model": "GLM 5.3",
              "score": "2.34T tokens",
              "change": "↓4%"
            },
            {
              "model": "MiniMax M4",
              "score": "2.32T tokens",
              "change": "↑316%"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "2.2T tokens",
              "change": "↓34%"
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
};;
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
