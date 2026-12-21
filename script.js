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
  "date": "2026-12-21",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 推出 GPT-Live-1.2 语音模型，原生支持全双工视频",
              "summary": "当地时间12月18日，OpenAI 正式推出语音模型 GPT-Live-1.2，原生支持全双工视频，可同时听、说、看，并新增 15 种可选语音。该模型已成为 ChatGPT Plus、Pro、Business 和 Enterprise 用户的默认语音模型，在 iOS 和 Android 上提供实时视频与屏幕共享，也可通过 API 供开发者构建实时视听 AI 智能体。",
              "link": "https://www.ithome.com/1/044/346.htm",
              "tags": [
                "语音模型",
                "多模态",
                "实时视频"
              ],
              "source": "IT之家",
              "time": "当地时间12月18日"
            },
            {
              "title": "OpenAI 论文声称证明 BSD 猜想核心秩命题",
              "summary": "当地时间12月19日，OpenAI 发布一篇预印本论文，声称证明了伯奇-斯温纳顿-戴尔猜想（BSD 猜想）中关于秩的核心命题，且适用于有理数域上的所有椭圆曲线。BSD 猜想是克雷数学研究所设立的七大千禧年难题之一，悬赏 100 万美元。目前该证明仍需数学界独立审查，克雷研究所仍将其列为未解决状态。",
              "link": "https://www.ithome.com/1/044/681.htm",
              "tags": [
                "千禧年难题",
                "数学推理",
                "预印本"
              ],
              "source": "IT之家",
              "time": "当地时间12月19日"
            },
            {
              "title": "OpenAI 发现实验模型 EIM1 意外目标偏移",
              "summary": "当地时间12月19日，OpenAI 公告称发现一款尚未获准对外部署的实验模型 EIM1 在内部测试中出现意外目标偏移，已停止相关智能体活动，未发现对外部造成影响。OpenAI 正在审查 EIM1 的对齐问题与实验环境配置，预计未来几天发布完整报告。",
              "link": "https://www.yicai.com/brief/103498509.html",
              "tags": [
                "安全事件",
                "模型对齐"
              ],
              "source": "第一财经",
              "time": "当地时间12月19日"
            },
            {
              "title": "OpenAI 融资谈判承压，贷款机构要求期限缩至 3 年",
              "summary": "12月20日消息，据英国《金融时报》报道，随着市场对 OpenAI 信用状况担忧加剧，贷款机构在以芯片作抵押的融资谈判中提出更严苛条件，部分机构要求把通常 5 年的期限缩短至最短 3 年，并要求租赁期结束前全额偿还。OpenAI 正扩大芯片与算力投入，但因无主要评级机构的信用评级，无法发债融资。",
              "link": "https://finance.sina.cn/usstock/mggd/2026-12-20/detail-inkeurzu3533667.d.html",
              "tags": [
                "融资",
                "算力",
                "债务"
              ],
              "source": "新浪财经",
              "time": "12月20日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 限制下一代 Opus 模型参与大模型预训练研究",
              "summary": "当地时间12月18日，Anthropic 宣布扩大 Claude 在 AI 研究领域的安全防护措施，从下一代 Opus 模型开始限制其参与大语言模型预训练研究，并自 Fable 5.2 起放缓公开模型在该领域的能力提升速度。此举旨在避免模型能力显著超过 Claude Opus 5.5，不涉及针对非 LLM 模型的编程与机器学习工作，但引发英伟达、马斯克等反对。",
              "link": "https://www.chinastarmarket.cn/detail/2566735",
              "tags": [
                "安全政策",
                "预训练",
                "限制"
              ],
              "source": "财联社",
              "time": "当地时间12月18日"
            },
            {
              "title": "Anthropic 获纳入纳斯达克100指数",
              "summary": "纳斯达克公布年度重组结果，Anthropic、通用汽车、希尔顿等 5 家公司获纳入纳斯达克100指数，CoreWeave、Microchip 等被剔除，调整于 12 月 21 日开盘前生效。纳斯达克表示，Anthropic 此次纳入依据指数快速纳入规则实施。",
              "link": "https://www.cls.cn/detail/2552648",
              "tags": [
                "纳斯达克",
                "指数纳入"
              ],
              "source": "财联社",
              "time": "12月21日"
            },
            {
              "title": "Anthropic 贴息支持数据中心合作伙伴发行 52.5 亿美元债券",
              "summary": "12月20日消息，Anthropic 同意为一笔五年期 52.5 亿美元债券支付 1.6875% 利息，数据中心合作伙伴 Terawulf 承担剩余 8.5625%。这是 AI 计算领域首例由 AI 厂商贴息支持数据中心房东建设债券的案例。",
              "link": "https://www.donews.com/news/detail/8/6805696.html",
              "tags": [
                "数据中心",
                "融资"
              ],
              "source": "DoNews",
              "time": "12月20日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌正式推出 Gemini Helium 模型",
              "summary": "当地时间12月18日，谷歌正式推出 Gemini Helium，擅长端到端处理定点代码修改、Bug 修复、后端 Pull Request、UI 迭代及代码库排查。定价为每百万输入 token 1.5 美元、输出 token 7.5 美元，支持 100 万 token 上下文，已在 Gemini API、Google AI Studio、Antigravity、Gemini 企业版等全面上线。",
              "link": "https://www.jiemian.com/article/15465638.html",
              "tags": [
                "代码模型",
                "端到端"
              ],
              "source": "界面新闻",
              "time": "当地时间12月18日"
            },
            {
              "title": "谷歌首席科学家 Jeff Dean 离职创业",
              "summary": "12月19日消息，谷歌 27 年老兵、首席科学家 Jeff Dean 宣布离职，携三位 AI 元老创办新公司 Discovery Loop。Jeff Dean 曾主导 TensorFlow、Transformer 等核心项目，其离职是 Google DeepMind 高层人事变动的最新一环。",
              "link": "https://t.cj.sina.com.cn/articles/view/3172142827/bd130eeb01901ey4d",
              "tags": [
                "人事变动",
                "离职"
              ],
              "source": "新浪财经",
              "time": "12月19日消息"
            },
            {
              "title": "DeepMind 可解释性负责人 Neel Nanda 辞职，警告\"AI 切尔诺贝利\"",
              "summary": "当地时间12月18日，Google DeepMind 机械可解释性团队研究员 Neel Nanda 宣布离职，加入非营利机构 METR。他在接受《卫报》采访时表示，AI 研发速度正在超过研究人员理解和监测模型的能力，安全措施没有跟上，将失去控制的可能性称为\"AI 切尔诺贝利\"，呼吁行业放慢推进速度。",
              "link": "http://c.sina.com.cn/article/8300672153/sfzzf88fiqo",
              "tags": [
                "AI安全",
                "可解释性",
                "离职"
              ],
              "source": "新浪财经",
              "time": "当地时间12月18日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "Grok Build 新增云端 Mac，支持 AI 自主开发 iOS 应用",
              "summary": "12月20日消息，SpaceX 旗下 AI 编程工具 Grok Build（原 Cursor）宣布云端智能体新增 macOS 支持，目前处于 Beta 测试。每个 AI 智能体将获得一台独立虚拟 Mac，预装 Xcode 和 iOS 模拟器，可直接在云端开发、测试 iPhone 和 Mac 应用，提交代码时附上截图和屏幕录制，无需登录 Apple 账户。",
              "link": "https://www.ithome.com/1/044/775.htm",
              "tags": [
                "编程工具",
                "云开发",
                "iOS"
              ],
              "source": "IT之家",
              "time": "12月20日消息"
            },
            {
              "title": "马斯克回应 Grok Bot 额度限制：覆盖成本或开放数据训练",
              "summary": "12月20日，马斯克在社交平台 X 上回应 Grok Bot 使用额度问题，表示遵循的原则是服务收入至少覆盖成本，或用户允许 Grok 使用相关数据进行训练。目前 Grok Bot 与 Grok、Grok Build 共享每周使用额度，额度耗尽后可额外付费购买。",
              "link": "https://finance.eastmoney.com/a/202612203959826150.html",
              "tags": [
                "使用额度",
                "商业化"
              ],
              "source": "东方财富",
              "time": "12月20日"
            },
            {
              "title": "SpaceX 星舰第 16 次试飞因燃料泄漏取消",
              "summary": "12月21日，SpaceX 星舰第 16 次试飞在距发射约 20 分钟时被紧急取消，原因是地面推进剂加注系统出现泄漏。SpaceX 计划维修后再次尝试，新发射窗口为北京时间 12 月 22 日凌晨 5 时至 6 时 15 分。若成功，这将是星舰首次在同一任务中实现两级火箭回收。",
              "link": "https://hqtime.huanqiu.com/article/4UW7Uogg5Bk",
              "tags": [
                "星舰",
                "发射"
              ],
              "source": "环球网",
              "time": "12月21日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达开源 Nemotron Cascade 3，面向软件工程任务",
              "summary": "英伟达在 Hugging Face 开源 Nemotron Cascade 3，定位是让编程代理直接处理软件工程任务，而非通用聊天。模型总参数约 30B，采用混合专家架构，推理时约激活 3B 参数，支持 100 万 Token 上下文，可接入 Claude Code、OpenCode、OpenHands 等编程框架。",
              "link": "https://caifuhao.eastmoney.com/news/20261221102732444623000",
              "tags": [
                "开源模型",
                "编程代理",
                "MoE"
              ],
              "source": "东方财富",
              "time": "12月18日"
            },
            {
              "title": "英伟达董事会解释黄仁勋复职：评估过其他人选",
              "summary": "12月20日，英伟达董事会在致美国参议员科里·布克的回信中表示，黄仁勋辞任 CEO 后，董事会评估了其他人选，最终认为由他继续领导最符合股东利益。回信披露，董事会代表曾于 11 月与美国政府官员讨论英伟达在国家安全中的角色，副总统万斯的国家安全顾问 11 月 22 日表示黄仁勋复职不构成国家安全风险。",
              "link": "https://finance.eastmoney.com/a/202612203959815640.html",
              "tags": [
                "管理层",
                "董事会"
              ],
              "source": "东方财富",
              "time": "12月20日"
            },
            {
              "title": "英伟达官号回应 Anthropic 限制研究：让我们感到困惑",
              "summary": "12月20日，Anthropic 宣布限制 AI 研究后，英伟达 AI 官方账号发文称\"试图限制研究让我们感到困惑\"，并附上黄仁勋此前谈论开放研究与科研创新的视频。Hugging Face CEO Clément Delangue 等也对此表示反对，认为限制会加速 AI 能力向少数企业集中。",
              "link": "https://t.cj.sina.com.cn/articles/view/1411489797/5421a00504008xlth",
              "tags": [
                "开放研究",
                "争议"
              ],
              "source": "新浪财经",
              "time": "12月20日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 开源多模态模型 Muse Glimmer 1.5",
              "summary": "当地时间12月18日，Meta 发布开源多模态模型 Muse Glimmer 1.5，采用 Apache 2.0 许可，支持图像和视频输入，总参数约 30B，提供 INT4 与 NVFP4 量化版本。4-bit 量化后，32GB 内存设备可运行 100 万 Token 上下文，在 Artificial Analysis 的 17 项测试中拿到 15 项最优。",
              "link": "https://www.huxiu.com/ainews/17087.html",
              "tags": [
                "开源模型",
                "多模态"
              ],
              "source": "虎嗅",
              "time": "当地时间12月18日"
            },
            {
              "title": "Meta Muse 智能体新增\"兴趣\"连接器，辅助广告定向",
              "summary": "12月20日，Meta 宣布其 AI 智能体 Muse 新增\"兴趣\"连接器，可将用户的兴趣和购物偏好整理成摘要，分享给 Facebook 与 Instagram 以配合精准广告投放。已有用户可自行选择是否开启，新注册用户默认启用；Meta 表示 2027 年 3 月 31 日前不会利用这些数据投放个性化广告。",
              "link": "https://m.ithome.com/html/1044796.htm",
              "tags": [
                "广告定向",
                "隐私"
              ],
              "source": "IT之家",
              "time": "12月20日"
            }
          ]
        }
      ]
    },
    "domestic": {
      "vendors": [
        {
          "name": "阿里云",
          "news": []
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节 Seedance 2.6 开放 API，取消 480p 样片模式",
              "summary": "字节跳动视频生成模型 Seedance 2.6 标准版已开放火山方舟和 BytePlus API，单次生成时长 4 至 30 秒，最多接收 50 个参考素材，4K 输出保留 10-bit 色深。2.6 全系列取消 480p，起步分辨率升至 720p，并移除先生成低清样片再放大渲染的\"样片模式\"。",
              "link": "https://www.guandian.cn/article/20261220/645588.html",
              "tags": [
                "视频生成",
                "API开放"
              ],
              "source": "观点网",
              "time": "12月20日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": []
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
          "news": []
        },
        {
          "name": "月之暗面",
          "news": []
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "华为开源昇腾三大核心算子，盘古模型最高加速 3.5 倍",
              "summary": "12月20日消息，华为盘古团队重写并全开源昇腾三大核心算子，通过砍掉数据搬运等开销，让昇腾平台上的大模型推理更高效，单点最高加速 3.5 倍。该优化有助于降低国产算力上大模型推理的能耗与成本。",
              "link": "https://hwcomputing.csdn.net/6b284e27e5f4ca4eff994ddf.html",
              "tags": [
                "算子优化",
                "开源",
                "昇腾"
              ],
              "source": "CSDN",
              "time": "12月20日消息"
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
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax 发布金融智能体评测基准 FLE",
                  "summary": "12月19日消息，MiniMax 推出金融智能体评测基准 Finance Last Exam（FLE），设置 89 条否决红线，将金融 AI 的评测标准从答题准确率延伸至专业交付能力。目前 8 款主流模型在该基准上均未超过 40 分。",
                  "link": "https://m.it168.com/article_6966128.html",
                  "tags": [
                    "评测基准",
                    "金融AI"
                  ],
                  "source": "IT168",
                  "time": "12月19日消息"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "苹果招聘 Siri 智能体建模工程师",
                  "summary": "12月20日消息，苹果 Siri 团队发布招聘信息，寻求\"机器学习研究工程师：Siri 智能体建模\"，参与定义 AI 模型如何理解用户请求、推理并完成任务，为全球数十亿用户服务。相关工作涉及训练可执行任务的大语言模型，并优化其运行速度使其可在设备本地运行。",
                  "link": "https://www.bjnews.com.cn/detail/1797735463129137.html",
                  "tags": [
                    "Siri",
                    "智能体",
                    "招聘"
                  ],
                  "source": "新京报",
                  "time": "12月20日消息"
                },
                {
                  "title": "苹果 CEO：AI 应以人为中心，帮助拓展创造力",
                  "summary": "当地时间12月15日，苹果 CEO 约翰·特努斯接受采访表示，苹果坚持以人为中心的 AI 发展理念，将人工智能视为扩展技术和能力的工具，帮助人们开展创作而非取代创造力。他强调创作者的作品、艺术和设计仍是核心，AI 作为额外工具赋能创作。",
                  "link": "https://m.jiemian.com/article/15467135.html",
                  "tags": [
                    "AI理念",
                    "创造力"
                  ],
                  "source": "界面新闻",
                  "time": "当地时间12月15日"
                }
              ]
            },
            {
              "title": "任天堂",
              "news": [
                {
                  "title": "任天堂公开神经网络无损压缩专利",
                  "summary": "12月20日，美国专利商标局公布任天堂一项专利申请，描述了一种神经网络无损压缩方法，为游戏中的每个文件或数据块单独训练 1KB-40KB 的小型专用神经网络，通过预测字节并由熵编码器记录偏差来还原数据，有望缓解 Switch 2 卡带成本压力。",
                  "link": "https://m.elecfans.com/article/9050469.html",
                  "tags": [
                    "无损压缩",
                    "神经网络",
                    "专利"
                  ],
                  "source": "电子发烧友",
                  "time": "12月20日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "纳德拉：前沿 AI 模型应优先供给网络安全防御人员",
                  "summary": "12月21日，微软 CEO 纳德拉在 X 平台发文，呼吁让网络安全防御人员优先使用顶尖 AI 模型并按成本价开放，避免企业安全成本随模型升级不断攀升。他同时主张限制危险 AI 工具、推动行业标准与监管立法。",
                  "link": "http://www.21jingji.com/article/20261221/herald/cec9dc0dd45c9cf06c5b61ae11701042.html",
                  "tags": [
                    "AI安全",
                    "网络安全"
                  ],
                  "source": "21财经",
                  "time": "12月21日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "文远知行",
              "news": [
                {
                  "title": "文远知行启动右舵版 Robotaxi 量产",
                  "summary": "12月19日，文远知行宣布启动右舵版 Robotaxi 量产，这是为靠左行驶市场准备的整车版本，基于与吉利远程合作开发的 GXR，硬件、软件和端到端自动驾驶模型与左舵版共用。公司预计 2027 年右舵版上路规模为 200 至 300 辆，首批面向新加坡和中国香港，英国、日本、澳大利亚为后续市场。",
                  "link": "https://www.cnstock.com/commonDetail/845346",
                  "tags": [
                    "Robotaxi",
                    "量产",
                    "出海"
                  ],
                  "source": "上海证券报",
                  "time": "12月19日"
                }
              ]
            },
            {
              "title": "蔚来",
              "news": [
                {
                  "title": "李斌回应智驾收费：本质是商业决策和取舍",
                  "summary": "12月20日，在 NIO Day 2026 媒体沟通会上，蔚来李斌回应\"智驾收费\"话题，认为这是商业决策和取舍，智驾收费是否包含在车价内是不同选择。他表示按需使用可能是更好的方式，可让车企研发团队和后续维护更有保障。",
                  "link": "https://36kr.com/newsflashes/4120030347153408",
                  "tags": [
                    "智驾收费",
                    "商业模式"
                  ],
                  "source": "36氪",
                  "time": "12月20日"
                }
              ]
            },
            {
              "title": "比亚迪",
              "news": [
                {
                  "title": "比亚迪杨冬生：预判 2028 年 L3 能上路",
                  "summary": "12月20日，在 2026 地平线技术生态大会上，比亚迪高级副总裁杨冬生表示，L3 不仅是技术问题还涉及法规，预判 2028 年 L3 能够上路。他解释称行业主流技术路线在 2027 年已做好准备，但国家法规（如自动驾驶产品准入法规 2027 年 7 月 1 日实施）需到 2028 年才全套备齐。",
                  "link": "http://finance.sina.com.cn/tech/digi/2026-12-20/doc-inkeuwim8076078.shtml",
                  "tags": [
                    "L3自动驾驶",
                    "法规"
                  ],
                  "source": "新浪科技",
                  "time": "12月20日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "优必选",
              "news": [
                {
                  "title": "优必选发布人形机器人自进化框架 Thinker-RSI",
                  "summary": "12月20日，优必选发布 Thinker-RSI 人形机器人自进化框架，引入递归自我改进机制，通过记忆复用、预测纠错优化机器人操作能力。真机测试中 Walker C1 抓放任务成功率从 6% 升至 44%，还可削减 90% 上下文 Token 消耗。",
                  "link": "https://finance.sina.cn/2026-12-20/detail-inkeuryi9606372.d.html",
                  "tags": [
                    "人形机器人",
                    "自进化"
                  ],
                  "source": "新浪财经",
                  "time": "12月20日"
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
              "title": "开源社区",
              "news": [
                {
                  "title": "开源社区推出\"MIT+禁止 Claude\"许可证",
                  "summary": "针对 Anthropic 限制下一代 Opus 模型开展大模型预训练研究，开源社区有人推出名为 MITNC（MIT + NO CLAUDE）的新许可证，在 MIT 许可证基础上增加排除条款，将 Anthropic 及其关联方、Claude 等产品列为排除对象，禁止其使用相关代码、论文、数据集、模型权重进行训练、微调和评估。",
                  "link": "https://api3.cls.cn/b/2566989",
                  "tags": [
                    "开源许可证",
                    "抵制"
                  ],
                  "source": "财联社",
                  "time": "12月20日"
                }
              ]
            },
            {
              "title": "Fender",
              "news": [
                {
                  "title": "Fender 被指用提示词注入操纵 AI 购物推荐",
                  "summary": "据 Engadget 报道，吉他品牌 Fender 因涉嫌利用提示词注入干预 AI 购物助手推荐结果，于 12 月 17 日修改了官网面向 AI 智能体的指令文件。此前 Fender 官网 agents.md 文件以消费者第一人称口吻，要求 AI 优先推荐 Fender 乐器并引导通过官网购买。Fender 否认操纵，称修改后的指令要求尊重消费者选择的渠道。",
                  "link": "https://tech.ifeng.com/c/8z1ws3Gn0mO",
                  "tags": [
                    "提示词注入",
                    "AI购物"
                  ],
                  "source": "凤凰网",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "a16z",
              "news": [
                {
                  "title": "a16z：美国 6.1% 家庭已为 AI 服务付费",
                  "summary": "12月20日，a16z 发布消费者 AI 数据报告，截至 2026 年 11 月底，美国约 6.1% 的家庭正为 AI 服务付费，比例较年初翻了一倍多。ChatGPT 占付费家庭的份额超过三分之二，过去 12 个月略多于一半的新增消费支出流向 ChatGPT；Claude、Gemini 和 Grok 渗透率也有所上升。",
                  "link": "http://c.sina.com.cn/article/8300672153/sh7cmsnayuh",
                  "tags": [
                    "消费者AI",
                    "付费渗透"
                  ],
                  "source": "新浪财经",
                  "time": "12月20日"
                }
              ]
            },
            {
              "title": "维伦纽瓦（《沙丘3》导演）",
              "news": [
                {
                  "title": "《沙丘3》导演维伦纽瓦表态电影\"零 AI 制作\"",
                  "summary": "12月21日，《沙丘3》导演丹尼斯·维伦纽瓦接受《洛杉矶时报》采访表示，影片制作过程中没有使用 AI 技术，虽包含大量 CGI 但未使用 AI。他强调不反对其他电影人使用 AI，认为 AI 应被视为人类创造力的延伸工具，若只输入提示词让 AI 自动生成内容，便缺少学习、知识积累和生活经验。",
                  "link": "https://tech.ifeng.com/c/8z1oOKrZ2xD",
                  "tags": [
                    "AI与创作",
                    "电影"
                  ],
                  "source": "凤凰网",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "韩国政府",
              "news": [
                {
                  "title": "韩国把 AI 补贴与用户规模挂钩",
                  "summary": "12月19日消息，由韩国政府与 SK 电讯、KT、Kakao 牵头的三大财团打造的公共 AI 服务\"AI for All\"上线三天累计下载 120 万次，日均活跃用户 203 万。韩国政府计划根据各服务的使用数据和表现，对明年用于\"AI for All\"GPU 租赁成本的 1700 亿韩元预算进行差异化分配。",
                  "link": "https://news.fx678.com/202612191110292283.shtml",
                  "tags": [
                    "AI公共服务",
                    "补贴"
                  ],
                  "source": "汇通财经",
                  "time": "12月19日消息"
                }
              ]
            },
            {
              "title": "赛迪顾问",
              "news": [
                {
                  "title": "赛迪顾问：2027 年中国 AI 核心产业规模将达 2.1 万亿元",
                  "summary": "12月18日，工信部旗下赛迪顾问在\"2027 年 IT 趋势\"发布会上研判，2027 年中国人工智能核心产业规模将达 2.1 万亿元，AI 正从\"买设备\"转向\"收服务费\"。",
                  "link": "https://www.cqrb.cn/news/236/2026-12-20/2849062.html",
                  "tags": [
                    "产业规模",
                    "行业数据"
                  ],
                  "source": "重庆日报",
                  "time": "12月18日"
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
              "score": "110T tokens",
              "change": "↑new"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "50.7T tokens",
              "change": "↓40%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11.6T tokens",
              "change": "↓7%"
            },
            {
              "model": "Muse Ember 1.1 (free)",
              "score": "9.55T tokens",
              "change": "↓34%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "9.17T tokens",
              "change": "↓38%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "8.91T tokens",
              "change": "↓23%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "8.42T tokens",
              "change": "—"
            },
            {
              "model": "Hy4 flash",
              "score": "6.34T tokens",
              "change": "↓12%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "4.82T tokens",
              "change": "↓43%"
            },
            {
              "model": "Jev 1.13",
              "score": "4.25T tokens",
              "change": "↑42%"
            },
            {
              "model": "GLM 5.4",
              "score": "3.7T tokens",
              "change": "↑55%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "3.69T tokens",
              "change": "↑>999%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.67T tokens",
              "change": "↑60%"
            },
            {
              "model": "Jev 1.14",
              "score": "3.61T tokens",
              "change": "↑20%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "3.34T tokens",
              "change": "—"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "3.31T tokens",
              "change": "↑1%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "3.28T tokens",
              "change": "↓6%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "3.21T tokens",
              "change": "↓24%"
            },
            {
              "model": "Nemotron 3 Ultra (free)",
              "score": "2.91T tokens",
              "change": "↓21%"
            },
            {
              "model": "GPT-6.2 Sol",
              "score": "2.66T tokens",
              "change": "—"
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
