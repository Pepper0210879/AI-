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
  "date": "2026-12-15",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 推出 Skydive：语音操控 ChatGPT 操作 Mac",
              "summary": "OpenAI 在 Mac 版 ChatGPT 推出新功能 Skydive，用户可说或打字下达指令，让它打开应用、点击、输入，也能随时接手操作。Skydive 持续接收桌面实时视频，操作途中可见屏幕变化。据 OpenAI 测试，同样使用 GPT-6.1 Terra，在 OSWorld 2.1 中完成任务用时从约 11 分钟缩短至约 2 分钟。首批向全球 Business Premium 用户及欧洲经济区、英国和瑞士以外的 Pro 用户开放。",
              "link": "https://tech.ifeng.com/c/8yrorHhJkXK",
              "tags": [
                "桌面操作",
                "Agent"
              ],
              "source": "凤凰网",
              "time": "12月15日"
            },
            {
              "title": "OpenAI 整合 ChatGPT 聊天与 Work 工作模式",
              "summary": "OpenAI 将 ChatGPT 原有的聊天与 Work 工作模式整合到统一界面，自动适配推理等级，Plus、Pro 等套餐用户将率先体验。整合后 ChatGPT 与 Codex 共享使用额度，纯文字即时聊天仍保持不限量。",
              "link": "https://finance.sina.cn/stock/jdts/2026-12-15/detail-inkeermr4345561.d.html",
              "tags": [
                "产品更新"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "曝 ChatGPT 负责人离职 OpenAI 转投 Anthropic",
              "summary": "据量子位等媒体报道，OpenAI ChatGPT 产品负责人（产品「一号位」）离职，被曝转投竞争对手 Anthropic。作为 OpenAI 核心产品线的负责人，其去留引发外界对 OpenAI 与 Anthropic 之间人才竞争格局的关注。",
              "link": "https://iot.ofweek.com/2026-12/ART-132214-12005-30716466.html",
              "tags": [
                "人事变动"
              ],
              "source": "OFweek",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "阿莫代伊：Anthropic 尚无危险到不能发布的模型",
              "summary": "当地时间12月13日，Anthropic CEO 达里奥·阿莫代伊在接受 CBS《60分钟》采访时表示，公司目前没有认为危险性或不可预测性高到无法发布的模型。他不赞成用单一百分比衡量 AI 风险，认为开发者和行业应一步步评估模型能力与行为。采访播出 24 小时后，Anthropic 发布了未公开 Model 7 的评估报告。",
              "link": "http://finance.sina.com.cn/stock/hkstock/ggscyd/2026-12-14/doc-inkeannk4031969.shtml",
              "tags": [
                "AI安全"
              ],
              "source": "新浪财经",
              "time": "当地时间12月13日"
            },
            {
              "title": "Claude 新增个性化桌面小组件生成功能",
              "summary": "Anthropic 旗下 Claude 新增个性化小组件生成功能，可根据用户自然语言指令，为手机或平板主屏幕创建定期更新内容的小组件，安卓和苹果设备均可用。小组件每隔 15 至 60 分钟刷新一次，面向 Pro、Max 和 Ultra 用户开放测试。",
              "link": "https://www.ithome.com/1/041/875.htm",
              "tags": [
                "桌面小组件"
              ],
              "source": "IT之家",
              "time": "12月15日"
            },
            {
              "title": "Anthropic 调查近 50 万用户：安全与可及性为主要诉求",
              "summary": "Anthropic 公布一项覆盖 490074 名 Claude 及 Claude Code 用户的调查，询问 AI 对生活的影响及用户希望公司作出的改变。32% 受访者希望更安全地推进 AI 开发，27% 希望提高 AI 的可及性，成为最集中的两类诉求。调查也显示软件及信息技术从业者自述获益比例相对较低。",
              "link": "https://www.pingwest.com/w/320597",
              "tags": [
                "用户调研"
              ],
              "source": "品玩",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌 Gemini Live 挂断后仍可继续处理任务",
              "summary": "Google 宣布升级移动端 Gemini Live，用户可举起手机拍摄物品让 Gemini 整理清单到 Google 表格，即使挂断通话或锁屏，Gemini 也能继续处理并在完成后发通知。新版面向已提供服务地区的 Android 和 iOS 用户免费推送，覆盖 70 多种语言。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d02804001fnbe",
              "tags": [
                "语音助手"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "谷歌发布 Gemini Agent：能打电话买东西",
              "summary": "谷歌发布全新 AI 智能体 Gemini Agent，驻留专属标签页，打通 Gmail、日历、云端硬盘，可调研商品、下单、致电商家，还能锁屏后台干活。目前面向美国、加拿大、澳大利亚和韩国符合条件的用户免费开放，计划明年登陆更多市场。",
              "link": "https://www.ithome.com/1/041/827.htm",
              "tags": [
                "智能体"
              ],
              "source": "IT之家",
              "time": "12月15日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX Starbase 超算园区场地清理完成",
              "summary": "SpaceX 宣布 Starbase 超算园区场地清理完成，该园区规划投资超 240 亿美元，自建燃气发电、不依赖公共电网。这块曾被非法倾倒数十年的土地已清出约 817 吨废弃物，建成后预计提供 500 多个长期岗位。",
              "link": "https://www.donews.com/news/detail/8/6799978.html",
              "tags": [
                "算力基础设施"
              ],
              "source": "DoNews",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": []
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "英国 CMA 要求 Meta 向第三方 AI 开放 WhatsApp",
              "summary": "英国竞争与市场管理局（CMA）发布临时措施，要求 Meta 向第三方 AI 智能体开放 WhatsApp，理由是其可能滥用支配地位、阻止第三方人工智能助手通过 WhatsApp 与用户互动。此举被视为监管机构推动大平台 AI 开放互操作的最新动作。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020ico",
              "tags": [
                "监管"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "曝 Meta 拟扫描 2000 万册图书训练 AI",
              "summary": "据美媒 Politico 当地时间14日报道，针对 Meta 的版权诉讼披露的内部文件显示，Meta 一度计划在数月内购入并扫描多达 2000 万册图书，用于训练 AI，该行动名为「Vellum 项目」。相关披露再度引发业界对训练数据版权来源的争议。",
              "link": "https://tech.ifeng.com/c/8yrr8Jt6Q07",
              "tags": [
                "版权",
                "AI训练"
              ],
              "source": "凤凰网",
              "time": "当地时间12月14日"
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
              "title": "阿里云百炼扩大 DeepSeek 模型闲时优惠",
              "summary": "阿里云宣布自北京时间12月18日零时起，调整百炼平台上四款 DeepSeek 模型的计费时段，忙时与闲时单价保持不变。调整后仅工作日 9-12 时、14-18 时按忙时计费，午间两小时、整个周末和法定节假日均按闲时计费，涉及 deepseek-v4.1-flash 等四款模型。",
              "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-14/doc-inkeawzz1692735.shtml",
              "tags": [
                "计费调整"
              ],
              "source": "新浪财经",
              "time": "12月14日"
            },
            {
              "title": "千问办公「应用」上线，首批上架 20 余款 SaaS",
              "summary": "千问办公客户端上线「应用」功能，首批接入美图设计室、得理法律 AI 等 20 余款软件，用户可在千问办公内直接操作这些软件的表单和看板。同日上线的千问办公生态开放平台还提供 Agent SDK，企业可将千问办公的对话和任务执行能力接入自有软件。",
              "link": "https://www.tmtpost.com/nictation/8239620.html",
              "tags": [
                "办公应用"
              ],
              "source": "钛媒体",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节发布 3D 生成大模型 Seed3D 3.0",
              "summary": "字节跳动发布新一代 3D 生成大模型 Seed3D 3.0，相比上一代在几何与纹理材质表现上更精细，支持最高 4K 几何分辨率和 8K 纹理分辨率。新模型针对实际工作流增强生成可控性，新增多视图参考生成和部件级精修能力，可单独调整模型中某个零件的形状与表面细节。",
              "link": "https://www.ithome.com/1/041/766.htm",
              "tags": [
                "3D生成"
              ],
              "source": "IT之家",
              "time": "12月14日"
            },
            {
              "title": "豆包手机助手下线系统级智能体服务",
              "summary": "豆包手机助手团队发布公告，因功能调整，于12月14日22时正式下线系统级智能体服务，包括图形界面智能体等功能，涉及努比亚 M153 和 NaviX Ultra 两款机型。两款手机上的豆包 App、语音助手仍可正常使用，已购用户可按机型申请随身 WiFi、会员等补偿。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34696133",
              "tags": [
                "智能体"
              ],
              "source": "澎湃新闻",
              "time": "12月14日"
            },
            {
              "title": "豆包工作上线 Seed 2.2 Preview 模型",
              "summary": "豆包工作宣布上线全新模型 Seed 2.2 Preview，新增音频输入能力，多模态理解能力进一步增强。新模型可更全面处理文本、图像与音频等多模态信息，面向豆包工作用户开放。",
              "link": "https://finance.sina.cn/7x24/2026-12-14/detail-inkeawzz1755669.d.html",
              "tags": [
                "多模态"
              ],
              "source": "新浪财经",
              "time": "12月14日"
            },
            {
              "title": "豆包海外版 Dola 接入 Lark 上线企业办公",
              "summary": "豆包工作宣布海外版 Dola 上线企业办公功能，面向中国大陆和美国以外的 200 多个国家和地区。企业用户可直接在 Lark 中使用，也可用 Lark 账号登录 Dola 独立应用，开会时可将发言实时转文字并同步翻译，首批支持中、英、日、韩等十余种语言。",
              "link": "https://m.nbd.com.cn/articles/2026-12-14/4677772.html",
              "tags": [
                "海外办公"
              ],
              "source": "每日经济新闻",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 发布 V4.1 Flash-1214，昇腾参与联合训练",
              "summary": "12月14日，DeepSeek 发布 V4.1 Flash-1214 版本，由英伟达 GPU 和华为昇腾 950DT 联合训练，网页端、App 和 API 已同步切换到新版，API 调用方式和价格不变。新模型重点强化 Agent 能力，接入 DeepSeek Harness、Codex 等框架后，可读取屏幕、操作电脑、并行调用工具完成多步骤复杂任务。",
              "link": "https://www.yicai.com/news/103481871.html",
              "tags": [
                "模型发布",
                "Agent"
              ],
              "source": "第一财经",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "微信上线方言转文字，覆盖 171 个城市",
              "summary": "微信推出「可方言转文字」新能力，长辈用最熟悉的方言发语音，也可一键转成文字。目前支持西南官话、闽方言、湘方言、粤方言、客家官话等 14 类方言，覆盖浙江、安徽、福建等 24 个省级行政区内的 171 个城市或地区，并仍在持续迭代。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34695344",
              "tags": [
                "语音识别"
              ],
              "source": "澎湃新闻",
              "time": "12月14日"
            },
            {
              "title": "腾讯混元发布语音识别模型 Hy ASR 3.0",
              "summary": "腾讯混元发布语音识别模型 Hy ASR 3.0，支持官话、粤语、闽语、吴语等 9 大汉语方言区的方言识别。新模型可根据上下文语境辨词，如结合后文解释区分「白鹿」与「白鹭」，并灰度开放两档热词增强选项，减少人名、产品型号等特定词汇的漏识别。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020hrg",
              "tags": [
                "语音识别"
              ],
              "source": "新浪财经",
              "time": "12月14日"
            },
            {
              "title": "腾讯 CodeBuddy 更名 WorkBuddy Code 并推 5.0",
              "summary": "腾讯云宣布旗下 AI 编程工具 CodeBuddy 于12月15日更名为 WorkBuddy Code，并同步推出 5.0 版。新版升级 AI 研发工作台，改进长任务执行的稳定性、人机协作和自动化验证功能，产品团队将于 15 日 19 时直播演示用新版从零搭建小应用。",
              "link": "https://www.techweb.com.cn/it/2026-12-14/2981321.shtml",
              "tags": [
                "AI编程"
              ],
              "source": "TechWeb",
              "time": "12月14日"
            },
            {
              "title": "腾讯 WorkBuddy 开放平台上线应用分享能力",
              "summary": "腾讯 WorkBuddy 开放平台上线第三方应用分享能力，支持 Windows、macOS、iOS、Android 和鸿蒙系统。用户可将第三方应用的内容分享进 AI 会话，让文件和网页直接进入对话，进一步丰富 WorkBuddy 的应用生态。",
              "link": "http://www.xinhuanet.com/tech/20261214/b0c3fcff58784b048b84b7a231314271/c.html",
              "tags": [
                "开放平台"
              ],
              "source": "新华网",
              "time": "12月14日"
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
          "news": []
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "DeepSeek 携手华为开发评测集，昇腾效率暴涨 3.57 倍",
              "summary": "据深度求索（DeepSeek）12月14日公告，公司首次明确在英伟达和华为加速卡上联合训练 DeepSeek-V4.1-Flash-1214 模型，并携手华为开发评测集。相关测试显示，昇腾平台在评测集上的效率暴涨 3.57 倍，进一步验证国产算力在大模型训练中的可用性。",
              "link": "https://www.ithome.com/1/041/933.htm",
              "tags": [
                "昇腾",
                "算力"
              ],
              "source": "IT之家",
              "time": "12月15日"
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
              "title": "苹果",
              "news": [
                {
                  "title": "苹果 Apple 智能正式登陆中国，Siri 接入阿里千问",
                  "summary": "12月15日，苹果正式推送 iOS 27.3、iPadOS 27.3 和 macOS 27.3 系统更新，面向中国用户开放首批 Apple 智能功能，包括实时翻译、写作工具、视觉智能、照片消除等。苹果同时宣布与阿里巴巴达成合作，在 Siri、写作工具及视觉智能中集成千问，用户可通过千问账户或 Apple 登录使用。本次更新暂不包含 Siri AI 等下一代功能。",
                  "link": "https://www.ithome.com/1/041/820.htm",
                  "tags": [
                    "端侧AI"
                  ],
                  "source": "IT之家",
                  "time": "12月15日"
                },
                {
                  "title": "苹果 CEO 特努斯：否认苹果在 AI 领域被动",
                  "summary": "苹果 CEO 特努斯在柏林受访时透露，自己每天多次用 Siri AI 查找手机内容，还靠它解决了酒店咖啡机操作难题。他强调苹果并非 AI 被动者，作为产品公司更聚焦 AI 应用与体验，同时坦言 AI 可被用于查找软件漏洞，因此高度重视用户隐私安全。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020hw9",
                  "tags": [
                    "AI战略"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "快手",
              "news": [
                {
                  "title": "可灵发布 Kling 4.5 Preview，单次可生成 45 秒视频",
                  "summary": "快手旗下可灵 AI 发布新一代视频生成模型 Kling 4.5 Preview，面向会员开放体验并向部分企业客户及开发者开放 API。新模型单次最长可生成 45 秒视频，支持输入长达 16000 Token 提示词，新增「样片模式」可先生成 480p 验证创意再生成 1080p 正片，并支持法语、泰语等 18 种语言及多种方言口音。",
                  "link": "https://www.ithome.com/1/041/808.htm",
                  "tags": [
                    "视频生成"
                  ],
                  "source": "IT之家",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "商汤",
              "news": [
                {
                  "title": "商汤发布 SenseNova 6.9 Flash 多模态模型",
                  "summary": "商汤推出多模态模型日日新 SenseNova 6.9 Flash，其 Code2Video 功能可让用户仅描述故事，模型即安排脚本与运镜、用代码生成动画画面，并支持逐镜头修改。商汤视频创作平台 Seko 已接入该模型，内测中的 3D 导演台可把剧本动作描述转为三维白模动画。",
                  "link": "https://post.smzdm.com/p/ae6oo87k/",
                  "tags": [
                    "多模态",
                    "视频生成"
                  ],
                  "source": "什么值得买",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "美团",
              "news": [
                {
                  "title": "美团 Tabbit 浏览器定名「页问」接入 Codex CLI",
                  "summary": "美团旗下 Tabbit 浏览器发布 2.0 版，正式启用中文名「页问」。新版加入基于 Codex CLI 的本地任务模式，用户可指定电脑里的一个文件夹作为工作目录，让 AI 处理本地文件，例如把直播回放按商品编号剪辑成视频。文件修改限定在用户授权目录内，先向专业版会员开放。",
                  "link": "https://finance.sina.cn/stock/jdts/2026-12-15/detail-inkeermr4428272.d.html",
                  "tags": [
                    "浏览器",
                    "Agent"
                  ],
                  "source": "新浪财经",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软医疗 AI 语音模型成本暴降 83%",
                  "summary": "微软宣布医疗领域调优版 MAI Transcribe 已在全球 Dragon Copilot 中承担 100% 医患对话转录任务，每月处理超 1000 万次临床就诊场景，支持 59 种语言。相比此前方案，其成本暴降 83%、术语准确度飙升 20%，在多项公开医疗语音基准测试中取得领先。",
                  "link": "https://stock.10jqka.com.cn/usstock/20261215/c682874976.shtml",
                  "tags": [
                    "医疗AI",
                    "语音"
                  ],
                  "source": "同花顺",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "海光",
              "news": [
                {
                  "title": "海光发布新一代 DCU 深算四号，已送样",
                  "summary": "海光信息发布自主研发的新一代深度计算处理器（DCU）产品「深算四号（DCU-4G）」，目前处于客户送样及生态适配阶段。该产品面向大规模参数的模型训练及高并发云端推理场景，是国产 AI 算力芯片的重要进展。",
                  "link": "https://wap.cj.sina.cn/7x24/5278638",
                  "tags": [
                    "AI芯片"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "特斯拉 FSD 订阅地区名单新增中国",
                  "summary": "12月14日，特斯拉官网显示，特斯拉 FSD（完全自动驾驶）监督版已开放订阅的地区名单中已包含中国。不过目前特斯拉中国官网尚未出现相关订阅页面，特斯拉中国官方客服回应称国内暂未收到相关通知，若有新政策发布会另行通知。",
                  "link": "https://www.ithome.com/1/041/548.htm",
                  "tags": [
                    "自动驾驶"
                  ],
                  "source": "IT之家",
                  "time": "12月14日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "法拉第未来",
              "news": [
                {
                  "title": "法拉第未来退出整车制造，转向机器人 AI",
                  "summary": "法拉第未来宣布董事会已批准整体出售汽车业务及相关资产的计划，退出整车制造，拟出售 FF 91、FX Super One 相关技术平台、生产设施及 600 多项知识产权。创始人贾跃亭在投资者周报中称辜负了投资人信任，公司接下来将聚焦机器人产业链的 AI 技术、AI 视舱应用和物理 AI 投资。",
                  "link": "https://auto.gasgoo.com/news/202612/14I70480974C601.shtml",
                  "tags": [
                    "具身智能"
                  ],
                  "source": "盖世汽车",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "北京亦庄",
              "news": [
                {
                  "title": "北京亦庄人形机器人半马启动报名",
                  "summary": "2027 北京亦庄人形机器人半程马拉松于 12月14日启动报名，比赛定于明年 4月18日举行。竞速组要求机器人自己完成感知、决策和执行，赛队不能遥控、不能中途更换备用机器人，须由同一台机器人跑完 21.0975 公里。赛事还增设风采展示组，供尚不能自主完赛的机器人参加。",
                  "link": "https://www.beijing.gov.cn/fuwu/lqfw/gggs/202612/t20261215_4992755.html",
                  "tags": [
                    "人形机器人"
                  ],
                  "source": "首都之窗",
                  "time": "12月14日"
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
              "title": "戴盟机器人",
              "news": [
                {
                  "title": "戴盟机器人再获数亿元战略融资，半年累计 10 亿",
                  "summary": "戴盟机器人宣布完成数亿元战略轮融资，投资方包括某光模块龙头、鲲鹏资本、湖南能源集团等产业资本，以及国信资本、天启资本等财务机构，老股东国中资本超额追投。包括本轮在内，戴盟机器人在 6 个月内累计融资达 10 亿元，刷新 2026 年机器人触觉赛道融资速度纪录。",
                  "link": "https://www.stcn.com/article/detail/4380158.html",
                  "tags": [
                    "触觉",
                    "融资"
                  ],
                  "source": "证券时报",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "微面科技",
              "news": [
                {
                  "title": "微面科技完成超亿元天使轮融资",
                  "summary": "微面科技完成超亿元天使轮融资，由蚂蚁集团、英诺天使基金领投，老股东顺为资本超额跟投。微面科技全栈自研面部基座模型 FacePhys VLM，可从普通摄像头视频中实时提取超过 120 项指标，覆盖心率、心率变异性、呼吸率、情绪维度及语音特征等。",
                  "link": "https://36kr.com/newsflashes/4111445181499139",
                  "tags": [
                    "面部识别",
                    "融资"
                  ],
                  "source": "36氪",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "百曜科技",
              "news": [
                {
                  "title": "百曜科技完成连续两轮融资",
                  "summary": "百曜科技宣布完成连续两轮融资，股东方包括华控基金、康君资本、零一创投、凯泰资本、齐济投资，公司半年内已相继完成四轮融资交割。资金将重点用于虚拟细胞底层算法创新、高通量数据产线建设，以及肿瘤、再生医学和抗衰老领域商业化落地。",
                  "link": "https://www.cnstock.com/commonDetail/842369",
                  "tags": [
                    "AI制药",
                    "融资"
                  ],
                  "source": "上海证券报",
                  "time": "12月14日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "韩国全民AI",
              "news": [
                {
                  "title": "韩国「全民 AI」上线，电话短信也能用",
                  "summary": "韩国科学技术信息通信部宣布推出「全民 AI」（大家的 AI），当地时间12月15日上午 10 时起，用户可通过 SK 电讯、韩国电信和 Kakao 三家公司的平台使用，搜索信息、预约或申请公共服务。除网页和手机应用外，用户还可通过电话、短信、电视和 KakaoTalk 使用，被视为韩国挑战 ChatGPT 等海外服务的本土替代方案。",
                  "link": "https://www.ithome.com/1/041/841.htm",
                  "tags": [
                    "全民AI"
                  ],
                  "source": "IT之家",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "OpenRouter 周榜",
              "news": [
                {
                  "title": "OpenRouter：中国模型调用量连续 33 周领先",
                  "summary": "OpenRouter 更新模型周调用量数据，12月7日至13日平台总调用量回升至 250 万亿 Token，环比增长约 6.4%。调用量前十的模型中，中国模型占据六席，合计 130.85 万亿 Token，连续第 33 周超过上榜美国模型。不过领先优势正在收窄，中国模型与美国模型调用量比例从约 6.4 倍降至约 3.4 倍。",
                  "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-14/doc-inkeahen4119879.shtml",
                  "tags": [
                    "榜单"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "千问修复旧手机",
              "news": [
                {
                  "title": "网友用千问修复 12 年前旧手机",
                  "summary": "据 cnBeta 报道，网友 motsanity 近日借助千问大模型，让自己 12 年前购买的 HTC One M8 恢复正常使用。他把升级系统、解决 Wi-Fi 故障的任务交给 AI，使用千问模型搭配 Hermes Agent，约 95% 的操作由 AI 完成，最终手机和 Wi-Fi 均恢复正常。",
                  "link": "https://www.21ic.com/a/1018870.html",
                  "tags": [
                    "Agent",
                    "应用案例"
                  ],
                  "source": "21ic",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "辛顿",
              "news": [
                {
                  "title": "辛顿：大型银行很可能被 AI 攻陷",
                  "summary": "「AI 教父」杰弗里·辛顿再次发出警告，称大型银行很有可能被 AI 攻陷，AI 驱动的攻击可能对金融体系构成威胁。他还透露已将个人存款分散至三家银行以降低风险，相关表态引发业界对 AI 安全与金融基础设施防护能力的关注。",
                  "link": "https://m.jrj.com.cn/madapter/24h/2026/12/14112159488760.shtml",
                  "tags": [
                    "AI安全"
                  ],
                  "source": "金融界",
                  "time": "12月14日"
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
          "date": "2026-12-14",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "86.1T tokens",
              "change": "↑11%"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "18.2T tokens",
              "change": "—"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "14.3T tokens",
              "change": "↑13%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12.4T tokens",
              "change": "↓4%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "11.2T tokens",
              "change": "↑14%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.63T tokens",
              "change": "↑16%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "8.31T tokens",
              "change": "↑67%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "7.1T tokens",
              "change": "↓17%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.14T tokens",
              "change": "↓11%"
            },
            {
              "model": "Amazon Ergo (amazon)",
              "score": "3.66T tokens",
              "change": "↑46%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.55T tokens",
              "change": "↓22%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.48T tokens",
              "change": "↑3%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.38T tokens",
              "change": "↓4%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.33T tokens",
              "change": "↑8%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.08T tokens",
              "change": "↓9%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "3.06T tokens",
              "change": "↑8%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.03T tokens",
              "change": "↑1%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.66T tokens",
              "change": "↑6%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "2.64T tokens",
              "change": "↓29%"
            },
            {
              "model": "Claude Fable 5.2 (anthropic)",
              "score": "2.2T tokens",
              "change": "↑82%"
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
