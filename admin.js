const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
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
function loadAPIConfig() {
    var provider = document.getElementById('admin-api-provider');
    var endpoint = document.getElementById('admin-api-endpoint');
    var model = document.getElementById('admin-api-model');
    var key = document.getElementById('admin-api-key');
    var proxy = document.getElementById('admin-api-proxy');

    var savedProvider = localStorage.getItem(API_PROVIDER_STORAGE) || 'openai';
    if (provider) provider.value = savedProvider;
    if (endpoint) endpoint.value = localStorage.getItem(API_ENDPOINT_STORAGE) || '';
    if (model) model.value = localStorage.getItem(API_MODEL_STORAGE) || '';
    if (key) key.value = localStorage.getItem(API_KEY_STORAGE) || '';
    if (proxy) proxy.value = localStorage.getItem(API_PROXY_STORAGE) || '';

    // 自动填充（元素已删除则跳过）
    if (endpoint && model && (!endpoint.value || !model.value)) {
        fillProviderDefaults(savedProvider);
    }
    updateAPIStatus();
}

function fillProviderDefaults(provider) {
    var cfg = PROVIDERS[provider];
    if (!cfg) return;
    var endpoint = document.getElementById('admin-api-endpoint');
    var model = document.getElementById('admin-api-model');
    if (endpoint && !endpoint.value) endpoint.value = cfg.endpoint;
    if (model && !model.value) model.value = cfg.model;
}

function saveAPIConfig() {
    var provider = document.getElementById('admin-api-provider').value;
    var endpoint = document.getElementById('admin-api-endpoint').value.trim();
    var model = document.getElementById('admin-api-model').value.trim();
    var key = document.getElementById('admin-api-key').value.trim();
    var proxy = document.getElementById('admin-api-proxy').value.trim();

    localStorage.setItem(API_PROVIDER_STORAGE, provider);
    localStorage.setItem(API_ENDPOINT_STORAGE, endpoint);
    localStorage.setItem(API_MODEL_STORAGE, model);
    localStorage.setItem(API_KEY_STORAGE, key);
    localStorage.setItem(API_PROXY_STORAGE, proxy);

    updateAPIStatus();
    showToast('蘑菇助手 API 配置已保存 🍄');
}

function clearAPIConfig() {
    localStorage.removeItem(API_PROVIDER_STORAGE);
    localStorage.removeItem(API_ENDPOINT_STORAGE);
    localStorage.removeItem(API_MODEL_STORAGE);
    localStorage.removeItem(API_KEY_STORAGE);
    localStorage.removeItem(API_PROXY_STORAGE);

    document.getElementById('admin-api-key').value = '';
    document.getElementById('admin-api-endpoint').value = '';
    document.getElementById('admin-api-model').value = '';
    document.getElementById('admin-api-provider').value = 'openai';
    document.getElementById('admin-api-proxy').value = '';

    updateAPIStatus();
    showToast('API 配置已清除，蘑菇助手将使用本地搜索');
}

function updateAPIStatus() {
    var status = document.getElementById('admin-api-status');
    if (!status) return;
    var key = localStorage.getItem(API_KEY_STORAGE);
    if (key) {
        status.textContent = '✅ 已配置，蘑菇助手使用 AI 问答模式';
        status.style.color = '#4a9a6a';
    } else {
        status.textContent = '⚠️ 未配置 API Key，使用本地搜索模式';
        status.style.color = '#c09060';
    }
}

// 在 DOMContentLoaded 中初始化 API 配置
document.addEventListener('DOMContentLoaded', function() {
    loadAPIConfig();

    var providerEl = document.getElementById('admin-api-provider');
    if (providerEl) {
        providerEl.addEventListener('change', function() {
            fillProviderDefaults(this.value);
        });
    }

    var saveBtn = document.getElementById('admin-api-save-btn');
    if (saveBtn) saveBtn.addEventListener('click', saveAPIConfig);

    var clearBtn = document.getElementById('admin-api-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', clearAPIConfig);

    // GitHub 同步配置初始化
    var ghConfig = getGithubConfig();
    var ghTokenEl = document.getElementById('github-token');
    var ghOwnerEl = document.getElementById('github-owner');
    var ghRepoEl = document.getElementById('github-repo');
    var ghStatus = document.getElementById('github-status');
    if (ghTokenEl) {
        if (ghConfig.token) {
            ghTokenEl.placeholder = '已配置（不显示已保存的 Token）';
            ghTokenEl.style.borderColor = '#10A37F';
            if (ghStatus) { ghStatus.textContent = '✅ 已配置，保存数据时将自动同步到云端'; ghStatus.style.color = '#10A37F'; }
        } else {
            ghTokenEl.placeholder = '请输入 github_pat_...';
            ghTokenEl.style.borderColor = '#CF0A2C';
            if (ghStatus) { ghStatus.textContent = '⚠️ 未配置，请粘贴 Token 后点击「保存 Token」'; ghStatus.style.color = '#CF0A2C'; }
        }
    }
    if (ghOwnerEl) ghOwnerEl.value = ghConfig.owner;
    if (ghRepoEl) ghRepoEl.value = ghConfig.repo;

    var clearCacheBtn = document.getElementById('clear-cache-btn');
    if (clearCacheBtn) clearCacheBtn.addEventListener('click', function() {
        localStorage.removeItem('ai-news-data');
        localStorage.removeItem('ai-news-last-update');
        showToast('本地缓存已清除，即将刷新加载最新云端数据');
        setTimeout(function() { location.reload(); }, 500);
    });

    var ghSaveBtn = document.getElementById('github-save-btn');
    if (ghSaveBtn) ghSaveBtn.addEventListener('click', saveGithubConfig);

    var ghTestBtn = document.getElementById('github-test-btn');
    if (ghTestBtn) ghTestBtn.addEventListener('click', async function() {
        var statusEl = document.getElementById('github-status');
        var config = getGithubConfig();
        if (!config.token) {
            if (statusEl) { statusEl.textContent = '请先输入 Token'; statusEl.style.color = '#CF0A2C'; }
            return;
        }
        if (statusEl) { statusEl.textContent = '测试中...'; statusEl.style.color = ''; }
        try {
            var resp = await fetch('https://api.github.com/repos/' + config.owner + '/' + config.repo, {
                headers: { 'Authorization': 'Bearer ' + config.token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }
            });
            if (resp.ok) {
                if (statusEl) { statusEl.textContent = '连接成功 ✅'; statusEl.style.color = '#10A37F'; }
            } else {
                var e = await resp.json();
                if (statusEl) { statusEl.textContent = '连接失败: ' + e.message; statusEl.style.color = '#CF0A2C'; }
            }
        } catch(e) {
            if (statusEl) { statusEl.textContent = '网络错误: ' + e.message; statusEl.style.color = '#CF0A2C'; }
        }
    });
});

// ==================== GitHub 同步 ====================
const GITHUB_TOKEN_KEY = 'ai-news-github-token';
const GITHUB_OWNER_KEY = 'ai-news-github-owner';
const GITHUB_REPO_KEY = 'ai-news-github-repo';

// UTF-8 编解码：GitHub API 的 base64 content 是 UTF-8 字节，不能直接用 atob/btoa
function utf8ToBase64(str) {
    var bytes = new TextEncoder().encode(str);
    var binary = '';
    for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
}

function base64ToUtf8(b64) {
    var binary = atob(b64);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
}

function getGithubConfig() {
    return {
        token: localStorage.getItem(GITHUB_TOKEN_KEY) || '',
        owner: localStorage.getItem(GITHUB_OWNER_KEY) || 'Pepper0210879',
        repo: localStorage.getItem(GITHUB_REPO_KEY) || 'AI-'
    };
}

function saveGithubConfig() {
    var tokenInput = document.getElementById('github-token');
    var ownerInput = document.getElementById('github-owner');
    var repoInput = document.getElementById('github-repo');
    var token = tokenInput ? tokenInput.value.trim() : '';
    if (token) localStorage.setItem(GITHUB_TOKEN_KEY, token);
    if (ownerInput) localStorage.setItem(GITHUB_OWNER_KEY, ownerInput.value.trim());
    if (repoInput) localStorage.setItem(GITHUB_REPO_KEY, repoInput.value.trim());
    var status = document.getElementById('github-status');
    if (tokenInput) { tokenInput.style.borderColor = '#10A37F'; tokenInput.placeholder = '已配置（不显示已保存的 Token）'; }
    if (status) { status.textContent = '✅ Token 已保存，同步已就绪'; status.style.color = '#10A37F'; }
}

function toggleGithubToken() {
    var input = document.getElementById('github-token');
    if (input) input.type = input.type === 'password' ? 'text' : 'password';
}

async function syncToGitHub(changes) {
    var config = getGithubConfig();
    if (!config.token) { console.log('[GitHub] 未配置 Token，跳过同步'); return false; }

    var status = document.getElementById('github-status');
    if (status) { status.textContent = '同步中...'; status.style.color = ''; }

    try {
        // 将 data.json 转为 data.js 格式
        var dataJsContent = 'window.__RAW_DATA = ' + JSON.stringify(editingData, null, 2) + ';';
        var contentBase64 = utf8ToBase64(dataJsContent);

        var apiUrl = 'https://api.github.com/repos/' + config.owner + '/' + config.repo + '/contents/data.js';
        var headers = {
            'Authorization': 'Bearer ' + config.token,
            'Accept': 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28'
        };

        // 1. 获取当前 data.js 的 SHA
        var getResp = await fetch(apiUrl, { headers: headers });
        var sha = null;
        if (getResp.ok) {
            var fileInfo = await getResp.json();
            sha = fileInfo.sha;
        }

        // 2. 构建 commit message（含操作人和变更摘要）
        var op = window._operator || {};
        var opName = op.name || '未知';
        var changeSummary = (changes && changes.length > 0) ? changes.slice(0, 5).join('; ') : '无实质性变更';
        if (changes && changes.length > 5) changeSummary += ' 等' + changes.length + '处';
        var commitMsg = 'admin: ' + opName + ' 编辑 (' + editingData.date + ')\n\n' + changeSummary;

        var body = {
            message: commitMsg,
            content: contentBase64,
            branch: 'main'
        };
        if (sha) body.sha = sha;

        var putResp = await fetch(apiUrl, {
            method: 'PUT',
            headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
            body: JSON.stringify(body)
        });

        if (!putResp.ok) {
            var err = await putResp.json();
            throw new Error(err.message || '未知错误');
        }

        // 3. 同步审计日志到 audit-log.json
        var auditLog = JSON.parse(localStorage.getItem('ai-news-audit-log') || '[]');
        try {
            var auditUrl = 'https://api.github.com/repos/' + config.owner + '/' + config.repo + '/contents/audit-log.json';
            var auditGetResp = await fetch(auditUrl, { headers: headers });
            if (auditGetResp.ok) {
                var auditFileInfo = await auditGetResp.json();
                var remoteAudit = JSON.parse(base64ToUtf8(auditFileInfo.content));
                var remoteSha = auditFileInfo.sha;
                var existingTimes = new Set(remoteAudit.map(function(e) { return e.time; }));
                auditLog.forEach(function(e) {
                    if (!existingTimes.has(e.time)) remoteAudit.unshift(e);
                });
                auditLog = remoteAudit.slice(0, 100);
                var auditContent = utf8ToBase64(JSON.stringify(auditLog, null, 2));
                await fetch(auditUrl, {
                    method: 'PUT',
                    headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
                    body: JSON.stringify({ message: 'audit: ' + opName + ' 操作记录', content: auditContent, branch: 'main', sha: remoteSha })
                });
            } else {
                var auditContent = utf8ToBase64(JSON.stringify(auditLog, null, 2));
                await fetch(auditUrl, {
                    method: 'PUT',
                    headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
                    body: JSON.stringify({ message: 'audit: 初始化审计日志', content: auditContent, branch: 'main' })
                });
            }
            localStorage.setItem('ai-news-audit-log', JSON.stringify(auditLog));
        } catch (auditErr) {
            console.warn('[GitHub] 审计日志同步失败（数据已同步）:', auditErr.message);
        }

        if (status) { status.textContent = '已同步到云端 ✅（1-2 分钟后生效）'; status.style.color = '#10A37F'; }
        console.log('[GitHub] 同步成功（数据 + 审计日志）');
        return true;
    } catch (e) {
        console.error('[GitHub] 同步失败:', e);
        if (status) { status.textContent = '同步失败 ⚠️ ' + e.message; status.style.color = '#CF0A2C'; }
        return false;
    }
}

// ==================== 工具 ====================
function esc(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}
