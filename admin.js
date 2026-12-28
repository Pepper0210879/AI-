const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';
const API_ENDPOINT_STORAGE = 'chatbot-api-endpoint';
const API_KEY_STORAGE = 'chatbot-api-key';
const API_PROVIDER_STORAGE = 'chatbot-api-provider';
const API_MODEL_STORAGE = 'chatbot-api-model';
const API_PROXY_STORAGE = 'chatbot-api-proxy';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-28",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 公布 8 篇新预印本，宣称证明强形式 BSD 猜想",
              "summary": "12月27日消息，OpenAI 更新公开数学研究仓库，新增 8 篇标注日期为 12 月 25 日的预印本，称其内部尚未发布的模型给出了千禧年难题之一 BSD 猜想的强形式证明，并将结果推广到数域上的阿贝尔簇。除此前公布的秩形式外，此次还给出了 L 函数展开后第一个非零项的系数公式，各篇手稿验证进度不同，仍有待数学界独立检验。",
              "link": "https://36kr.com/p/4131157877647112",
              "tags": [
                "数学",
                "预印本",
                "BSD猜想"
              ],
              "source": "36氪",
              "time": "12月27日消息"
            },
            {
              "title": "OpenAI 亲自下场造人形机器人，电机电池都要自研",
              "summary": "12月27日消息，OpenAI 官网近期上线多个机器人研发岗位，涵盖计算硬件、电气工程、运动控制、机械设计及制造工程等方向，工作地点主要位于美国旧金山。其中一则招聘明确提及，工程师将负责开发用于驱动 OpenAI 人形机器人的 AI 推理计算系统。除推理计算系统外，公司还在招募电池管理、电机和执行器研发工程师，部分岗位要求具备机器人硬件量产经验，但目前尚未公布自研人形机器人的外观、规划及量产时间表。",
              "link": "https://finance.sina.cn/tech/2026-12-27/detail-inkfqynv4993609.d.html",
              "tags": [
                "人形机器人",
                "招聘",
                "硬件"
              ],
              "source": "新浪财经",
              "time": "12月27日消息"
            },
            {
              "title": "美国参议员质问奥特曼：囤枪和黄金，你们知道什么我们不知道的事",
              "summary": "12月28日消息，美国联邦参议员伯尼·桑德斯在社交平台 X 上发文，质疑 OpenAI 首席执行官萨姆·奥特曼等亿万富翁为何在为「世界末日」作准备。桑德斯称，奥特曼已囤积枪支、黄金、抗生素和防毒面具，如今又为其住宅加装一套造价 140 万美元的太阳能供电系统，以及备用发电机、储水罐和丙烷储备设施。",
              "link": "https://m.jrj.com.cn/madapter/finance/2026/12/28074259673540.shtml",
              "tags": [
                "AI安全",
                "奥特曼",
                "质疑"
              ],
              "source": "金融界",
              "time": "12月28日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 被曝从东亚扫货超 850 吨实体书，扫描后销毁",
              "summary": "12月28日消息，据央视新闻报道，美国 AI 公司 Anthropic 被曝将其触角伸至东亚，从韩国、日本及中国台湾地区购入合计超过 850 吨、约数十万册的纸质书，扫描投喂 AI 后销毁。购买实体书、拆脊扫描后销毁，已成为美国人工智能公司以更低成本获取语料的途径。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34780956",
              "tags": [
                "版权",
                "训练数据",
                "书籍"
              ],
              "source": "澎湃新闻",
              "time": "12月28日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌限制 Gemini 协助破解加密系统",
              "summary": "12月27日，谷歌 DeepMind 宣布，已为最新 Gemini 模型 Carbon 和 Neon 上线防护机制，防止用户利用它们破解主流加密软件，并将更新禁止使用条款，明确禁止借助其模型破解这类加密技术。谷歌表示，这套防护机制只针对少量特定提问，安全团队仍可使用 Gemini 完成向后量子加密迁移的代码开发，模型也可用于密码分析相关课程学习。",
              "link": "http://finance.sina.com.cn/roll/2026-12-28/doc-inkfrrkr5342098.shtml",
              "tags": [
                "Gemini",
                "加密",
                "安全"
              ],
              "source": "新浪财经",
              "time": "12月27日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": []
        },
        {
          "name": "NVIDIA",
          "news": []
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
          "news": []
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯网盘内测名额开始发放，面向 AI 智能体提供 5GB 存储",
              "summary": "12月27日消息，腾讯网盘开始向内测申请用户发放名额，普通用户免费提供 5GB 存储空间，升级 Buddy One 会员可享 1TB 容量。该网盘主要面向 AI 智能体，作为旗下 WorkBuddy 套件统一的存储平台，可连接腾讯文档、WorkBuddy 资料库等服务，支持 WorkBuddy 桌面版、DeepSeek Harness 和 OpenClaw 等智能体调用，用户还可通过 MCP 协议接入更多工具。",
              "link": "https://tech.ifeng.com/c/8zCP53mX78c",
              "tags": [
                "AI Agent",
                "存储",
                "内测"
              ],
              "source": "凤凰网",
              "time": "12月27日消息"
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
              "title": "苹果",
              "news": [
                {
                  "title": "苹果手表 AI 功能再陷隐私争议，不存录音也可能涉嫌窃听",
                  "summary": "12月27日消息，苹果为 Apple Watch Series 12 和 Ultra 4 开发的 Siri Recap 与 Live Rewind 两项 AI 功能再次引发隐私争议。美国法律专家指出，即便设备不保存录音，未经允许获取他人私密谈话内容也可能违反当地联邦窃听法。苹果此前解释原始音频在芯片内处理完成后立即删除，但仍决定推迟两项功能正式发布，初期仅支持英语，暂不在中国及欧盟市场推出。",
                  "link": "https://tech.ifeng.com/c/8zBqiiiWum5",
                  "tags": [
                    "隐私",
                    "Apple Watch",
                    "AI摘要"
                  ],
                  "source": "凤凰网",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "Mistral",
              "news": [
                {
                  "title": "法国 AI 公司 Mistral 遭网络攻击，Vibe 沙盒环境被入侵",
                  "summary": "12月28日消息，法国人工智能公司 Mistral AI 已开始通知部分客户，其云端基础设施遭遇网络攻击，旗下 AI 助手 Vibe 的部分工作环境被未经授权的第三方访问。此次事件涉及 Vibe Code 和 Vibe Work 两款产品，可能泄露的信息包括项目源代码、上传的文档、历史聊天记录及 API 密钥等。公司尚无法确认攻击者具体获取了哪些数据，建议受影响用户更换登录凭据。",
                  "link": "https://www.ithome.com/1/048/271.htm",
                  "tags": [
                    "网络安全",
                    "数据泄露",
                    "Mistral"
                  ],
                  "source": "IT之家",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "摩尔线程",
              "news": [
                {
                  "title": "北京移动千卡级「京芯」智算中心投运，摩尔线程提供算力底座",
                  "summary": "12月28日消息，北京移动千卡级「京芯」智算中心一期正式点亮，以摩尔线程 MTT S5000 训推一体全功能 GPU 为算力底座，一期部署 1500P AI 算力，最高可形成一万亿个 GLM 类大模型词元的日产能，首月即实现满载。",
                  "link": "https://finance.sina.cn/stock/jdts/2026-12-28/detail-inkfrzym5241309.d.html",
                  "tags": [
                    "智算中心",
                    "GPU",
                    "算力"
                  ],
                  "source": "新浪财经",
                  "time": "12月28日消息"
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
                  "title": "比亚迪发布天神之眼 C 城市领航，超 300 万车主终身免费",
                  "summary": "12月27日消息，比亚迪发布天神之眼 C 城市领航（视觉版），启动公司迄今规模最大的一次 OTA 升级，涉及超过 300 万名车主。比亚迪集团高级副总裁杨冬生宣布，天神之眼 C 智能辅助驾驶终身免费，智能泊车功能由比亚迪终身兜底。该系统采用纯视觉方案，算力 100 TOPS，首批升级当天启动，覆盖钛 7、汉、宋 Pro、海豚和海狮 06。",
                  "link": "https://www.yicai.com/brief/103508523.html",
                  "tags": [
                    "智驾",
                    "OTA",
                    "视觉方案"
                  ],
                  "source": "第一财经",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "地平线",
              "news": [
                {
                  "title": "比亚迪追加投资地平线，合作拓展到具身智能",
                  "summary": "12月27日消息，地平线披露，比亚迪拟斥资约 3.9 亿港元增持，双方还在 12 月 25 日签下为期五年的战略合作框架协议，计划把合作从智能驾驶、智能座舱和车规级芯片拓展到具身智能。比亚迪拟以每股 3.439 港元认购约 1.134 亿股 B 类普通股，若认股权证全部行权，投资总额将达到约 7.8 亿港元。",
                  "link": "http://finance.sina.com.cn/wm/2026-12-27/doc-inkfqpwu5870539.shtml",
                  "tags": [
                    "投资",
                    "智驾芯片",
                    "具身智能"
                  ],
                  "source": "新浪财经",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏极睿智芯与斯年智驾、均联智行签三方合作，推 L4 物理 AI 方案",
                  "summary": "12月28日消息，小鹏集团旗下极睿智芯与斯年智驾、均胜电子旗下均联智行签署三方战略合作框架协议，将基于小鹏图灵 AI 芯片联合开发高算力域控制器，并推出 L4 级重载物理 AI 解决方案。小鹏集团董事长何小鹏随后发文称，2027 年起小鹏将从以 2C 硬件为主，积极进入 2C 硬件 + 2C 软件 + 2B 面向全球合作的新商业模式。",
                  "link": "https://c.m.163.com/news/a/LF7PHMLT0519D45U.html",
                  "tags": [
                    "图灵芯片",
                    "L4",
                    "商业模式"
                  ],
                  "source": "网易",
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
              "title": "智元",
              "news": [
                {
                  "title": "智元机器人 12 月 29 日首发超拟人机器人 NORA，定位「具身偶像」",
                  "summary": "12月27日消息，智元机器人发布新品预告，宣布将于 12 月 29 日下午 2 点 30 分正式发布超拟人智能机器人 NORA，并将其定位为全球首个「具身偶像」。从目前公布的信息看，NORA 将重点探索机器人的拟人化外观、动作表现和人机互动能力，进一步拓展人形机器人在文化娱乐领域的应用。此前智元已多次让机器人登上舞台。",
                  "link": "https://www.bbtnews.com.cn/2026/1227/615348.shtml",
                  "tags": [
                    "人形机器人",
                    "具身智能",
                    "发布"
                  ],
                  "source": "北京商报",
                  "time": "12月27日消息"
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
              "title": "a16z",
              "news": [
                {
                  "title": "a16z 被曝投资 AI「脱衣」软件",
                  "summary": "12月26日消息，据英国《金融时报》中文网报道，风投巨头安德里森·霍洛维茨（a16z）已向提供露骨对话或图像的人工智能公司投资数亿美元，其中一些公司允许用户虚拟脱去照片中人物的衣服，或提供有性暗示的聊天功能。a16z 创立于 2009 年，是全球规模最大、投资最活跃的风险投资公司之一，持有 SpaceX、OpenAI、Databricks 和 Anduril 的股份。",
                  "link": "https://www.gamersky.com/news/202612/2280488.shtml",
                  "tags": [
                    "投资",
                    "AI应用",
                    "争议"
                  ],
                  "source": "游民星空",
                  "time": "12月26日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "AI人才流失",
              "news": [
                {
                  "title": "OpenAI、Anthropic、DeepMind 今年至少 16 名研究员离职",
                  "summary": "12月26日消息，据统计，自今年 2 月以来，OpenAI、Anthropic 和谷歌 DeepMind 已有至少 16 名研究人员和工程师离职。翻看其中多人的辞职声明，字里行间透露出对 AI 发展速度的焦虑，有人担心人类很快会失去对 AI 的控制，有人怀疑自己供职公司的价值。为此 TechCrunch 专门造了一个新词「Pace-quitting」，用来形容这股因 AI 发展过快而掀起的离职潮。",
                  "link": "https://www.21jingji.com/article/20261226/herald/d0c680b924416c07688f2d2c9cd44b4d.html",
                  "tags": [
                    "离职",
                    "人才",
                    "AI焦虑"
                  ],
                  "source": "21世纪经济报道",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "AI短剧",
              "news": [
                {
                  "title": "抖音将限制同质化 AI 短剧上传数量",
                  "summary": "12月26日消息，抖音集团短剧创作者中心发布「同质化 AI 剧治理公告」，将对大量发布严重同质化内容的账号实施上传数量限制，首批限制通知定于 12 月 28 日通过站内信发送。平台每月对相关账号及关联主体识别，当月可上传新剧数量根据上月上架作品中扣除严重同质化作品数量计算。DataEye 数据显示，10 月抖音旗下平台约 23.59 万部原生 AI 短剧中，91.6% 当月新增播放量未超 100 万。",
                  "link": "http://finance.sina.com.cn/stock/t/2026-12-26/doc-inkfmuam6546925.shtml",
                  "tags": [
                    "AI短剧",
                    "治理",
                    "同质化"
                  ],
                  "source": "新浪财经",
                  "time": "12月26日消息"
                }
              ]
            },
            {
              "title": "纳德拉",
              "news": [
                {
                  "title": "微软 CEO 纳德拉：AI 能否让人们过得更好，我也说不准",
                  "summary": "12月28日消息，微软 CEO 萨提亚·纳德拉在谈及人工智能发展前景时，将当下的 AI 热潮与文艺复兴时期相提并论。不过当被问及这场技术变革能否让人们过上更好的生活时，他并未给出肯定答案。纳德拉认可 AI 规模定律带来的技术突破，但对这些进步能否真正改善普通人生活仍持谨慎态度，认为技术抱负最终要回到「给人们日常生活带来什么改变」这一具体问题上。",
                  "link": "https://sina.cn/news/detail/5381017567495692.html",
                  "tags": [
                    "观点",
                    "微软",
                    "AI前景"
                  ],
                  "source": "新浪",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "全球IPO",
              "news": [
                {
                  "title": "全球 IPO 资金向 AI 企业集中，2026 年募资翻番至 3806 亿美元",
                  "summary": "12月27日消息，全球新股发行（IPO）市场中，资金明显向人工智能企业集中。2026 年相关募资规模较上年翻番，达到 3806 亿美元（约合 61 万亿日元），其中 Anthropic、SpaceX 两家公司的募资额占到总量的一半。另一方面，非科技领域募资规模下滑，市场表现冷暖分化。",
                  "link": "https://video.sina.com.cn/p/finance/2026-12-27/detail-inkfpstr0911140.d.html",
                  "tags": [
                    "IPO",
                    "融资",
                    "AI"
                  ],
                  "source": "新浪财经",
                  "time": "12月27日消息"
                }
              ]
            },
            {
              "title": "人工智能法",
              "news": [
                {
                  "title": "人工智能法草案提请全国人大常委会初次审议",
                  "summary": "12月28日消息，《中华人民共和国人工智能法（草案）》提请十四届全国人大常委会第二十六次会议初次审议。这是我国首部人工智能领域专门法律草案，标志着人工智能治理立法进入新阶段，将为生成式人工智能、算法推荐等应用划出规范框架。",
                  "link": "https://app.xinhuanet.com/news/article.html?articleId=20261228f895464153e04f6c82c9b9446caace8a",
                  "tags": [
                    "立法",
                    "AI治理",
                    "政策"
                  ],
                  "source": "新华网",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "AI芯片出口",
              "news": [
                {
                  "title": "特朗普拒绝签署涉华 AI 芯片出口管制法案",
                  "summary": "12月28日消息，特朗普态度再反转，宣布拒绝签署涉华 AI 芯片出口管制法案，但允许其自动生效。特朗普称该法案「没有必要」且会严重损害美中关系，并表示「几乎所有的芯片都是在中国台湾制造的」。",
                  "link": "https://c.m.163.com/news/a/LF7H61940550WHYR.html",
                  "tags": [
                    "芯片",
                    "出口管制",
                    "政策"
                  ],
                  "source": "网易",
                  "time": "12月28日消息"
                }
              ]
            },
            {
              "title": "辛顿",
              "news": [
                {
                  "title": "「AI 教父」辛顿预警：2027 年 AI 行业或遇切尔诺贝利级事故",
                  "summary": "12月28日消息，「AI 教父」杰弗里·辛顿在节目中发出警示，称 2026 年 Hugging Face 入侵事件已是 AI 风险预警，他预测 2027 年 AI 或酿成大规模危机，政界届时才会认真应对。辛顿长期呼吁对前沿 AI 进行更严格的监管。",
                  "link": "http://finance.sina.com.cn/stock/bxjj/2026-12-28/doc-inkfrzyi4639266.shtml",
                  "tags": [
                    "AI安全",
                    "辛顿",
                    "预警"
                  ],
                  "source": "新浪财经",
                  "time": "12月28日消息"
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
          "date": "2026-12-28",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "118T tokens",
              "change": "↑7%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "29.1T tokens",
              "change": "↓42%"
            },
            {
              "model": "Hy4.1 flash",
              "score": "13.9T tokens",
              "change": "—"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "10.4T tokens",
              "change": "↓11%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.69T tokens",
              "change": "↓9%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "6.52T tokens",
              "change": "↓29%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "6.51T tokens",
              "change": "↑76%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "5.2T tokens",
              "change": "↑8%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "4.98T tokens",
              "change": "↓44%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.56T tokens",
              "change": "↓3%"
            },
            {
              "model": "Hy4 flash",
              "score": "3.48T tokens",
              "change": "↓45%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "3.12T tokens",
              "change": "↑217%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "2.9T tokens",
              "change": "↓12%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "2.73T tokens",
              "change": "↓18%"
            },
            {
              "model": "Jev 1.13",
              "score": "2.56T tokens",
              "change": "↓40%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.46T tokens",
              "change": "↓23%"
            },
            {
              "model": "GLM 5.3",
              "score": "2.4T tokens",
              "change": "↑3%"
            },
            {
              "model": "MiniMax M4",
              "score": "2.31T tokens",
              "change": "↑80%"
            },
            {
              "model": "Decider V1.3 (free)",
              "score": "2.3T tokens",
              "change": "↑161%"
            },
            {
              "model": "Qwen4 35B A3B",
              "score": "2.13T tokens",
              "change": "↓6%"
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
}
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
