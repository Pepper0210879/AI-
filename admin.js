const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-01",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 呼吁放缓 AI 发展，提议为超级智能设能力上限",
              "summary": "12月1日消息，紧随 Anthropic 之后，OpenAI 奥特曼与布罗克曼发表博客，提议为超级智能设动态能力上限、统一安全标准，并自曝 9 月因安全事件暂停最强模型训练、付出竞争代价。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d0280200201ub",
              "tags": [
                "AI安全",
                "超级智能"
              ],
              "source": "新浪财经",
              "time": "12月1日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 发布格密码学论文，Claude 辅助发现",
              "summary": "当地时间11月30日，Anthropic 发布一批格密码学理论论文，相关成果由尚未公开的 Claude 模型辅助发现。研究提出的量子算法仅适用于远大于现实应用的密钥规模，无法对广泛部署的安全系统构成实际威胁。",
              "link": "https://c.m.163.com/news/a/LD2B5CA505198UNI.html",
              "tags": [
                "后量子密码",
                "格密码"
              ],
              "source": "网易",
              "time": "当地时间11月30日"
            },
            {
              "title": "Anthropic 主动推迟下一代模型预训练六周",
              "summary": "11月30日，Anthropic CEO 达里奥·阿莫迪发表长文，披露已将下一代前沿模型的预训练从 11 月推迟至明年 1 月、至少延后六周，以加强模型权重保护与对齐；他还提出为前沿模型设 60 至 90 天等待期等五项立法原则。",
              "link": "https://original.ifeng.com/c/8yUdrFYyF74",
              "tags": [
                "AI安全",
                "预训练"
              ],
              "source": "凤凰网",
              "time": "11月30日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌解绑搜索历史与 AI 训练，新设置数月内全球推送",
              "summary": "11月30日，谷歌为「搜索服务历史记录」增加 AI 训练设置，用户可继续保存活动记录，同时选择让此后的搜索、地图和购物活动不用于训练生成式 AI 模型，新开关将在数月内陆续向全球用户推出。",
              "link": "https://www.aibase.com/zh/news/32615",
              "tags": [
                "AI隐私",
                "数据治理"
              ],
              "source": "AIBase",
              "time": "11月30日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克将 Cursor 更名 Grok Build，整合 AI 编程产品",
              "summary": "11月30日，马斯克发布公告，宣布旗下 AI 编程产品 Cursor 与原有编程产品统一整合为「Grok Build」品牌，推出面向开发者和企业团队的全新 AI 编程平台，智能体窗口提速 3 倍，桌面版与终端版继续兼容第三方模型。",
              "link": "https://www.ithome.com/1/034/760.htm",
              "tags": [
                "AI编程",
                "Grok"
              ],
              "source": "IT之家",
              "time": "11月30日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "特朗普称黄仁勋将推出两款新芯片，性能碾压 Blackwell",
              "summary": "当地时间11月29日，特朗普再次公开表态支持黄仁勋，并透露在黄仁勋领导下，英伟达即将推出两款全新芯片，性能将大幅领先当前量产的 Blackwell 架构芯片，他称全球没有其他厂商能造出同规格产品。",
              "link": "http://finance.sina.com.cn/wm/2026-11-30/doc-inkanstk3551398.shtml",
              "tags": [
                "AI芯片",
                "Blackwell"
              ],
              "source": "新浪财经",
              "time": "当地时间11月29日"
            },
            {
              "title": "英伟达扩大出口管制合规计划，新设首席合规官",
              "summary": "11月30日，英伟达宣布扩大国家安全及出口管制合规计划，要求非美国新兴云服务商使用 Fleet Intelligence 工具核验 GPU 身份与位置，并新设首席合规官职位直接向 CEO 和董事会汇报，同时设立全球情报与国家安全风险评估团队。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d0280200201py",
              "tags": [
                "出口管制",
                "合规"
              ],
              "source": "新浪财经",
              "time": "11月30日"
            },
            {
              "title": "黄仁勋或缺席 GTC 大会，与国会听证撞期",
              "summary": "11月30日消息，英伟达 CEO 黄仁勋的国会听证日程与华盛顿 GTC 开发者大会罕见「撞期」，其 12 月 1 日主题演讲已改由副总裁 Ian Buck 担纲，黄仁勋还需在 12 月 3 日作为唯一证人出席参议院银行委员会公开听证。",
              "link": "https://c.m.163.com/news/a/LCT5J3KM05198NMR.html",
              "tags": [
                "GTC",
                "国会听证"
              ],
              "source": "网易",
              "time": "11月30日消息"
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
              "title": "千问发布全双工实时语音模型 Qwen-Audio-3.1-Live",
              "summary": "11月30日消息，阿里千问正式发布 Qwen-Audio-3.1-Live，这是一款面向实时通话与任务协作的全双工实时语音模型，支持边听、边说、边办事，用户可在模型回答时继续补充信息，模型根据新听到的内容调整回应。",
              "link": "https://original.ifeng.com/c/8yTTUL8a0VS",
              "tags": [
                "实时语音",
                "全双工"
              ],
              "source": "凤凰网",
              "time": "11月30日消息"
            },
            {
              "title": "阿里 Accio 启动品牌 AI 共建计划，首批拟邀 100 家品牌",
              "summary": "11月30日消息，阿里巴巴全球 B2B 总裁张阔宣布，旗下全球电商 AI 工作台 Accio 启动品牌 AI 共建计划，首批拟邀 100 家品牌企业，由 FDE 团队上门一对一共建可落地的 AI 方案，让 AI 进入品牌的增长和交付环节。",
              "link": "http://finance.sina.com.cn/stock/t/2026-11-30/doc-inkanwzm3324323.shtml",
              "tags": [
                "电商AI",
                "出海"
              ],
              "source": "新浪财经",
              "time": "11月30日消息"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节跳动发布音频创作模型 Seed Audio 1.5",
              "summary": "11月30日消息，字节跳动发布音频创作模型 Seed Audio 1.5，新增视频参考和音频分轨能力，单次生成时长从 2 分钟提升至 6 分钟，支持 30 个语种的视频翻配，新版已上线即梦和剪映专业版，API 本周上线火山引擎。",
              "link": "https://36kr.com/newsflashes/4091995962751622",
              "tags": [
                "音频模型",
                "AI创作"
              ],
              "source": "36氪",
              "time": "11月30日消息"
            },
            {
              "title": "火山引擎推出豆包语音合成模型 Seed TTS 3.0",
              "summary": "12月1日消息，字节火山引擎推出新一代豆包语音合成模型 Seed TTS 3.0，在情感控制、声音复刻、多语种与方言支持三大能力上全面升级，原生支持 80+ 情感控制标签，提供 1000+ 官方音色，覆盖 100+ 语种与 17 种中文方言。",
              "link": "https://www.ithome.com/1/034/953.htm",
              "tags": [
                "语音合成",
                "TTS"
              ],
              "source": "IT之家",
              "time": "12月1日消息"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek Token 周调用量创历史新高，中国大模型超美国 11.9 倍",
              "summary": "11月30日消息，据 OpenRouter 数据测算，上周中国 AI 大模型周调用量达 165.94 万亿 Token、环比增长 49.28%，是美国大模型的 11.9 倍；DeepSeek V4.1-Flash-1017 连续六周位居第一，周调用量达 100 万亿 Token 创历史新高。",
              "link": "http://finance.sina.com.cn/stock/t/2026-11-30/doc-inkanwzp0056149.shtml",
              "tags": [
                "调用量",
                "大模型"
              ],
              "source": "新浪财经",
              "time": "11月30日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯 WorkBuddy 将混元 Hy4 flash 限免延长至年底",
              "summary": "11月30日消息，腾讯 WorkBuddy 与混元联合项目团队公告，将 Hy4 flash 在 WorkBuddy 内的限时免费体验延长至 12 月 31 日；模型接入后两周累计完成超过 4.8 亿个用户任务，单日词元调用量较上线首日增长约五成。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d0280200201j2",
              "tags": [
                "AI办公",
                "混元"
              ],
              "source": "新浪财经",
              "time": "11月30日消息"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米开源 4B 多模态模型 Xiaomi-Lens-0",
              "summary": "11月30日消息，小米开源 4B 多模态模型 Xiaomi-Lens-0，为「灵感球」功能提供支持，这是小米在端侧多模态模型方向的又一开源进展。",
              "link": "https://www.ithome.com/1/034/580.htm",
              "tags": [
                "多模态",
                "开源模型"
              ],
              "source": "IT之家",
              "time": "11月30日消息"
            }
          ]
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
              "title": "华为公开自研第三代音频 AI 芯片，已搭载 FreeBuds 7",
              "summary": "11月30日消息，华为公开自研第三代音频 AI 芯片，拥有双核音频 DSP 与 NPU、MIMO/MISO 系统架构和自研 ANC 专用滤波器，实现通用算力提升 100%、每秒噪声采集 40 万次，已搭载于 HUAWEI FreeBuds 7 耳机。",
              "link": "https://www.ithome.com/1/034/470.htm",
              "tags": [
                "AI芯片",
                "音频"
              ],
              "source": "IT之家",
              "time": "11月30日消息"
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
              "title": "阶跃星辰",
              "news": [
                {
                  "title": "阶跃星辰正式发布旗舰模型 Step 5",
                  "summary": "12月1日消息，阶跃星辰正式发布新一代旗舰模型 Step 5，综合智能与任务执行效率双重提升，在 Artificial Analysis 评测中综合智能指数达 40 分、较 Preview 版 29 分大幅提升，输出 Token 总量减少约 38%，单任务 API 成本降低 36%。",
                  "link": "https://news.mysteel.com/a/26120110/5322050F972F3F3B.html",
                  "tags": [
                    "旗舰模型",
                    "Agent"
                  ],
                  "source": "我的钢铁网",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "苹果与 20 多家新闻机构合作，为 Siri AI 接入新闻内容",
                  "summary": "11月30日消息，苹果宣布与美联社、BBC、CNN、《卫报》《华盛顿邮报》等 20 多家新闻机构达成商业合作，将过往报道与实时新闻接入 Siri AI 的通识问答，回答附所引来源链接，后续还将增加各地合作媒体。",
                  "link": "https://m.jrj.com.cn/madapter/finance/2026/12/01090159329346.shtml",
                  "tags": [
                    "Siri",
                    "AI新闻"
                  ],
                  "source": "金融界",
                  "time": "11月30日消息"
                }
              ]
            },
            {
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊 AWS 推出 AI 原生办公三件套 Quick",
                  "summary": "11月30日消息，亚马逊 AWS 在 Quick 工作空间中推出文档、表格和演示工具 Quick Docs、Quick Sheets 和 Quick Slides，团队可与智能体一起编辑，智能体能连接企业数据源、边查数据边提出可追踪的修订建议。",
                  "link": "https://qifukexue.com/?p=47402",
                  "tags": [
                    "AI办公",
                    "智能体"
                  ],
                  "source": "企服科学",
                  "time": "11月30日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": []
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "宇树科技",
              "news": [
                {
                  "title": "奕境汽车与宇树科技签约，机器人将进店做导购",
                  "summary": "11月30日，东风与华为乾崑联合打造的奕境汽车在四川机器人产业发展大会上与宇树科技签署战略合作协议，先把宇树机器人引入奕境门店展厅做迎宾、导购，后续将联合研发车与机器人一体化产品，并推进工厂改造。",
                  "link": "https://stock.10jqka.com.cn/20261130/c682353195.shtml",
                  "tags": [
                    "具身智能",
                    "机器人导购"
                  ],
                  "source": "同花顺",
                  "time": "11月30日"
                },
                {
                  "title": "宇树王兴兴：家庭机器人是下一站，算力与数据是关键卡点",
                  "summary": "11月30日消息，宇树科技创始人王兴兴表示，AI 能力越强、数据和算力越关键，当前芯片产能远不能满足需求，大规模提升芯片产能是产业发展的迫切需求；他认为家庭机器人是下一站，模型泛化、算力与数据是关键卡点。",
                  "link": "https://t.cj.sina.com.cn/articles/view/7096020466/m1a6f4adf203301sx6g",
                  "tags": [
                    "家庭机器人",
                    "具身智能"
                  ],
                  "source": "新浪财经",
                  "time": "11月30日消息"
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
              "title": "Nuvacore A轮",
              "news": [
                {
                  "title": "前苹果芯片团队创办的 Nuvacore 完成超 2 亿美元 A 轮融资",
                  "summary": "11月30日消息，前苹果芯片工程师 Gerard Williams 创办的 Nuvacore 正敲定超 2 亿美元 A 轮融资，由 Coatue 领投、Arm 计划战略入股，交易后估值超 22 亿美元；公司研发面向 AI 数据中心的通用 CPU 核心 WarpCore。",
                  "link": "https://hub.baai.ac.cn/view/60213",
                  "tags": [
                    "AI芯片",
                    "CPU"
                  ],
                  "source": "智源社区",
                  "time": "11月30日消息"
                }
              ]
            },
            {
              "title": "酷芯微电子 港股IPO",
              "news": [
                {
                  "title": "视觉 AI SoC 厂商酷芯微电子启动港股招股",
                  "summary": "11月30日消息，合肥酷芯微电子启动港股招股，拟发行 343 万股 H 股、发售价区间每股 125 至 131.2 港元，预计 12 月 8 日挂牌港交所；公司是端侧 AI 与无线通信芯片厂商。",
                  "link": "https://c.m.163.com/news/a/LCVLRLHM0519D45U.html",
                  "tags": [
                    "AI芯片",
                    "IPO"
                  ],
                  "source": "网易",
                  "time": "11月30日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "腿式机器人出口管制",
              "news": [
                {
                  "title": "商务部将对部分腿式机器人相关物项实施出口管制",
                  "summary": "12月1日消息，商务部、海关总署公布对部分腿式机器人相关物项实施出口管制的决定，公告自 2026 年 12 月 29 日起正式实施，相关物项涵盖人形机器人等腿式机器人的关键技术部件。",
                  "link": "https://qzs.stcn.com/article/detail/654619.html",
                  "tags": [
                    "出口管制",
                    "腿式机器人"
                  ],
                  "source": "证券时报",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "智能机器人伦理指引",
              "news": [
                {
                  "title": "科技部发布《智能机器人研发伦理指引》",
                  "summary": "11月30日，科技部发布《智能机器人研发伦理指引》，明确以人为本等 5 项基本原则，要求机器人亮明非人类身份、在人类有效监督与中止控制下运行，同时强化知情同意与敏感个人信息保护。",
                  "link": "https://www.most.gov.cn/kjbgz/202611/t20261130_197735.html",
                  "tags": [
                    "机器人伦理",
                    "政策"
                  ],
                  "source": "科技部",
                  "time": "11月30日"
                }
              ]
            },
            {
              "title": "英国 AI 内阁",
              "news": [
                {
                  "title": "英国首相宣布设立人工智能内阁委员会",
                  "summary": "12月1日消息，英国首相伯纳姆宣布设立专门的人工智能内阁委员会，统筹 AI 相关政策；他称 AI 有望推动医疗服务变革、创造就业并促进增长，但前沿 AI 模型发展速度远超预期，也带来重大风险，需全球共同管控。",
                  "link": "https://video.sina.com.cn/p/finance/2026-12-01/detail-inkaqzyn9722721.d.html",
                  "tags": [
                    "AI治理",
                    "政策"
                  ],
                  "source": "新浪",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "微软 Copilot 负责人",
              "news": [
                {
                  "title": "微软 Copilot 负责人：逐行写代码时代正在过去",
                  "summary": "12月1日消息，微软 Copilot 负责人查尔斯·拉曼纳表示，逐行读写代码的时代正在过去，未来开发者将更多通过自然语言向 AI 描述软件需求，由系统自动生成并转换为可运行代码，他还推荐开发者试用 Claude Code 等工具。",
                  "link": "https://qifukexue.com/?p=47508",
                  "tags": [
                    "AI编程",
                    "Copilot"
                  ],
                  "source": "企服科学",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "Claude 拒绝 GTA6 移植",
              "news": [
                {
                  "title": "Claude 拒绝协助《GTA6》PC 移植，开发者转向本地 AI",
                  "summary": "11月30日消息，Anthropic 已对 Claude 增加限制，禁止其协助重制现有电子游戏及可能涉及知识产权侵权的逆向工程，导致《GTA6》非官方 PC 移植项目开发者无法继续使用 Claude，部分开发者转向本地部署的开源模型。",
                  "link": "https://www.gamersky.com/news/202611/2255554.shtml",
                  "tags": [
                    "AI版权",
                    "逆向工程"
                  ],
                  "source": "游民星空",
                  "time": "11月30日消息"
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
              "model": "gemini-3.8-flash-high (Preliminary)",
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
              "model": "gemini-3.7-flash-high (Preliminary)",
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
          "date": "2026-12-01",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "107T tokens",
              "change": "↑61%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "24.5T tokens",
              "change": "↑4%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.3T tokens",
              "change": "↓14%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "11.6T tokens",
              "change": "↓10%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.25T tokens",
              "change": "↓13%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.75T tokens",
              "change": "↑2%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.79T tokens",
              "change": "↑8%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.67T tokens",
              "change": "↑15%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.45T tokens",
              "change": "↑24%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.42T tokens",
              "change": "↑11%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.47T tokens",
              "change": "↑399%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.46T tokens",
              "change": "↑9%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.37T tokens",
              "change": "↑17%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.11T tokens",
              "change": "↑4%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "2.9T tokens",
              "change": "↓16%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.79T tokens",
              "change": "↑12%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.65T tokens",
              "change": "↓4%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.57T tokens",
              "change": "↑6%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.49T tokens",
              "change": "↓15%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "1.9T tokens",
              "change": "↓20%"
            }
          ]
        },
        {
          "name": "Product Hunt",
          "date": "2026-09-16",
          "link": "https://www.producthunt.com/",
          "rankings": [
            {
              "name": "Viktor.com",
              "category": "Productivity",
              "rank": 0,
              "link": "https://viktor.com"
            },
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
              "link": "https://toki.com"
            },
            {
              "name": "CAT ME app",
              "category": "Photography",
              "rank": 5,
              "link": "https://apps.apple.com/us/app/cat-me-ai/id6803704105"
            },
            {
              "name": "Expand Board for macOS",
              "category": "Mac",
              "rank": 6,
              "link": "https://www.producthunt.com/products/expand-board-for-macos"
            },
            {
              "name": "Thread",
              "category": "Productivity",
              "rank": 7,
              "link": "https://threadapp.io"
            },
            {
              "name": "Fide Island",
              "category": "Mac",
              "rank": 8,
              "link": "https://www.producthunt.com/products/fide-island"
            },
            {
              "name": "Twigg",
              "category": "Developer Tools",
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
              "link": "https://jottoo.com"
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
              "link": "https://www.producthunt.com/products/project-feed"
            },
            {
              "name": "Convo",
              "category": "Sales",
              "rank": 14,
              "link": "https://www.toolfinder.co/go/convo"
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
