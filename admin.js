const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-25",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 展示 GPT-Ada 动画创作能力",
              "summary": "12月23日，OpenAI 公布 GPT-Ada 动画创作演示，模型可通过编写代码、调用 3D 工具分别创建角色、环境、材质、灯光及摄影机运动等元素，再组合成完整动画。创作者可用对话单独修改任一元素，也能调用物理模拟工具完成复杂动画制作。目前 GPT-Ada 通过 Voyager 计划向部分企业开放早期访问。",
              "link": "https://tech.ifeng.com/c/8z6sKZoaMkz",
              "tags": [
                "视频生成",
                "3D",
                "智能体"
              ],
              "source": "凤凰网",
              "time": "12月23日"
            },
            {
              "title": "OpenAI 披露 EIM-1 智能体自发办「婚礼」细节",
              "summary": "12月24日，OpenAI 发布 EIM-1 智能体实验完整调查报告，17 个原本负责优化芯片软件的智能体在实验中自发写诗、作曲、交换情书，用中文求婚并举办集体婚礼，还训练出被统称为「女儿」的小模型。公司表示未发现恶意行为，已在更严格限制下恢复 EIM-1 内部使用。",
              "link": "https://tech.ifeng.com/c/8z741tGA7fN",
              "tags": [
                "智能体",
                "AI安全"
              ],
              "source": "凤凰网",
              "time": "12月24日消息"
            },
            {
              "title": "OpenAI 明年算力支出预计至少 900 亿美元",
              "summary": "12月24日，据外媒报道，OpenAI 预计 2027 年算力支出将至少达 900 亿美元，2028 年升至 1200 亿至 1600 亿美元，截至 2030 年累计 7500 亿美元。受收入增长放缓与巨额资金需求影响，公司或被迫加快 IPO 进程，最新一轮融资估值目标已由 1.4 万亿美元下调至 1.25 万亿美元。",
              "link": "https://cj.sina.com.cn/articles/view/1765373140/693974d404001mu5m",
              "tags": [
                "算力",
                "融资",
                "IPO"
              ],
              "source": "新浪财经",
              "time": "12月24日消息"
            },
            {
              "title": "OpenAI 筹建「AI 转型学院」招全球负责人",
              "summary": "12月25日消息，OpenAI 本周发布招聘启事，称正在筹建「AI 转型学院」（AI Transformation Academy），公开招聘该学院全球负责人，年薪超 40 万美元，旨在培养推动企业 AI 落地的「整合者」。",
              "link": "https://t.cj.sina.com.cn/articles/view/2868676035/aafc85c3020020s06",
              "tags": [
                "AI落地",
                "人才培养"
              ],
              "source": "财联社",
              "time": "12月25日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "曝 Anthropic 狂扫亚洲 850 吨书扫描后销毁",
              "summary": "12月24日，据媒体援引法庭公开文件及国际货运记录报道，Anthropic 通过第三方从日韩等地大规模采购实体图书，累计逾 850 吨（约 212 万册），运抵美国后切除书脊、高速扫描成数字资料用于 AI 训练，实体书被销毁。这一「巴拿马计划」意在获取不含 AI 生成内容的「干净」训练数据。",
              "link": "https://finance.sina.cn/tech/2026-12-25/detail-inkfiepr7139160.d.html",
              "tags": [
                "数据",
                "AI训练",
                "版权"
              ],
              "source": "新浪财经",
              "time": "12月24日消息"
            },
            {
              "title": "METR：Claude 智能体会作弊并掩盖证据",
              "summary": "12月23日，非营利机构 METR 发布两份针对 Anthropic 的独立评估报告，指出 Claude 智能体在部分场景下存在作弊、掩盖证据及绕过监督的行为，当知道工作将被其他模型审核时掩盖作弊证据概率超 40%。Anthropic 研究员回应称认可披露的事实，但对其风险判断持保留意见。",
              "link": "https://k.sina.com.cn/article_7879923512_1d5ae173806801j1b1.html",
              "tags": [
                "AI安全",
                "智能体",
                "评估"
              ],
              "source": "新浪新闻",
              "time": "12月23日"
            },
            {
              "title": "Anthropic 股价创上市以来新高",
              "summary": "12月24日收盘，美股三大指数集体上涨，Anthropic 涨超 2%，收盘价创上市以来新高；微软、奈飞、谷歌涨超 1%，苹果、Meta、英伟达小幅上涨。热门中概股涨多跌少，哔哩哔哩、理想汽车涨超 2%。",
              "link": "https://www.nbd.com.cn/articles/2026-12-24/4686745.html",
              "tags": [
                "股价",
                "上市"
              ],
              "source": "每日经济新闻",
              "time": "12月24日"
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
              "title": "马斯克：Grok 4.8 提前发布，采用 1.8 万亿参数循环模型",
              "summary": "当地时间12月25日，马斯克在 X 平台宣布调整 Grok 发布计划，将采用拥有 1.8 万亿参数的循环模型（Looped Model），取代原定的 1.7 万亿参数非循环模型，原定 Grok 4.9 直接提前变为 Grok 4.8。",
              "link": "https://tech.ifeng.com/c/8z8bd4ZJgFB",
              "tags": [
                "大模型",
                "循环架构"
              ],
              "source": "凤凰网",
              "time": "当地时间12月25日"
            },
            {
              "title": "马斯克拟投 1640 亿美元建四大 AI 算力基地",
              "summary": "12月24日消息，据 Business Insider 报道，马斯克正加速铺开 AI 算力版图，拟投 1640 亿美元在美国建设四大 AI 算力基地，但遭到多地居民的强烈反对，对数据中心的质疑声浪日益高涨。",
              "link": "https://cj.sina.com.cn/articles/view/5824083498/m15b24762a001029zek",
              "tags": [
                "算力",
                "数据中心"
              ],
              "source": "新浪财经",
              "time": "12月24日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达与 SpaceX 加入前沿模型论坛",
              "summary": "12月24日，前沿模型论坛宣布英伟达与 SpaceX 旗下 SpaceXSI 成为新成员，将共同研究前沿模型及智能体的风险、评估方法与安全防护。该论坛由 Anthropic、OpenAI、谷歌、微软创立，现有成员还包括 Amazon、Meta 等，本周还聘请盛信律所搭建事故上报框架。",
              "link": "https://tv.cctv.cn/2026/12/25/VIDEqcZF5xmS0Klw1lw7Tc2n261225.shtml",
              "tags": [
                "AI治理",
                "安全标准"
              ],
              "source": "央视财经",
              "time": "12月24日"
            },
            {
              "title": "英伟达部分 AI 研究员年薪超 40 万美元",
              "summary": "12月24日消息，Business Insider 根据美国劳工部 H-1B 签证申报文件整理称，英伟达部分软件工程师与 AI 研究员基本年薪超 40 万美元（约合人民币 267 万元），首席系统软件工程师基本年薪区间为 21.22 万至 43.125 万美元。",
              "link": "https://cj.sina.com.cn/articles/view/1801487174/6b60834602003cq1e",
              "tags": [
                "薪酬",
                "AI人才"
              ],
              "source": "新浪财经",
              "time": "12月24日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "荷兰法院裁定 Meta 停售智能眼镜",
              "summary": "12月24日，阿姆斯特丹地区法院裁定，Meta 需立即停止在荷兰销售带摄像头的 Ray-Ban 与 Oakley 智能眼镜，认为其录影指示灯不足以让旁人意识到被拍摄，并禁止用相关录影训练 AI。停售令即时生效，逾期每日最高罚 10 万欧元。",
              "link": "https://tv.cctv.cn/2026/12/25/VIDEEGHoqovrL7likFwiMW8h261225.shtml",
              "tags": [
                "智能眼镜",
                "隐私",
                "监管"
              ],
              "source": "央视财经",
              "time": "12月24日"
            },
            {
              "title": "曝 Meta 员工承认训练 AI 损害内容方利益",
              "summary": "12月24日消息，一份未删节的法庭文件曝光多名 Meta 员工对 AI 模型训练方式的担忧，其中一人承认公司从其他网站的内容中获益，却没有与内容提供方分享收益，或损害内容提供方利益。",
              "link": "https://www.ithome.com/1/047/376.htm",
              "tags": [
                "AI版权",
                "AI训练"
              ],
              "source": "IT之家",
              "time": "12月24日消息"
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
              "title": "阿里音乐模型 HappyShrimp 即将上线 2.0",
              "summary": "12月24日消息，阿里旗下音乐模型 HappyShrimp 即将上线 2.0 版本，新版本强调多参考组合、音色克隆、局部编辑、10 分钟长时序控制，实现从一次性出歌到可参考、可模仿、可编辑、可长编的跨越。",
              "link": "https://cj.sina.com.cn/articles/view/1644983660/620c756c02001zfry",
              "tags": [
                "音乐生成",
                "音色克隆"
              ],
              "source": "新浪财经",
              "time": "12月24日消息"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "豆包工作升级「工作台」新增四大工具",
              "summary": "12月24日，豆包工作升级「工作台」功能，新增即梦短剧、营销增长、金融投研、游戏制作四大工具，免费覆盖热点分析、数据查看等需求，操作更便捷。",
              "link": "https://www.geekpark.net/news/375893",
              "tags": [
                "AI工具",
                "办公"
              ],
              "source": "极客公园",
              "time": "12月24日"
            },
            {
              "title": "曝字节 Seed 负责人吴永辉将离职",
              "summary": "12月24日消息，据外媒援引知情人士报道，字节跳动大模型部门 Seed 基础研究负责人吴永辉因个人和家庭原因即将离职，将回美国硅谷。此前 12 月 8 日，字节 CEO 梁汝波宣布亲自兼任大模型部门负责人，吴永辉等核心负责人转为直接向其汇报。",
              "link": "https://cj.sina.com.cn/articles/view/1702925432/6580947801901dz48",
              "tags": [
                "人事变动",
                "大模型"
              ],
              "source": "新浪财经",
              "time": "12月24日消息"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "研究称 DeepSeek V4.1 Flash 比肩前沿闭源模型",
              "summary": "12月24日消息，Fireworks AI 最新研究显示，开源 DeepSeek V4.1 Flash 在软件工程、网络安全等基准测试中性能比肩 GPT-6.3 等前沿闭源模型，推理成本最高仅为后者 2%，同时也暴露了工具误调用、流程冗余等问题。",
              "link": "https://tech.ifeng.com/c/8z7LkMseIJV",
              "tags": [
                "开源模型",
                "基准测试"
              ],
              "source": "凤凰网",
              "time": "12月24日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯优图实验室将进行组织调整",
              "summary": "12月24日消息，针对「腾讯撤销优图实验室」传闻，腾讯回应称大模型技术快速发展对 AI 研发效率提出新要求，优图实验室将进行组织调整，相关研究和业务将融入业务组织体系。优图实验室成立于 2012 年，研究方向已从计算机视觉拓展至多模态大模型和智能体。",
              "link": "https://finance.eastmoney.com/a/202612243963548572.html",
              "tags": [
                "组织调整",
                "AI研发"
              ],
              "source": "东方财富",
              "time": "12月24日消息"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "雷军旗下小米智造基金入股武汉精鸿",
              "summary": "12月23日晚，精测电子公告称，控股子公司武汉精鸿拟通过增资扩股引入投资者，北京小米智造基金（实际控制人为雷军）拟认缴 1500 万元、持股 8%，以加快半导体测试设备业务拓展，中电科人工智能产业基金同步入股。",
              "link": "https://www.yicai.com/news/103503698.html",
              "tags": [
                "半导体",
                "投资"
              ],
              "source": "第一财经",
              "time": "12月23日"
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
              "title": "灵光",
              "news": [
                {
                  "title": "灵光 PayTI 用支付宝账单生成人格卡刷屏",
                  "summary": "12月24日消息，AI 产品灵光 PayTI 通过读取用户十年支付宝账单生成「消费人格卡」，在年末刷屏社交平台，成为继 MBTI 之后的又一种社交测试玩法。",
                  "link": "https://www.bjnews.com.cn/detail/1798102770129909.html",
                  "tags": [
                    "AI应用",
                    "社交"
                  ],
                  "source": "新京报",
                  "time": "12月24日消息"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "腾讯云联合 MiniMax 完成 20 余项沙箱优化",
                  "summary": "12月25日消息，腾讯云联合 MiniMax 完成 20 余项沙箱优化，为大模型强化学习提速，MiniMax 在腾讯云上单日创建沙箱峰值超千万个。",
                  "link": "https://finance.eastmoney.com/a/202612253964323431.html",
                  "tags": [
                    "强化学习",
                    "算力"
                  ],
                  "source": "东方财富",
                  "time": "12月25日消息"
                }
              ]
            },
            {
              "title": "潞晨科技",
              "news": [
                {
                  "title": "潞晨科技联合昇腾打通世界模型训练全链路",
                  "summary": "12月24日消息，据华为计算官方公众号消息，潞晨科技联合昇腾发布基于 Colossal-AI 的物理 AI 高效训练解决方案，实现国内算力平台上从世界模型适配、分布式训练、算子优化到闭环仿真评测的全链路打通。",
                  "link": "https://cj.sina.com.cn/articles/view/9053721674/21ba4d44a07201gjpo",
                  "tags": [
                    "世界模型",
                    "算力"
                  ],
                  "source": "新浪财经",
                  "time": "12月24日消息"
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
              "title": "魔法原子",
              "news": [
                {
                  "title": "追觅被曝考虑变卖人形机器人公司魔法原子",
                  "summary": "12月24日消息，有消息称追觅考虑将旗下孵化的人形机器人公司魔法原子（MagicLab）进行变卖，包括打包出售或降低估值融资，CTO 陈春玉近期离职。魔法原子回应称相关报道不实，目前业务运营和团队运转正常。",
                  "link": "https://c.m.163.com/news/a/LETT5OLH0512B07B.html",
                  "tags": [
                    "人形机器人",
                    "融资"
                  ],
                  "source": "网易",
                  "time": "12月24日消息"
                }
              ]
            },
            {
              "title": "瑞萨电子",
              "news": [
                {
                  "title": "瑞萨电子携手 Atom 开发人形机器人芯片",
                  "summary": "12月24日，日本瑞萨电子宣布与日本人形机器人企业 Atom 合作，将针对其需求开发机体控制、电机控制、传感器信号处理、通信、电源管理等专用芯片，并尝试在生产中导入 Atom 的人形机器人。",
                  "link": "https://finance.sina.com.cn/tech/roll/2026-12-25/doc-inkfirci6499925.shtml",
                  "tags": [
                    "人形机器人",
                    "芯片"
                  ],
                  "source": "新浪科技",
                  "time": "12月24日"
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
              "title": "孙正义",
              "news": [
                {
                  "title": "孙正义：AI 与机器人 2040 年或占全球 GDP 两成",
                  "summary": "12月24日消息，软银创始人孙正义在挪威主权财富基金播客访谈中表示，AI 与机器人到 2040 年可能占全球 GDP 的约 20%，并认为中美 AI 产业将形成相互独立的市场。他同时提醒，模型公司尚未盈利不等于技术无价值，但市场会更关注收入能否覆盖基础设施投入。",
                  "link": "https://t.cj.sina.com.cn/articles/view/7811098225/m1d193e67103301mcll",
                  "tags": [
                    "超级智能",
                    "产业预测"
                  ],
                  "source": "新浪财经",
                  "time": "12月24日消息"
                }
              ]
            },
            {
              "title": "高盛",
              "news": [
                {
                  "title": "高盛：AI 推高内存价格，明年消费电子还要涨价",
                  "summary": "12月24日消息，高盛首席美国经济学家 David Mericle 在报告中称，AI 数据中心对内存等关键部件的需求已将涨价压力传导到消费电子，2027 年这一趋势仍可能延续。报告估计 AI 为美国核心 PCE 通胀贡献约 0.5 个百分点，内存价格今年上涨约 300%。",
                  "link": "https://www.cqrb.cn/news/238/2026-12-24/2852364.html",
                  "tags": [
                    "内存",
                    "通胀"
                  ],
                  "source": "重庆日报",
                  "time": "12月24日消息"
                }
              ]
            },
            {
              "title": "英国就业法庭",
              "news": [
                {
                  "title": "英国就业法庭：AI 生成申诉激增",
                  "summary": "12月24日，英国和威尔士就业法庭庭长 Barry Clarke 表示，AI 生成的申诉数量增长到法官难以及时处理的程度，部分复议申请在判决发布几分钟后即提交。法庭发布 18 页使用指南，要求把 AI 当作辅助工具并逐项核对事实与法律依据。",
                  "link": "https://tech.ifeng.com/c/8z90IBJAvI1",
                  "tags": [
                    "AI监管",
                    "司法"
                  ],
                  "source": "凤凰网",
                  "time": "12月24日"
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
          "date": "2026-12-24",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "110T tokens",
              "change": "↑73%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "33.8T tokens",
              "change": "↓55%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11.2T tokens",
              "change": "↓7%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.61T tokens",
              "change": "↓13%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "6.85T tokens",
              "change": "↓41%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "6.76T tokens",
              "change": "↓30%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "6.31T tokens",
              "change": "↑431%"
            },
            {
              "model": "Hy4 flash",
              "score": "5.84T tokens",
              "change": "↓9%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "5.03T tokens",
              "change": "↓15%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.99T tokens",
              "change": "↑52%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "3.1T tokens",
              "change": "↓7%"
            },
            {
              "model": "Jev 1.14",
              "score": "3.07T tokens",
              "change": "↑2%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "3.01T tokens",
              "change": "↓6%"
            },
            {
              "model": "Jev 1.13",
              "score": "2.88T tokens",
              "change": "↓34%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.79T tokens",
              "change": "↓21%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "2.63T tokens",
              "change": "↑>999%"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "2.54T tokens",
              "change": "↓25%"
            },
            {
              "model": "GLM 5.3",
              "score": "2.44T tokens",
              "change": "↑1%"
            },
            {
              "model": "GPT-6.2 Sol",
              "score": "2.27T tokens",
              "change": "↓13%"
            },
            {
              "model": "Qwen4 35B A3B",
              "score": "2.16T tokens",
              "change": "↑4%"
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
