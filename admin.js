const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';
const API_ENDPOINT_STORAGE = 'chatbot-api-endpoint';
const API_KEY_STORAGE = 'chatbot-api-key';
const API_PROVIDER_STORAGE = 'chatbot-api-provider';
const API_MODEL_STORAGE = 'chatbot-api-model';
const API_PROXY_STORAGE = 'chatbot-api-proxy';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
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
