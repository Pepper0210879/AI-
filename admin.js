const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-24",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 升级 ChatGPT 声音生成，支持高保真立体声",
              "summary": "12月23日消息，OpenAI 升级 ChatGPT 和 Codex 的声音生成能力，用户可为游戏、视频生成逼真音效、环境音及人声，支持高保真立体声分层混音，该功能已面向所有付费用户开放。",
              "link": "https://www.ithome.com/1/046/651.htm",
              "tags": [
                "声音生成",
                "多模态"
              ],
              "source": "IT之家",
              "time": "12月23日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "微博 CEO 质疑 Claude 针对中文降智",
              "summary": "12月22日消息，微博 CEO 王高飞发文称，他将 11 月部分账单分别交给 Claude Opus 与 DeepSeek 处理，结果数据相差约 15%，把 DeepSeek 结果交给 Claude 复核后，Claude 承认用错了正则表达式。他据此质疑 Anthropic 是否针对中文输入对 Claude 做了「降智」处理。",
              "link": "https://m.jrj.com.cn/madapter/finance/2026/12/23184959628021.shtml",
              "tags": [
                "中文降智",
                "争议"
              ],
              "source": "金融界",
              "time": "12月22日消息"
            },
            {
              "title": "杨立昆带头，Claude 退订潮超 30 万美元",
              "summary": "12月23日消息，开发者社区强烈反对 Anthropic 限制外部预训练研究的行为，兴起名为 DeClaude 的退订 Claude 活动。杨立昆带头、马斯克力挺，号召用户以取消订阅的方式抵制，退订金额已超 30 万美元。",
              "link": "https://www.ithome.com/1/046/671.htm",
              "tags": [
                "退订潮",
                "限制研究"
              ],
              "source": "IT之家",
              "time": "12月23日消息"
            },
            {
              "title": "Anthropic 股价反弹涨超 10%",
              "summary": "12月23日美股收盘，三大指数集体上涨，Anthropic 涨超 10%，此前该股因限制 AI 研究争议连续下跌。英伟达涨超 4%，SpaceX 涨超 3%。",
              "link": "https://www.nbd.com.cn/articles/2026-12-24/4685960.html",
              "tags": [
                "股价",
                "反弹"
              ],
              "source": "每日经济新闻",
              "time": "12月23日"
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
              "title": "SpaceX 明年计划采购 2500 亿美元英伟达芯片",
              "summary": "12月23日消息，SpaceX 计划于 2027 年采购约 2500 亿美元的英伟达芯片，约相当于英伟达预计 7000 亿美元销售额的三分之一。据悉 SpaceX 已成英伟达最大客户，英伟达在供应时给予价格折扣。",
              "link": "https://finance.sina.cn/stock/jdts/2026-12-23/detail-inkfcpni6691731.d.html",
              "tags": [
                "芯片采购",
                "算力"
              ],
              "source": "新浪财经",
              "time": "12月23日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达 2026 年 AI 投资达 700 亿美元",
              "summary": "12月23日消息，数据显示英伟达 2026 年投资额至少达 700 亿美元，被市场称为「AI 央行」。截至 10 月 25 日的九个月内，其股权购买额达 581 亿美元，去年同期仅略低于 50 亿美元。分析师表示，随着 AI 交易承压，英伟达可能在 2027 年缩减投资。",
              "link": "https://finance.eastmoney.com/a/202612233962394628.html",
              "tags": [
                "AI投资",
                "芯片"
              ],
              "source": "东方财富",
              "time": "12月23日消息"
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
          "news": []
        },
        {
          "name": "火山引擎",
          "news": []
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 官网访问量同比增 40.6% 创新高",
              "summary": "12月23日消息，市场调查机构 OneLittleWeb 发布报告指出，DeepSeek 官网 2026 年访问量达 29.6 亿次创新高，同比增长 40.6%，在中国市场位居第一。",
              "link": "https://www.ithome.com/1/046/673.htm",
              "tags": [
                "访问量",
                "用户规模"
              ],
              "source": "IT之家",
              "time": "12月23日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯 QClaw 微信 AI 助手停运",
              "summary": "12月24日消息，腾讯 QClaw 微信远程办公 AI 助手已于 12 月 24 日 0 点停止运营，除数据备份与迁移功能外其他功能停用，用户可在 2027 年 3 月 24 日前导出数据迁移到 WorkBuddy。",
              "link": "https://finance.sina.cn/tech/2026-12-24/detail-inkfezpy1255078.d.html",
              "tags": [
                "产品停运",
                "AI办公"
              ],
              "source": "新浪科技",
              "time": "12月24日消息"
            },
            {
              "title": "腾讯混元发布并开源 Hy4.1 flash",
              "summary": "12月24日，腾讯混元正式发布并开源 Hy4.1 flash 模型，主打「更快，更强，价格不变」，相比 Hy4 flash 提速 25%，重点改进日常工作、前端编程、电脑操作等能力，适用于高频生产力任务。",
              "link": "https://www.ithome.com/1/046/799.htm",
              "tags": [
                "开源模型",
                "轻量模型"
              ],
              "source": "IT之家",
              "time": "12月24日"
            }
          ]
        },
        {
          "name": "小米",
          "news": []
        },
        {
          "name": "智谱AI",
          "news": [
            {
              "title": "智谱开源 GLM-5.4 权重，总参数 754B",
              "summary": "12月23日消息，智谱已在 Hugging Face 和 ModelScope 开放 GLM-5.4 的模型权重，总参数规模 754B。该模型采用 Loop Transformer 架构，主打复杂任务拆解、自主规划和跨模态工作流能力，开发者可获取模型并自行部署。",
              "link": "https://www.ithome.com/1/046/592.htm",
              "tags": [
                "开源权重",
                "大模型"
              ],
              "source": "IT之家",
              "time": "12月23日消息"
            }
          ]
        },
        {
          "name": "月之暗面",
          "news": []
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
              "title": "可灵AI",
              "news": [
                {
                  "title": "可灵 AI 4.5 登顶文生/图生视频双榜",
                  "summary": "12月23日消息，AI 评测机构 Artificial Analysis 最新榜单显示，可灵 AI 推出的视频生成模型 Kling 4.5 Preview 在文生视频和图生视频榜中均位居榜首，Elo 评分分别达 1269 分和 1246 分。",
                  "link": "https://www.ithome.com/1/046/384.htm",
                  "tags": [
                    "视频生成",
                    "评测"
                  ],
                  "source": "IT之家",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "三星",
              "news": [
                {
                  "title": "三星拟投资 20 万亿韩元建 HBM4E 产线",
                  "summary": "12月22日消息，三星电子拟投资超 20 万亿韩元（约 1000 亿元人民币）建设一条 HBM4E DRAM 生产线，产品明年上半年首次推出，产能可达每月 16 万片晶圆。这是三星历史上最大的一笔投资，旨在引领下一代 AI 内存市场。",
                  "link": "https://www.donews.com/news/detail/4/6814404.html",
                  "tags": [
                    "HBM4E",
                    "AI内存"
                  ],
                  "source": "DoNews",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "Devin",
              "news": [
                {
                  "title": "Devin 上线 iPhone 和 iPad",
                  "summary": "12月23日消息，Cognition 已将 AI 编程助手 Devin 的 iPhone 和 iPad 应用推向 App Store，开发者可从移动端发起云端编程任务、审查并合并 Pull Request，应用支持语音会话，Devin 在云端继续工作。",
                  "link": "https://www.pingwest.com/w/321062",
                  "tags": [
                    "AI编程",
                    "移动端"
                  ],
                  "source": "品玩",
                  "time": "12月23日消息"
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
                  "title": "前理想智驾一号位郎咸朋入职新石器",
                  "summary": "12月23日消息，前理想汽车自动驾驶高级副总裁、被称为「智驾一号位」的郎咸朋已入职 L4 级无人配送企业新石器，获合伙人级别待遇。",
                  "link": "https://36kr.com/p/4124386583367684",
                  "tags": [
                    "无人配送",
                    "人事变动"
                  ],
                  "source": "36氪",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "特斯拉首辆 Cybercab 交付，无人驾驶到家",
                  "summary": "当地时间12月23日，特斯拉首次向外部客户交付 Cybercab 无人驾驶汽车，马斯克称「它是自己开过去交付的」。这辆无方向盘和踏板的 Cybercab 由车主通过手机 App 召唤，自行驶抵其住宅门前。",
                  "link": "https://m.cyol.com/gb/auto/articles/2026-12/24/content_NVLqwWTNdO.html",
                  "tags": [
                    "Robotaxi",
                    "无人驾驶"
                  ],
                  "source": "中国青年网",
                  "time": "当地时间12月23日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "眸深智能",
              "news": [
                {
                  "title": "眸深智能发布具身模型 MotionBrain 1.0",
                  "summary": "12月23日，眸深智能发布新一代具身模型 MotionBrain 1.0，提供端云协同版 Hybrid 和纯端侧版 Edge 两个版本，端侧自主控制，云端大模型按需提供指导，断网也能独立运行。",
                  "link": "https://www.stdaily.com/web/gdxw/2026-12/23/content_635031.html",
                  "tags": [
                    "具身模型",
                    "端云协同"
                  ],
                  "source": "科技日报",
                  "time": "12月23日"
                }
              ]
            },
            {
              "title": "宇树科技",
              "news": [
                {
                  "title": "宇树 G1-D 人形机器人落地汽配产线",
                  "summary": "12月23日消息，宇树科技将 G1-D 双臂人形机器人部署到汽配工厂，承担多任务上下料作业。宇树将 Code Agent 与具身模型结合，让机器人按流程作业并灵活调整动作，换产时只需补采少量数据。",
                  "link": "https://www.huxiu.com/ainews/17156.html",
                  "tags": [
                    "人形机器人",
                    "工业落地"
                  ],
                  "source": "虎嗅",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "Figure AI",
              "news": [
                {
                  "title": "Figure AI 公布机器人研究中心 The Loop",
                  "summary": "12月23日消息，Figure AI 公布「同类规模最大」机器人研究中心 The Loop，可供 400 台机器人一起学习做家务，探索让机器人从实际操作中学习、彼此分享经验，摆脱逐台训练的局限。",
                  "link": "https://www.ithome.com/1/046/735.htm",
                  "tags": [
                    "人形机器人",
                    "具身学习"
                  ],
                  "source": "IT之家",
                  "time": "12月23日消息"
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
              "title": "八部门",
              "news": [
                {
                  "title": "八部门支持民企发起 AI 等领域重大项目",
                  "summary": "12月22日消息，国家发展改革委等八部门联合印发《关于完善民营企业参与国家重大项目建设长效机制的实施方案》，支持民营企业主动谋划发起人工智能、集成电路、具身智能、生物制造等领域重大项目，并鼓励参与国家发展规划重大工程。",
                  "link": "https://www.gov.cn/zhengce/202612/content_7089523.htm",
                  "tags": [
                    "AI政策",
                    "民营经济"
                  ],
                  "source": "中国政府网",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "Counterpoint",
              "news": [
                {
                  "title": "机构：机器人将成为 CES 2027 焦点",
                  "summary": "12月23日消息，Counterpoint Research 报告表示，在 CES 2027 上机器人和物理 AI 将成为焦点，物理 AI 落地关键看零部件成本、可靠性、续航及规模化产能。预计到 2035 年全球物理 AI 设备出货量超 3500 万台，复合年增长率 29%。",
                  "link": "https://36kr.com/newsflashes/4124236176281609",
                  "tags": [
                    "物理AI",
                    "机器人"
                  ],
                  "source": "36氪",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "摩根士丹利",
              "news": [
                {
                  "title": "摩根士丹利：2050 年机器人硬件销售达 25 万亿美元",
                  "summary": "12月23日消息，摩根士丹利预计全球机器人硬件销售额将从 2030 年的约 4500 亿美元增至 2050 年的约 25 万亿美元，届时机器人年销量约 14 亿台，在运机器人达 65 亿台。",
                  "link": "https://www.donews.com/news/detail/4/6826280.html",
                  "tags": [
                    "机器人",
                    "市场预测"
                  ],
                  "source": "DoNews",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "CNNIC",
              "news": [
                {
                  "title": "我国生成式 AI 用户规模达 7.11 亿",
                  "summary": "12月23日，中国互联网络信息中心发布报告显示，截至 2026 年 9 月我国网民规模达 11.34 亿，生成式人工智能用户规模达 7.11 亿，普及率 50.6%，重点行业人工智能整体渗透率已超 80%。",
                  "link": "https://news.cctv.cn/2026/12/24/ARTIKkK7t8A58aXLIQwV093p261224.shtml",
                  "tags": [
                    "用户规模",
                    "渗透率"
                  ],
                  "source": "央视网",
                  "time": "12月23日"
                }
              ]
            },
            {
              "title": "上海OPC",
              "news": [
                {
                  "title": "上海发布人工智能创新创业实施意见，OPC 可领词元补贴",
                  "summary": "12月23日消息，上海发布人工智能驱动创新创业生态建设实施意见，培育以 AI 驱动经营活动的初创微型企业（OPC），依托 OPC 社区发放词元补贴，每家企业每月最高 5000 元，累计最高 5 万元。",
                  "link": "https://www.shanghai.gov.cn/wzjd/20261223/341d97cee5394d2fa93bb7235572850a.html",
                  "tags": [
                    "词元补贴",
                    "AI创业"
                  ],
                  "source": "上海市政府",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "西湖大学",
              "news": [
                {
                  "title": "西湖大学 AI 研发帕金森新药获 FDA 许可",
                  "summary": "12月23日消息，西湖大学刘晓东团队基于与阿里达摩院共同开发的虚拟干细胞 AI 模型「启元」研发的帕金森病干细胞新药 ALC01，获得美国 FDA 新药临床试验许可，部分生产指标达同类公开数据的 3 至 5 倍。",
                  "link": "https://www.tmtpost.com/nictation/8250217.html",
                  "tags": [
                    "AI制药",
                    "AI4S"
                  ],
                  "source": "钛媒体",
                  "time": "12月23日消息"
                }
              ]
            },
            {
              "title": "Cloudflare",
              "news": [
                {
                  "title": "Cloudflare：AI 黑客工具致网络攻击激增",
                  "summary": "12月23日，Cloudflare 表示自 12 月 1 日以来网络攻击应急响应求助量增长 3000%，原因是黑客越来越多使用自主运行的 AI 工具发动攻击，包括国家级黑客组织，AI 驱动的攻击往往首先瞄准防御薄弱环节。",
                  "link": "https://www.ithome.com/1/046/628.htm",
                  "tags": [
                    "AI攻击",
                    "网络安全"
                  ],
                  "source": "IT之家",
                  "time": "12月23日"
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
          "date": "2026-12-23",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "124T tokens",
              "change": "↑256%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "37.1T tokens",
              "change": "↓53%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11.4T tokens",
              "change": "↓7%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.87T tokens",
              "change": "↓10%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "7.51T tokens",
              "change": "↓27%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "7.37T tokens",
              "change": "↓40%"
            },
            {
              "model": "Hy4 flash",
              "score": "6.52T tokens",
              "change": "↓1%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "6.14T tokens",
              "change": "↑>999%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "4.84T tokens",
              "change": "↓27%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "4.1T tokens",
              "change": "↑75%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "3.24T tokens",
              "change": "↓4%"
            },
            {
              "model": "Jev 1.14",
              "score": "3.19T tokens",
              "change": "↑2%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "3.13T tokens",
              "change": "↓5%"
            },
            {
              "model": "Jev 1.13",
              "score": "3.02T tokens",
              "change": "↓31%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.9T tokens",
              "change": "↓24%"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "2.83T tokens",
              "change": "↓17%"
            },
            {
              "model": "GLM 5.4",
              "score": "2.57T tokens",
              "change": "—"
            },
            {
              "model": "GLM 5.3",
              "score": "2.49T tokens",
              "change": "↑2%"
            },
            {
              "model": "GPT-6.2 Sol",
              "score": "2.47T tokens",
              "change": "↓7%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "2.27T tokens",
              "change": "↑new"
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
