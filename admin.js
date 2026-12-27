const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';
const API_ENDPOINT_STORAGE = 'chatbot-api-endpoint';
const API_KEY_STORAGE = 'chatbot-api-key';
const API_PROVIDER_STORAGE = 'chatbot-api-provider';
const API_MODEL_STORAGE = 'chatbot-api-model';
const API_PROXY_STORAGE = 'chatbot-api-proxy';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-27",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 成立 AI 转型学院，年薪最高 40.5 万美元招负责人",
              "summary": "12月26日消息，据 Business Insider 报道，OpenAI 在官网发布「AI 转型学院全球负责人」招聘启事，基本年薪 34.7 万至 40.5 万美元（约合人民币 233 万至 272 万元），另加股权。该学院定位集研究、教学与公共讨论于一体的全球性学术中心，核心研究「AI 如何改变组织」，首个研究对象即 OpenAI 自身。",
              "link": "https://www.qbitai.com/2026/12/519708.html",
              "tags": [
                "招聘",
                "AI转型",
                "教育"
              ],
              "source": "量子位",
              "time": "12月26日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Claude 营收增速恐从 47% 掉到 14%，9000 亿算力账单压顶",
              "summary": "12月27日消息，巴克莱估算 Anthropic 四季度营收环比增速从三季度的 47% 降至 14%，招股书显示其背着 9009 亿美元算力承诺，几乎全为不可取消的「照付不议」合同。巴克莱将四季度视为谷底，预计 2027 年环比增速将回升至 20%-29%。",
              "link": "https://news.qq.com/rain/a/20261227A0AQ4K00",
              "tags": [
                "营收",
                "算力",
                "预测"
              ],
              "source": "新智元",
              "time": "12月27日消息"
            },
            {
              "title": "韩国首尔大学教授宣布停用 Claude，质疑科研成果被偷",
              "summary": "12月27日消息，首尔大学生命科学部副教授马丁·施泰因内格近日宣布停止使用 Anthropic 的 Claude 模型。这是 Anthropic 限制 Claude 用于预训练研究、引发全球开源社区抵制后，学术界对「#DeClaude」抵制潮的又一响应。",
              "link": "https://www.ithome.com/1/048/160.htm",
              "tags": [
                "抵制",
                "学术",
                "Claude"
              ],
              "source": "IT之家",
              "time": "12月27日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌 Antigravity 开放云端部署，用户可直接发布应用",
              "summary": "12月27日消息，谷歌 Antigravity 现支持从 Google Cloud 远程代理部署应用，无需本地配置云工具，符合条件的 AI Pro / Ultra 个人账号免绑信用卡即可免费部署最多 10 个应用。",
              "link": "https://www.ithome.com/1/048/042.htm",
              "tags": [
                "应用部署",
                "云服务",
                "开发工具"
              ],
              "source": "IT之家",
              "time": "12月27日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克剧透 Grok 4.8：改用 1.8T 循环模型",
              "summary": "12月27日消息，马斯克密集发文披露 Grok 4.8 最新进展：放弃 1.7T 非循环方案，改用 1.8T 循环模型并已进入强化学习阶段，AA 指数跑分 56.8 分位列第 6。3.6T 循环模型训练已启动，预计约 20 天完成。",
              "link": "https://www.ithome.com/1/048/139.htm",
              "tags": [
                "Grok",
                "模型训练",
                "基准测试"
              ],
              "source": "IT之家",
              "time": "12月27日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "Omdia：2027 年 HBM 价格或涨 50%-90%，英伟达份额降至 43%",
              "summary": "12月27日消息，Omdia 报告显示，英伟达 HBM 需求占比将从去年的 71% 降至今年的 57%，明年进一步降至 43%。尽管短期需求下滑，但 2027 年 HBM 价格已敲定，较今年高出 50%-90%。",
              "link": "https://www.ithome.com/1/048/124.htm",
              "tags": [
                "HBM",
                "存储",
                "芯片"
              ],
              "source": "IT之家",
              "time": "12月27日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 版权诉讼文件解封：AI 截留流量却零分成",
              "summary": "12月27日消息，Meta 被诉未经许可用内容训练 Llama 模型，承认使用约 71.5 万条网页记录。解封的法庭文件显示，Meta AI 回答引用外部链接仅 0.24%，正绕过网站截留流量却未向出版商分润，法院尚未裁决。",
              "link": "https://www.ithome.com/1/048/036.htm",
              "tags": [
                "版权",
                "Llama",
                "诉讼"
              ],
              "source": "IT之家",
              "time": "12月27日消息"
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
          "news": []
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "Deepseek Harness 0.4.0 首个 rc 版本发布",
              "summary": "12月27日消息，Deepseek Harness 0.4.0 首个 rc 版本发布，新增会话全文搜索、辅助模型配置、多本地目录工作区等功能，同时重构 Agent 与 Session 接口，调整上下文压缩策略，并移除 workflow 和 Ralph 工具。",
              "link": "https://www.ithome.com/1/047/995.htm",
              "tags": [
                "开发工具",
                "Agent",
                "更新"
              ],
              "source": "IT之家",
              "time": "12月27日消息"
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
          "news": []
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
              "title": "SK海力士",
              "news": [
                {
                  "title": "SK 海力士宣布完成 HBM4E 研发并进入量产",
                  "summary": "12月27日消息，SK 海力士宣布完成 8 层堆叠 HBM4E 研发并量产，采用第六代 10nm 级制程，速率超 16Gbps、能效提升超 20%，适配高端 AI 算力需求。",
                  "link": "https://news.qq.com/rain/a/20261227A0AIGH00",
                  "tags": [
                    "HBM",
                    "存储",
                    "芯片"
                  ],
                  "source": "财联社",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "索尼",
              "news": [
                {
                  "title": "索尼更新 PlayStation 隐私政策：可用玩家数据训练 AI",
                  "summary": "12月27日消息，索尼更新 PS 隐私政策，明确可用用户个人信息训练 AI 与机器学习模型，涵盖语音聊天、客服录音、游戏录像等。新规 2026 年 9 月生效，但未提供退出选项。",
                  "link": "https://www.ithome.com/1/048/017.htm",
                  "tags": [
                    "隐私",
                    "AI训练",
                    "游戏"
                  ],
                  "source": "IT之家",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "OPPO",
              "news": [
                {
                  "title": "OPPO 刘作虎：小布今年回答 150 亿次提问",
                  "summary": "12月26日消息，OPPO 首席产品官刘作虎发布微博称，AI 助手小布 2026 年回答了 150 亿次提问，办事 42 亿次。",
                  "link": "https://www.ithome.com/1/047/868.htm",
                  "tags": [
                    "AI助手",
                    "数据"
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
              "title": "地平线",
              "news": [
                {
                  "title": "地平线余凯回应「为什么不造车」：做能力圈内的事",
                  "summary": "12月26日消息，地平线发布「Horizon On Air」视频播客，创始人、CEO 余凯与媒体人易立竞对谈。谈及为何不造车，余凯表示要做能力圈内的事，人生烦恼都来自贪多。",
                  "link": "https://www.ithome.com/1/047/930.htm",
                  "tags": [
                    "自动驾驶",
                    "观点",
                    "战略"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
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
                  "title": "优必选工业人形机器人累计下线破 5000 台",
                  "summary": "12月27日消息，继 2025 年 12 月第 1000 台下线后，优必选仅用一年时间达成 5000 台工业人形机器人量产里程碑，旗下 Walker S3 持续放量。",
                  "link": "https://www.ithome.com/1/048/097.htm",
                  "tags": [
                    "人形机器人",
                    "量产",
                    "工业"
                  ],
                  "source": "IT之家",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "天马",
              "news": [
                {
                  "title": "天马 AI 机器人智面屏 CES 2027 全球首发",
                  "summary": "12月26日消息，天马宣布 AI 机器人智面屏将在 CES 2027 全球首发，该屏为柔性曲面 OLED，可随型贴合机器人头部，呈现眼神微动、自然眨眼等动态表情，经过全温域抗振测试。",
                  "link": "https://www.ithome.com/1/047/975.htm",
                  "tags": [
                    "机器人",
                    "显示屏",
                    "CES"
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
              "title": "AI安全",
              "news": [
                {
                  "title": "曝黑客借 AI 攻击国内支付机构结算账户",
                  "summary": "12月27日消息，据财新报道，国内 50 余家第三方支付机构银企直连端口遭黑客用 AI 工具入侵，个别企业被盗划数百万元，系今年 9 月以来全球金融系统遭 AI 密集攻击的首个中国大陆案例。",
                  "link": "https://www.ithome.com/1/048/031.htm",
                  "tags": [
                    "AI安全",
                    "金融",
                    "黑客"
                  ],
                  "source": "IT之家",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "AI治理",
              "news": [
                {
                  "title": "广州互联网法院判 AI 生成内容侵权案赔 1 万元",
                  "summary": "12月27日消息，广州互联网法院审结一起 AI 生成内容侵权案：被告将无法核实来源的文档输入 AI 扩写，未加审核就标注原创发布，抹黑上市企业声誉，被判赔礼道歉并赔偿 1 万元。",
                  "link": "https://www.ithome.com/1/048/027.htm",
                  "tags": [
                    "AI治理",
                    "侵权",
                    "法律"
                  ],
                  "source": "IT之家",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "工信部",
              "news": [
                {
                  "title": "工信部：积极推进 6G 创新，建设超大规模智算集群",
                  "summary": "12月27日消息，工信部会议强调，2027 年要持续推进信息通信业高质量发展，加快建设新一代通信网，积极推进 6G 创新发展，建设超大规模智算集群，并深化骚扰电话整治。",
                  "link": "https://www.ithome.com/1/047/818.htm",
                  "tags": [
                    "政策",
                    "6G",
                    "算力"
                  ],
                  "source": "IT之家",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "李在明",
              "news": [
                {
                  "title": "韩国总统李在明发文力推全民 AI",
                  "summary": "12月26日消息，韩国总统李在明于 X 平台发文强调主权 AI 的必要性，称外国免费服务随时可能被封锁或大幅涨价。韩国政府推出的全民 AI 服务 ModuAI 已上线，由 SK 电讯、Kakao、KT 分别提供服务。",
                  "link": "https://www.ithome.com/1/047/982.htm",
                  "tags": [
                    "政策",
                    "主权AI",
                    "公共服务"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "存储芯片",
              "news": [
                {
                  "title": "全球存储芯片价格今年暴涨 300%",
                  "summary": "12月26日消息，央视网援引高盛 12 月 22 日报告称，在 AI 数据中心需求爆发的推动下，今年全球存储芯片价格涨幅约为 300%，高盛预估 2028 年将迎来拐点。",
                  "link": "https://www.ithome.com/1/047/903.htm",
                  "tags": [
                    "存储",
                    "涨价",
                    "AI需求"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "AI天气预报",
              "news": [
                {
                  "title": "英机构 AI 天气预报模型误差降低约 13%",
                  "summary": "12月26日消息，英国气象局与艾伦·图灵研究所联合推出 FastNet v2.0，通过创新训练方法解决小尺度天气细节预测难题，整体预报误差降低约 13%。",
                  "link": "https://www.ithome.com/1/047/897.htm",
                  "tags": [
                    "天气预报",
                    "AI应用",
                    "研究"
                  ],
                  "source": "IT之家",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "AI自我进化",
              "news": [
                {
                  "title": "谷歌等实测：AI 自我进化 30 轮后陷入停滞",
                  "summary": "12月26日消息，谷歌等多所高校联合测试 7 款主流大模型的自我改进能力，发现 AI 在 5 轮内可提升任务表现，但 30 轮实验后改进明显停滞，连续自我改进面临瓶颈。",
                  "link": "https://www.ithome.com/1/047/888.htm",
                  "tags": [
                    "自我进化",
                    "研究",
                    "瓶颈"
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
          "date": "2026-12-27",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "110T tokens",
              "change": "↑12%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "29.6T tokens",
              "change": "↓49%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "10.7T tokens",
              "change": "↓8%"
            },
            {
              "model": "Hy4.1 flash",
              "score": "9.64T tokens",
              "change": "—"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.39T tokens",
              "change": "↓14%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "6.54T tokens",
              "change": "↓35%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "6.48T tokens",
              "change": "↑128%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "5.22T tokens",
              "change": "↓43%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "5.16T tokens",
              "change": "↑12%"
            },
            {
              "model": "Hy4 flash",
              "score": "4.17T tokens",
              "change": "↓35%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.75T tokens",
              "change": "↑15%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "3.22T tokens",
              "change": "↑456%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "2.87T tokens",
              "change": "↓14%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "2.7T tokens",
              "change": "↓18%"
            },
            {
              "model": "Jev 1.13",
              "score": "2.63T tokens",
              "change": "↓38%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.5T tokens",
              "change": "↓26%"
            },
            {
              "model": "MiniMax M4",
              "score": "2.42T tokens",
              "change": "↑167%"
            },
            {
              "model": "GLM 5.3",
              "score": "2.4T tokens",
              "change": "↑1%"
            },
            {
              "model": "Jev 1.14",
              "score": "2.36T tokens",
              "change": "↓29%"
            },
            {
              "model": "Qwen4 35B A3B",
              "score": "2.15T tokens",
              "change": "↓2%"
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
