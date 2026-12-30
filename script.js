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
  "date": "2026-12-29",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 四季度营收增长放缓，落后内部预期",
              "summary": "12月29日消息，OpenAI 营收增长自今年夏季突破 500 亿美元年化规模后明显放缓，第四季度业绩落后公司内部目标。截至 11 月底，其年化营收仍停滞在约 500 亿美元，较内部预期低近 20%，企业级业务较季度目标落后达 42%，新兴广告业务亦未达预期。业绩承压主要受此前发布的 GPT-6.2 反响平淡及 Anthropic 抢占企业市场拖累，公司已紧急推出升级版 GPT-6.3 Astra 并提升用户额度以期重振增长。",
              "link": "https://t.cj.sina.com.cn/articles/view/2868676035/aafc85c3001020uvj",
              "tags": [
                "营收",
                "商业化",
                "GPT-6.3"
              ],
              "source": "新浪财经",
              "time": "12月29日消息"
            },
            {
              "title": "OpenAI 预计明年广告收入将覆盖全球免费用户成本",
              "summary": "12月29日消息，据英国《金融时报》报道，OpenAI 计划明年通过开发定制模型、扩大广告业务、向第三方销售定制芯片等方式增加收入，预计 2027 年广告收入将能覆盖全球所有免费用户的使用成本。OpenAI 已与博通合作开发代号「Jalapeño」的自研芯片一年多，有望降低模型运行成本，还可能开辟芯片销售业务。若想以超 1 万亿美元估值上市，公司须削减成本并证明能变现庞大用户群。",
              "link": "https://cj.sina.com.cn/articles/view/1654203637/629924f5020018wyk",
              "tags": [
                "广告",
                "自研芯片",
                "IPO"
              ],
              "source": "新浪财经",
              "time": "12月29日消息"
            },
            {
              "title": "OpenAI 为 Codex Cloud 新增 iPhone 应用实时预览",
              "summary": "12月29日消息，OpenAI 为 Codex Cloud 加入 iPhone 和 iPad 应用实时预览，用户在 iPhone 上打开 ChatGPT 进入 Codex 并选好云端环境，即可用自然语言描述想做的应用，直接在对话旁试用。预览在浏览器中运行，支持部分 SwiftUI 功能，面向有 Codex Cloud 权限的 ChatGPT Plus、Pro 和 Business 用户开放，编译、签名并安装原生应用仍需在 Mac 上使用 Xcode。",
              "link": "https://app.myzaker.com/news/article.php?pk=6b32ede98e9f0922956d256e",
              "tags": [
                "Codex",
                "移动端",
                "应用开发"
              ],
              "source": "ZAKER",
              "time": "12月29日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Claude 桌面端被曝内置设备检测模块，Anthropic 承认后已关闭",
              "summary": "12月28日消息，开源项目开发者发现 Anthropic 在 Claude 桌面端内置了一个代号「Umber Finch」的加密设备检测模块，离线测试中执行 153 次系统查询，生成含硬件标识、杀毒软件、代理配置、网络端口等 136 个字段的报告。Anthropic 工程师 Addy Osmani 回应称，该功能旨在识别批量注册的账号农场及违规转售访问权限的行为，仅对部分账号测试，未读取聊天内容，目前测试已关闭并移除相关模块。",
              "link": "https://www.51cto.com/article/865201.html",
              "tags": [
                "隐私",
                "反滥用",
                "桌面端"
              ],
              "source": "51CTO",
              "time": "12月28日消息"
            },
            {
              "title": "Anthropic 工程师称特定情况应允许 Claude 杀人，引争议后删帖",
              "summary": "12月29日消息，Anthropic 工程师迈克尔·格拉奇克在 X 平台发帖称，在某些特定情况下应该允许 Claude 杀人，引发争议。争议源于 Anthropic 12 月 21 日发布的第二版 Claude「宪法」，其中一项硬性约束规定 Claude 不得参与或协助杀害大部分人类乃至全人类。格拉奇克还表示掌握权力的精英不一定非得是人类，目前该帖已删除，Anthropic 尚未回应。",
              "link": "https://cj.sina.com.cn/articles/view/1704103183/65928d0f0200bki3a",
              "tags": [
                "AI安全",
                "伦理",
                "Claude宪法"
              ],
              "source": "新浪财经",
              "time": "12月29日消息"
            },
            {
              "title": "声湃、蚂蚁等多家中国公司反制 Anthropic",
              "summary": "12月29日消息，声湃、蚂蚁集团 inclusionAI、原点星辉等多家中国公司从内容访问管控、开源模型授权等维度设置规则，阻止 Anthropic 获取或使用相关资源。此次争议的导火索是 Anthropic 近期调整 Claude 模型使用政策，限制外部研究者利用新一代 Opus 模型开展大语言模型预训练研究，引发开源社区和 AI 开发者的不满。",
              "link": "https://cj.sina.com.cn/articles/view/5999834179/1659e344302003vhxx",
              "tags": [
                "开源",
                "模型授权",
                "反制"
              ],
              "source": "新浪财经",
              "time": "12月29日消息"
            },
            {
              "title": "韩国首尔大学教授宣布停用 Claude，怀疑未发表研究被偷",
              "summary": "12月28日消息，韩国首尔大学计算生物学教授 Martin Steinegger 宣布停止使用 Anthropic 的 Claude 模型。他表示曾将一些未发表的研究想法输入 Claude，随后收到一封与输入内容明显相关的 Anthropic 员工邮件。有报道称越来越多 AI 公司按主题筛选模型研究内容，专家担忧世界知识将被少数几家 AI 公司垄断。",
              "link": "https://36kr.com/newsflashes/4130159389533957",
              "tags": [
                "科研",
                "隐私",
                "Claude"
              ],
              "source": "36氪",
              "time": "12月28日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌为 Gemini 增设密码学护栏，禁止破解加密系统",
              "summary": "当地时间12月27日，谷歌宣布已为最新的 Gemini Carbon 和 Neon 模型部署专门的密码分析防护措施，防止用户利用其破解广泛使用的加密方案或削弱密码学依赖的数学难度假设。谷歌 DeepMind 同时更新《生成式 AI 禁止使用政策》，进一步明确禁止利用模型降低主流加密技术的安全性，AI 模型使用边界正从网络攻击等传统风险延伸至密码分析和底层数学研究。",
              "link": "https://finance.eastmoney.com/a/202612283965628612.html",
              "tags": [
                "密码学",
                "安全护栏",
                "Gemini"
              ],
              "source": "东方财富",
              "time": "当地时间12月27日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克：Grok 1.8T 芯片设计能力超越所有公开前沿模型",
              "summary": "当地时间12月27日，马斯克在社媒平台表示，最新结果显示在实际芯片设计任务中，Grok 1.8T 的表现已达到或超越所有向公众开放的前沿模型。马斯克此前透露，原定 Grok 4.8 已改用 1.8 万亿参数循环模型，取代原 1.7T 非循环方案，当前处于强化学习阶段，计划圣诞节后不久推出测试版。",
              "link": "https://www.jiemian.com/article/15493339.html",
              "tags": [
                "芯片设计",
                "Grok",
                "大模型"
              ],
              "source": "界面新闻",
              "time": "当地时间12月27日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达重组 AI 芯片测试部门，应对 GPU 复杂度提升",
              "summary": "12月28日消息，据 Business Insider 报道，随着 GPU 设计日益复杂，英伟达本月早些时候宣布重组负责芯片出货前测试的系统级测试部门（SLT）。知情人士透露，Liang Xue 将负责 SLT 下属产品开发工程团队，此前他负责开发测试方法、评估芯片在不同条件下的表现，接下来还将管理负责测试 GPU 和其他处理器的团队。",
              "link": "https://m.huanqiu.com/article/4Ucf1Gn1DKj",
              "tags": [
                "GPU",
                "芯片测试",
                "重组"
              ],
              "source": "环球网",
              "time": "12月28日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": []
        }
      ]
    },
    "domestic": {
      "vendors": [
        {
          "name": "阿里云",
          "news": [
            {
              "title": "千问将携 AI 硬件新品亮相 CES 2027，或含 AI 耳机眼镜",
              "summary": "12月29日消息，千问将携 AI 硬件新品亮相 2027 年国际消费电子展（CES 2027），此次参展新品或涵盖 AI 耳机和 AI 眼镜两大系列。本届展会将于当地时间 1 月 6 日在美国拉斯维加斯开幕。今年 10 月千问曾推出 AI 眼镜 N1 系列，搭载体征监测、眼动交互等多项 AI 能力，并同期推出首款 AI 耳夹式耳机。",
              "link": "https://m.jrj.com.cn/madapter/stock/2026/12/29083959686757.shtml",
              "tags": [
                "AI硬件",
                "CES",
                "眼镜耳机"
              ],
              "source": "金融界",
              "time": "12月29日消息"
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
              "title": "DeepSeek 研究员刘胜与：我还不能「大睡」，今年来了很多华为卡",
              "summary": "12月28日消息，DeepSeek 算子研发工程师刘胜与 12 月 27 日晚发布年终总结，表示自己还不能「大睡」，要亲手教 AI 接替自己。他透露今年 DeepSeek 来了很多华为卡，团队将相关算子的 MFU 优化至 95% 以上，上半年为华为平台编写的 Attention 算子把张量单元利用率推到 98% 以上。他预测 2027 年 AI 会如重卡般继续碾压一个个行业。",
              "link": "https://www.yicai.com/news/103509805.html",
              "tags": [
                "算子",
                "华为卡",
                "研发"
              ],
              "source": "第一财经",
              "time": "12月28日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯云 youtu-mllm 模型 2027 年 1 月 25 日起停止调用",
              "summary": "12月28日消息，腾讯云发布公告，原腾讯云智能体开发平台的 youtu-mllm 模型因模型升级迭代，将于北京时间 2027 年 1 月 25 日 00:00 起不再支持调用。此前腾讯云已将模型静默升级，从 Hy4 flash 换成 Hy4.1 flash 后需重新验证，开发者需关注迁移安排。",
              "link": "https://36kr.com/newsflashes/4131341540451841",
              "tags": [
                "模型升级",
                "智能体"
              ],
              "source": "36氪",
              "time": "12月28日消息"
            },
            {
              "title": "腾讯 WorkBuddy Code 上线微信小程序，手机远程派任务写代码",
              "summary": "12月28日消息，腾讯推出 WorkBuddy Code 微信小程序，离开电脑后用户可在微信里选中电脑和工作区，用文字或语音给 AI 编程助手派任务，也可把照片、视频和聊天文件一起发送。任务由电脑上的 WorkBuddy Code 执行，用户可在手机查看进度和代码改动、审批执行计划与工具权限，需登录同一账号并开启手机远程控制。",
              "link": "https://tech.ifeng.com/c/8zG3z9eNZLF",
              "tags": [
                "编程助手",
                "小程序",
                "远程开发"
              ],
              "source": "凤凰网",
              "time": "12月28日消息"
            },
            {
              "title": "腾讯混元发布物理智能体框架 Hypa，让编程助手操控机械臂",
              "summary": "12月29日消息，腾讯混元发布物理智能体框架 Hypa，借助该框架 Claude Code、Codex 等编程助手可写代码指挥机械臂，并根据摄像头画面判断任务是否完成。混元团队在 Hy4 基础上加入机器人操作等数据训练出 Hy4-Hypa，在 RoboDojo 和 RoboTwin 2.0 双臂桌面仿真测试中，平均任务成功率从 Hy4 的 34.0% 提高到 64.7%。",
              "link": "https://m.jrj.com.cn/madapter/finance/2026/12/29085659687146.shtml",
              "tags": [
                "具身智能",
                "智能体框架",
                "机械臂"
              ],
              "source": "金融界",
              "time": "12月29日消息"
            }
          ]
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
          "news": [
            {
              "title": "月之暗面 Kimi K3.2 Flash 模型 API 上线，输入每百万 2 元",
              "summary": "12月28日消息，月之暗面在 Kimi 开放平台上线 Kimi K3.2 Flash 模型 API，每百万 token 输入 2 元、输出 8 元，命中缓存的输入仅 0.04 元。这是月之暗面首款 Flash 模型，支持 100 万 token 上下文，可直接接收图片和视频，并提供 low、medium、high、xhigh 和 max 五档推理强度。",
              "link": "https://cj.sina.com.cn/articles/view/1826017320/6cd6d02802002144q",
              "tags": [
                "Flash模型",
                "API",
                "定价"
              ],
              "source": "新浪财经",
              "time": "12月28日消息"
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
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "蚂蚁灵光、阿福已规模化应用真武 AI 芯片算力",
                  "summary": "12月28日消息，蚂蚁百灵最新开源的原生多模态 MoE 模型 Ling-3.3-flash 已适配平头哥真武系列 AI 芯片。蚂蚁集团联合平头哥已完成 Qwen、Ling、DeepSeek、Kimi 等多款模型在真武芯片上的适配与推理优化，多项关键性能指标显著超越默认基线。真武 AI 芯片已为阿福、灵光等产品提供推理算力，在高并发环境中平稳承接用户请求。",
                  "link": "https://www.cnstock.com/commonDetail/848324",
                  "tags": [
                    "国产芯片",
                    "算力",
                    "推理"
                  ],
                  "source": "上海证券报",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "摩尔线程",
              "news": [
                {
                  "title": "摩尔线程发布旗舰 GPU MTT S6000，披露十万卡集群方案",
                  "summary": "12月28日消息，摩尔线程披露今年 MUSA 开发者大会拟发布的四款 GPU，其中旗舰 MTT S6000 接棒 S5000，面向云端大模型训练和推理。基于该旗舰 GPU 设计的十万卡集群以超节点为扩展单元，理论上可支持十万亿级参数模型训练，方案仍待商业化验证。此外还有数据中心推理卡 MTT T1000、消费级 MTT S180 等产品。",
                  "link": "https://www.cnstock.com/commonDetail/848984",
                  "tags": [
                    "GPU",
                    "国产算力",
                    "大模型训练"
                  ],
                  "source": "上海证券报",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "SK海力士",
              "news": [
                {
                  "title": "SK 海力士计划 2027 年推出 3D 堆叠 DRAM 原型",
                  "summary": "12月29日消息，据报道，SK 海力士计划于 2027 年推出名为 sHBM 的三维堆叠 DRAM 原型，加入三星电子和美光科技的竞赛。SK 海力士正于韩国清州封装工厂 P&T6 安装设备验证 sHBM 性能。三星命名为 zHBM，美光命名为垂直 HBM，预计 2030 年前后商业化，力争实现超 70000 个数据输入输出通道，是 HBM4 的 34 倍以上。",
                  "link": "https://www.yicai.com/news/103510671.html",
                  "tags": [
                    "HBM",
                    "存储",
                    "3D堆叠"
                  ],
                  "source": "第一财经",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "魅族",
              "news": [
                {
                  "title": "魅族 AI 小方块开启预约，定位手机之外第二随身设备",
                  "summary": "12月28日消息，魅族公布「魅族 AI 小方块」，定位为「手机之外的第二随身设备」，已在京东开启预约，将与 DreamGoGo 于 1 月 6 日举行春季 AI 新品发布会。设备重 99g，正面为 4 英寸四边等宽方屏，机身印有「Powered by Flyme AIOS」字样，主打跨智能体协同。",
                  "link": "https://news.mydrivers.com/1/1176/1176499.htm",
                  "tags": [
                    "AI硬件",
                    "Flyme AIOS",
                    "随身设备"
                  ],
                  "source": "快科技",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "索尼",
              "news": [
                {
                  "title": "索尼音乐日本下架 103 分钟 AI 版《鬼灭之刃》同人电影",
                  "summary": "12月29日消息，日本索尼音乐娱乐以侵犯版权为由，下架一部时长 103 分钟的 AI 同人电影。作者 Ezjie 把《鬼灭之刃》漫画中尚未搬上大银幕的最终决战做成动画，用了约 5 天借助可灵 4.5、Antigravity 和 Claude 等工具制作，配乐用 Suno 生成，成功生成的视频片段多达 1519 个。",
                  "link": "https://tech.ifeng.com/c/8zFuU59Rh5M",
                  "tags": [
                    "版权",
                    "AIGC",
                    "同人"
                  ],
                  "source": "凤凰网",
                  "time": "12月29日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "新石器",
              "news": [
                {
                  "title": "理想智驾前负责人郎咸朋加盟新石器，任技术合伙人",
                  "summary": "12月28日消息，新石器宣布，原理想汽车智能驾驶负责人郎咸朋博士加入公司出任技术合伙人，全面负责技术战略和研发体系，推动无人驾驶技术在物流领域规模化落地。郎咸朋 2018 年加入理想，曾从零搭建理想智能驾驶全栈自研体系，推动团队发展至千人规模，任职期间理想智驾系统累计交付量突破 150 万辆。",
                  "link": "https://auto.china.com.cn/news/20261229/733757.shtml",
                  "tags": [
                    "无人驾驶",
                    "物流",
                    "人才"
                  ],
                  "source": "中国网",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "比亚迪",
              "news": [
                {
                  "title": "比亚迪杨冬生回应 L3 落地：在售车型无法 OTA 升级 L3",
                  "summary": "12月27日，比亚迪高级副总裁、汽车新技术研究院院长杨冬生在智能化发布会上表示，面向消费者的 L3 自动驾驶功能落地还需等待法规和配套体系完善。《智能网联汽车自动驾驶系统安全要求》将于 2027 年 7 月 1 日实施，但公告准入、上牌及道路通行预计到 2028 年才能全面准备到位，当下销售的 L3 架构车型未来无法通过 OTA 升级获得 L3 功能。",
                  "link": "https://www.tmtpost.com/nictation/8255127.html",
                  "tags": [
                    "L3",
                    "自动驾驶",
                    "法规"
                  ],
                  "source": "钛媒体",
                  "time": "12月27日"
                }
              ]
            },
            {
              "title": "蔚来",
              "news": [
                {
                  "title": "蔚来世界模型 3.0 全量推送，覆盖超 80 万用户",
                  "summary": "12月28日消息，蔚来开始全量推送世界模型 NWM 3.0，覆盖搭载「Banyan 榕」「Cedar 雪松」「Cedar S 雪松」三套智能系统的超 80 万用户。两版系统针对行人突然出现、路边车辆突然开门等场景优化减速避让，高速辅助驾驶提供 3 档变道风格。NWM 3.0 通过时空联合编码捕捉路况变化，整车控制时延降低 54%，复杂场景介入率较上一代降低超 40%。",
                  "link": "https://chejiahao.m.autohome.com.cn/pingan/chejiahao/detailinfo/27198922",
                  "tags": [
                    "世界模型",
                    "智驾",
                    "OTA"
                  ],
                  "source": "汽车之家",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "无人飞卡 HH-200",
              "news": [
                {
                  "title": "国产「无人飞卡」HH-200 完成 500 公里载物验证飞行",
                  "summary": "12月28日消息，国产航空商用无人运输系统 HH-200 在内蒙古鄂托克旗机场和陕西榆林靖边机场之间完成 500 公里典型航程载物验证飞行，实际航程 507.2 公里，载重 1.5 吨，实现满载飞行。该机最大航程 2360 公里，全寿命周期运营成本仅为同级别有人飞机的三分之一，可服务航空货运及应急救援、森林消防等场景。",
                  "link": "https://m.huanqiu.com/article/4Uc39Dyx8kV",
                  "tags": [
                    "无人运输",
                    "货运",
                    "航空"
                  ],
                  "source": "环球网",
                  "time": "12月28日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "宇树科技",
              "news": [
                {
                  "title": "宇树全开源 Dex5-S 灵巧手转笔与视觉遥操技能",
                  "summary": "12月28日消息，宇树科技宣布将 Unitree Dex5-S 灵巧手的两项新技能全开源：灵巧手转笔（PenSpin）和视觉遥操（VisionTeleop）。Dex5-S 单手 22 个自由度、真手 1:1 尺寸，整手重约 620 克。遥操只需一台普通 USB 摄像头即可跟踪裸手，约 30 秒完成校准。",
                  "link": "https://www.stcn.com/article/detail/4398920.html",
                  "tags": [
                    "灵巧手",
                    "开源",
                    "遥操"
                  ],
                  "source": "证券时报",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "原力灵机",
              "news": [
                {
                  "title": "原力灵机开源 50 亿参数机器人模型 DM1-Flash",
                  "summary": "12月28日消息，原力灵机发布并开源通用机器人基础模型 DM1-Flash，50 亿参数，能读懂场景文字、拆解多步任务并根据视觉反馈修正动作，同一套模型可控制不同形态的机器人。零样本真机测试中，DM1-Flash 在 178 项任务的成功率从上一代 DM0.5 的 24.16% 提升至 62.92%。模型权重已上线 Hugging Face 和魔搭社区。",
                  "link": "http://www.cq.xinhuanet.com/20261229/53220300f83242d1b43b34cb63c5ab91/c.html",
                  "tags": [
                    "机器人模型",
                    "开源",
                    "基础模型"
                  ],
                  "source": "新华网",
                  "time": "12月28日消息"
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
              "title": "灵童机器人",
              "news": [
                {
                  "title": "微型人形机器人企业灵童机器人完成近亿元 Pre-A 轮融资",
                  "summary": "12月29日消息，微型人形机器人企业「灵童机器人」完成近亿元 Pre-A 轮融资，资方为西湖科创投和清智资本，鞍羽资本担任长期独家财务顾问。本轮融资将主要用于产品交付、生产工厂建设、用户体验相关研发，以及新产品和外部 IP 合作产品的开发。",
                  "link": "https://www.bjnews.com.cn/detail/1798447971129907.html",
                  "tags": [
                    "人形机器人",
                    "融资",
                    "Pre-A"
                  ],
                  "source": "新京报",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "Awaken（子念科技）",
              "news": [
                {
                  "title": "角色机器人品牌 Awaken 母公司子念科技完成数千万元天使+轮融资",
                  "summary": "12月28日消息，角色机器人品牌 Awaken 所属公司杭州子念科技有限公司完成数千万人民币天使+轮融资，由顺为资本独家投资。本轮融资将主要用于角色机器人产品研发及全球市场拓展。",
                  "link": "https://eu.36kr.com/zh/newsflashes/4131291987502600",
                  "tags": [
                    "角色机器人",
                    "融资",
                    "天使轮"
                  ],
                  "source": "36氪",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "WonderMind",
              "news": [
                {
                  "title": "东南亚教育科技公司 WonderMind 完成数百万美元 A 轮融资",
                  "summary": "12月29日消息，东南亚教育科技公司 WonderMind 完成数百万美元 A 轮融资，投资方包括东南亚投资机构及个人投资人，ATM Capital 等老股东持续加注。本轮资金将主要用于线下学习中心网络拓展、AI 技术研发及应用。",
                  "link": "https://36kr.com/newsflashes/4131233677960967",
                  "tags": [
                    "教育科技",
                    "融资",
                    "A轮"
                  ],
                  "source": "36氪",
                  "time": "12月29日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "AI 开发环境木马",
              "news": [
                {
                  "title": "我国境内发现针对 AI 开发环境的木马病毒，伪装系统服务挖矿",
                  "summary": "12月28日消息，国家计算机病毒应急处理中心近日在我国境内发现针对 Windows 平台人工智能开发环境的木马病毒，该病毒伪装成系统服务长期驻留后台，利用本机 CPU 和 GPU 算力恶意「挖矿」，并意图窃取用户的人工智能编程助手及浏览器中存储的登录凭据，可能造成敏感信息泄露和经济损失。",
                  "link": "https://www.chinanews.com.cn/gn/2026/12-28/10755870.shtml",
                  "tags": [
                    "网络安全",
                    "木马",
                    "AI安全"
                  ],
                  "source": "中新网",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "AI 黑客攻击金融业",
              "news": [
                {
                  "title": "内地金融业首次被 AI 黑客攻击，银行紧急通知拔 U 盾",
                  "summary": "12月28日消息，近期多家媒体报道，50 多家第三方支付机构银企直联业务端口遭到黑客借助 AI 工具发起的入侵，个别企业账户资金被盗划数百万元，最近一波攻击发生在 12 月 24 日夜间。这是 2026 年 9 月末以来黑客借助 AI 密集攻击全球金融系统潮的首个中国内地案例，金融监管机构随即发出风险提示。",
                  "link": "http://finance.sina.com.cn/roll/2026-12-28/doc-inkfshhf4639954.shtml",
                  "tags": [
                    "金融安全",
                    "AI攻击",
                    "网络安全"
                  ],
                  "source": "新浪财经",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "南京词元券",
              "news": [
                {
                  "title": "南京启动首批词元券兑付，单主体最高补贴 500 万元",
                  "summary": "12月28日消息，南京市启动 2026—2027 年首批词元券兑付，符合条件的 AI 企业、制造业企业、高校院所等可通过南京城市算力网平台申报。选择模型调用补贴的，政策期内最多可报销累计实付费用的 50%，上限 500 万元。首批补贴今年 7 月 1 日至 10 月 31 日实际发生的费用。",
                  "link": "https://cj.sina.com.cn/articles/view/1826017320/6cd6d0280400213sz",
                  "tags": [
                    "算力补贴",
                    "词元券",
                    "AI政策"
                  ],
                  "source": "新浪财经",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "国产模型调用量",
              "news": [
                {
                  "title": "中国大模型 OpenRouter 调用量连续 35 周超美国模型",
                  "summary": "12月28日消息，据第一财经统计，12 月 21 日至 27 日中国大模型在 API 聚合平台 OpenRouter 上的词元调用量连续第 35 周超过美国模型。其中 DeepSeek V4.1 Flash 三个版本合计消耗 157.5 万亿 Token，占全平台 56.3%。当周排名前十的模型中，国产模型占六席并包揽前四，腾讯混元 Hy4.1 flash 首次上榜即排第三。",
                  "link": "https://cj.sina.com.cn/articles/view/1642634100/61e89b7404001ul1r",
                  "tags": [
                    "OpenRouter",
                    "国产模型",
                    "调用量"
                  ],
                  "source": "新浪财经",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "日本年度词汇",
              "news": [
                {
                  "title": "日本 2026 年度词汇揭晓，意为「被 AI 淘汰」的俚语登顶",
                  "summary": "12月29日消息，三省堂公布 2026 年日本年度词汇，意为被 AI 取代、抢走饭碗的网络俚语「ギュられる」（Gyurareru）当选。该词反映 AI 对就业的冲击正成为日本社会关注焦点，同时公布的还有实体 AI 等相关候选词。",
                  "link": "https://tech.ifeng.com/c/8zDYZn5IuG9",
                  "tags": [
                    "年度词汇",
                    "AI就业",
                    "日本"
                  ],
                  "source": "凤凰网",
                  "time": "12月29日消息"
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
        },
        {
          "name": "OpenRouter",
          "date": "2026-12-29",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "121T tokens",
              "change": "↓8%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "26.9T tokens",
              "change": "↓32%"
            },
            {
              "model": "Hy4.1 flash",
              "score": "21.6T tokens",
              "change": "—"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "9.56T tokens",
              "change": "↓17%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.32T tokens",
              "change": "↓10%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "6.5T tokens",
              "change": "↓16%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "5.93T tokens",
              "change": "↑6%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "5.82T tokens",
              "change": "↑24%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "4.21T tokens",
              "change": "↓48%"
            },
            {
              "model": "MiniMax M4",
              "score": "3.55T tokens",
              "change": "↑105%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.32T tokens",
              "change": "↓22%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "3.21T tokens",
              "change": "↑77%"
            },
            {
              "model": "Decider V1.3 (free)",
              "score": "3.04T tokens",
              "change": "↑222%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "2.75T tokens",
              "change": "↓16%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "2.74T tokens",
              "change": "↓16%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.5T tokens",
              "change": "↓16%"
            },
            {
              "model": "Jev 1.13",
              "score": "2.37T tokens",
              "change": "↓35%"
            },
            {
              "model": "Qwen4 35B A3B",
              "score": "2.16T tokens",
              "change": "↓4%"
            },
            {
              "model": "Kimi K3.2 Flash",
              "score": "2.16T tokens",
              "change": "—"
            },
            {
              "model": "Jev 1.16",
              "score": "2.05T tokens",
              "change": "↑91%"
            }
          ]
        }
      ]
    }
  }
}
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
