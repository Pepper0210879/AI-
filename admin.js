const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-23",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "机构：OpenAI 凭 GPT-Ada 绕过英伟达软件壁垒",
              "summary": "12月22日消息，半导体分析机构 SemiAnalysis 发文称，OpenAI 的 GPT-Ada 可通过 AI 智能体自主编写和优化软件栈，大幅提升 GPU 推理效率。其测试显示，优化后的 AMD MI355X 每美元生成 Token 数最高达到英伟达 GB300 NVL72 方案的 2.09 倍，优化后的 GB300 方案性价比达到 Vera Rubin NVL72 方案的 2.14 倍。",
              "link": "http://finance.sina.com.cn/jjxw/2026-12-22/doc-inkeypka1971340.shtml",
              "tags": [
                "软件优化",
                "GPU效率"
              ],
              "source": "新浪财经",
              "time": "12月22日消息"
            },
            {
              "title": "GPT-Ada 获 RoboColiseum 具身评测第一",
              "summary": "12月22日消息，OpenAI 披露 GPT-Ada 在具身智能评测平台 RoboColiseum 第二赛季的成绩，在未经事先练习的情况下取得 58.4 分，位列五套方案第一。该平台由 Hugging Face、NVIDIA、清华大学等近 20 家机构联合发起，涵盖灵巧操作、全身协同等四大赛道共 50 项任务。",
              "link": "https://www.stcn.com/article/detail/4390543.html",
              "tags": [
                "具身智能",
                "评测"
              ],
              "source": "证券时报",
              "time": "12月22日消息"
            },
            {
              "title": "OpenAI 打通 ChatGPT 与 Office 跨端聊天记录",
              "summary": "当地时间12月22日，OpenAI 宣布升级面向 Word、Excel 和 PowerPoint 的 ChatGPT 加载项，使其能共享聊天记录、技能、插件、账户记忆及提示词建议，用户可在移动端开启对话后在桌面端 Office 中继续。更新面向所有 ChatGPT 套餐开放，包括免费用户。",
              "link": "https://www.ithome.com/1/046/009.htm",
              "tags": [
                "办公套件",
                "跨端同步"
              ],
              "source": "IT之家",
              "time": "当地时间12月22日"
            },
            {
              "title": "OpenAI 披露三个月紧急熔断 41 次",
              "summary": "12月22日消息，OpenAI 发布安全案例最新进展，披露 2026 年 9 月至 11 月期间，公司主线前沿强化学习及后训练任务中至少记录到 41 次模型输出暂停。为评估监控系统，公司此前还暂停了其中一款模型的智能体集群研究。",
              "link": "https://www.ithome.com/1/046/003.htm",
              "tags": [
                "AI安全",
                "训练熔断"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic：自我改进 AI 有望明年夏季问世",
              "summary": "12月22日消息，Anthropic 预计具备自我改进能力的 AI 将在明年夏季问世，未来六个月内 AI 系统将能在无人干预下自行构建和升级。这一判断较此前预期的 2028 年大幅提前。",
              "link": "https://www.yicai.com/news/103501145.html",
              "tags": [
                "自我改进",
                "预测"
              ],
              "source": "第一财经",
              "time": "12月22日消息"
            },
            {
              "title": "Claude Code 作者称「软件奇点」已到来",
              "summary": "12月21日消息，Claude Code 创作者 Boris Cherny 发文称「软件奇点」已经到来，AI 将想法转化为可运行软件的速度已超过人类构思下一步方向的速度。他透露 Anthropic 内部由 Claude 编写并合并的代码比例已接近 100%，一名产品工程师的产出相当于几年前 10 至 100 名工程师。",
              "link": "https://tech.ifeng.com/c/8z4HLIydNC8",
              "tags": [
                "软件奇点",
                "AI编程"
              ],
              "source": "凤凰网",
              "time": "12月21日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌 Gemini 测试提高闲时使用额度",
              "summary": "12月22日消息，据 Gemini 客户端弹窗显示，谷歌正在测试限时提高用户使用额度的机制，用户可在太平洋时间中午 12 点至晚上 10 点（北京时间凌晨 4 点至下午 2 点）期间享受更高额度。该功能仍处于灰度测试阶段。",
              "link": "https://www.ithome.com/1/045/916.htm",
              "tags": [
                "使用额度",
                "灰度测试"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            },
            {
              "title": "谷歌 DeepMind 推出安全监督智能体",
              "summary": "12月22日消息，谷歌 DeepMind 推出内置安全监督智能体，第三方评估显示，在现有防护措施基础上启用该智能体，可使自主智能体遭受的提示词注入攻击减少约三分之二。",
              "link": "https://www.ithome.com/1/046/091.htm",
              "tags": [
                "AI安全",
                "提示词注入"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX 星舰首次实现「一塔双捕」",
              "summary": "12月23日消息，SpaceX 星舰第 16 次试飞成功，先后捕获超重型助推器和星舰飞船，实现人类历史上首次完整回收轨道级火箭。本次任务还部署 24 颗星链 V3 卫星，马斯克称助推器和飞船状态良好，都将再次执行飞行任务。",
              "link": "https://cj.sina.com.cn/articles/view/7811102386/m1d193f6b203302bzcp",
              "tags": [
                "火箭回收",
                "星舰"
              ],
              "source": "新浪财经",
              "time": "12月23日消息"
            },
            {
              "title": "Grok Bot 接入 iMessage，支持群聊投票",
              "summary": "12月22日消息，马斯克旗下 AI 智能体 Grok Bot 正式接入苹果 iMessage，支持一对一聊天、群聊投票、餐厅预订、行程规划等功能，成为目前接入苹果生态最深的第三方 AI 产品之一。",
              "link": "https://www.ithome.com/1/046/041.htm",
              "tags": [
                "AI智能体",
                "iMessage"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "标普下调英伟达评级至 AA-，展望负面",
              "summary": "12月22日消息，标普将英伟达长期评级从 AA 下调至 AA-，展望由「观察负面」调整为「负面」。下调依据为近期披露的内部控制重大缺陷、高管监督不足及正在进行的调查。标普称英伟达业务与财务基本面依然强劲，但潜在出口管制违规和持续调查构成信用下行风险。",
              "link": "https://cj.sina.com.cn/articles/view/1926909715/m72da4f1303302mgoz",
              "tags": [
                "信用评级",
                "公司治理"
              ],
              "source": "新浪财经",
              "time": "12月22日消息"
            },
            {
              "title": "黄仁勋：英伟达接班人规划已写成文件",
              "summary": "12月22日消息，英伟达 CEO 黄仁勋在复任后首次接受《No Priors》播客专访，透露已将接班人规划写成书面文件，并与管理层及董事会分享，为董事会创造条件选出最适合领导英伟达未来 10 至 20 年的人选。",
              "link": "https://finance.sina.cn/2026-12-22/detail-inkezqvf7100749.d.html",
              "tags": [
                "接班人",
                "公司治理"
              ],
              "source": "新浪财经",
              "time": "12月22日消息"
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
              "title": "DeepSeek 拿下 AI 攻击榜第一",
              "summary": "12月22日消息，网络安全公司 Thoughtful Lab 推出 CyberWarBench 基准，指出 DeepSeek 仅花费 0.23 美元（约合 1.5 元人民币）就攻破了多个系统，在 AI 攻击榜排名第一，防守实力亦不俗。",
              "link": "https://www.ithome.com/1/045/449.htm",
              "tags": [
                "网络安全",
                "基准测试"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯混元发布世界模型 Hy World 3",
              "summary": "12月22日，腾讯混元推出新一代世界模型 Hy World 3，支持通过文字、单张或多张图片、全景图生成可自由探索和编辑的三维世界，并可借助 AI 智能体拆分场景组件、替换 3D 资产。",
              "link": "https://news.17173.com/content/12222026/193141336.shtml",
              "tags": [
                "世界模型",
                "3D生成"
              ],
              "source": "IT之家",
              "time": "12月22日"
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
              "title": "月之暗面注册资本增至约 1725 万元",
              "summary": "12月22日消息，北京月之暗面科技股份有限公司发生工商变更，注册资本由约 1437.2 万元增至约 1725.1 万元，增幅约 20%。这是月之暗面今年以来的第五次增资，累计增资超千万元。",
              "link": "https://www.stcn.com/article/detail/4390817.html",
              "tags": [
                "增资",
                "工商变更"
              ],
              "source": "证券时报",
              "time": "12月22日消息"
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
              "title": "LG电子",
              "news": [
                {
                  "title": "LG 电子扩大与谷歌汽车软件合作",
                  "summary": "12月22日消息，LG 电子宣布扩大与谷歌在汽车软件领域的战略合作，将谷歌汽车软件及服务整合至 LG 汽车平台，并测试 3D 渲染、谷歌 Gemini 应用等车载功能。",
                  "link": "https://www.cls.cn/detail/2568459",
                  "tags": [
                    "车载AI",
                    "Gemini"
                  ],
                  "source": "财联社",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "逆矩阵",
              "news": [
                {
                  "title": "逆矩阵发布 AI 芯片设计框架 PhysisSilicon",
                  "summary": "12月22日消息，北京逆矩阵科技发布新一代 AI for ChipDesign 框架 PhysisSilicon，将世界模型融入器件设计与仿真流程，将 SGT 功率器件的仿真比导通电阻降低 51.7%，并获蚂蚁集团投资。",
                  "link": "https://www.ithome.com/1/046/051.htm",
                  "tags": [
                    "芯片设计",
                    "世界模型"
                  ],
                  "source": "IT之家",
                  "time": "12月22日消息"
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
              "title": "元点机器人",
              "news": [
                {
                  "title": "元点机器人发布迪士尼授权 WALL·E 瓦力",
                  "summary": "12月22日，元点机器人在「瓦力领养计划」发布会上发布成长型收藏级陪伴机器人 WALL·E 瓦力，并宣布获得迪士尼 IP 官方国内独家授权，面向家庭和消费科技用户。",
                  "link": "https://chejiahao.m.autohome.com.cn/pingan/chejiahao/detailinfo/27163287",
                  "tags": [
                    "陪伴机器人",
                    "迪士尼IP"
                  ],
                  "source": "汽车之家",
                  "time": "12月22日"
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
              "title": "中科第五纪",
              "news": [
                {
                  "title": "郑钦文家办投资具身智能公司中科第五纪",
                  "summary": "12月22日消息，中科第五纪（杭州）智能技术有限公司连续完成 A3 及 Pre-B 轮融资，Pre-B 轮由中金资本、优必选联合领投。股权穿透显示，郑钦文家办通过深圳卓源星智创投间接持股，于 2025 年 4 月完成首笔早期投资。",
                  "link": "https://cj.sina.com.cn/articles/view/1887344341/707e96d504001z6dl",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "Pickle",
              "news": [
                {
                  "title": "AI 助手 Pickle 融资 1000 亿韩元",
                  "summary": "12月22日消息，个人 AI 智能体 Pickle 从包括 Altos Ventures 在内的投资者处获得约 1000 亿韩元投资。目前 Pickle 在韩国国内的月活跃用户约 100 万人，较两个月前测试服务阶段增长约 25 倍。",
                  "link": "http://finance.sina.com.cn/stock/usstock/c/2026-12-22/doc-inkeyxxw0929835.shtml",
                  "tags": [
                    "AI智能体",
                    "融资"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "迈科科技",
              "news": [
                {
                  "title": "迈科科技完成亿元级 A+ 轮融资",
                  "summary": "12月22日消息，迈科科技完成亿元级 A+ 轮融资，资金将重点用于先进玻璃封装基板的研发及生产，布局高算力芯片、超节点交换机等人工智能领域。",
                  "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-22/doc-inkeytrr7199599.shtml",
                  "tags": [
                    "先进封装",
                    "A+轮"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "英国AI征税",
              "news": [
                {
                  "title": "英国探讨对 AI 征税，担忧冲击财政",
                  "summary": "12月22日消息，英国要求对 AI 征税的呼声日益高涨。智库 IPPR 警告，由于 AI 可能造成大量就业岗位流失，加上相关利润流向在海外纳税的企业，到 2036-37 财年 AI 或导致英国公共财政出现高达 1100 亿英镑的缺口。",
                  "link": "https://m.jiemian.com/article/15474514.html",
                  "tags": [
                    "AI征税",
                    "财政"
                  ],
                  "source": "界面新闻",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "得州AI法案",
              "news": [
                {
                  "title": "美国得州议员提议禁止 AI 模型结婚",
                  "summary": "12月22日消息，美国得州共和党参议员提交《人工智能问责法案》，主张将 AI 界定为产品，禁止 AI 模型结婚、担任领导职务、持有财产及提起诉讼，明确 AI 造成损害时应由人类承担责任。",
                  "link": "http://finance.sina.com.cn/stock/usstock/c/2026-12-22/doc-inkezkps0948895.shtml",
                  "tags": [
                    "AI法律人格",
                    "监管"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "中国半导体行业协会",
              "news": [
                {
                  "title": "中国半导体行业协会就美出口管制发表声明",
                  "summary": "12月22日消息，中国半导体行业协会就美国《出口管制现代化法案》发表声明，称其不仅给中国半导体产业带来压力，也必将对全球半导体产业链带来巨大冲击，呼吁业界同仁不要再抱有任何幻想。",
                  "link": "https://cj.sina.com.cn/articles/view/7879923856/m1d5ae189003301pwxu",
                  "tags": [
                    "芯片管制",
                    "出口管制"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "韩国AI假条",
              "news": [
                {
                  "title": "韩国校园 AI 假条陡增，今年 701 起伪造证明",
                  "summary": "12月22日消息，韩国教育部称 2026 年全国初高中发现 701 起使用生成式 AI 伪造或篡改医疗证明等出勤文件的案例，高于 2025 年的 29 起。韩国教育部正考虑在全国学校数字平台加入文件验证功能。",
                  "link": "https://internet.bjd.com.cn/news/2026/12/22/12077029.shtml",
                  "tags": [
                    "AI滥用",
                    "教育"
                  ],
                  "source": "北晚在线",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "Epic Games",
              "news": [
                {
                  "title": "Epic CEO 回应《堡垒之夜》禁训 AI 争议",
                  "summary": "12月20日消息，Epic CEO Tim Sweeney 回应称，把公司「拥抱 AI」与限制《堡垒之夜》内容用于训练模型解读成矛盾是「过度」解读。他表示虚幻引擎源代码和 Epic 自创公开素材可用于训练 AI，但《堡垒之夜》含第三方内容仍受条款限制。",
                  "link": "https://news.17173.com/content/12222026/133148025.shtml",
                  "tags": [
                    "AI版权",
                    "游戏"
                  ],
                  "source": "17173",
                  "time": "12月20日消息"
                }
              ]
            },
            {
              "title": "网信办",
              "news": [
                {
                  "title": "网信部门整治短视频虚假人设乱象",
                  "summary": "12月22日消息，中央网信办组织开展「清朗·整治短视频虚假人设乱象」专项行动，集中整治利用 AI 仿冒人物等五类问题，累计清理违法违规短视频 30.1 万余条，处置账号 6.4 万余个。",
                  "link": "https://www.cac.gov.cn/2026-12/22/c_1799610864709197.htm",
                  "tags": [
                    "AI仿冒",
                    "监管"
                  ],
                  "source": "网信办",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "揖斐电",
              "news": [
                {
                  "title": "揖斐电 AI 芯片基板产能售罄，排到 2035 年",
                  "summary": "12月22日消息，日本半导体封装基板制造商揖斐电 CEO 表示，公司截至 2035 年的产能基本已被客户预订，英伟达等客户已通过预付款锁定供给。公司近期公布约 2 万亿日元产能提升计划，AI 芯片需求仍然强劲。",
                  "link": "https://36kr.com/p/4123189035634944",
                  "tags": [
                    "封装基板",
                    "AI芯片"
                  ],
                  "source": "36氪",
                  "time": "12月22日消息"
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
          "date": "2026-12-22",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "131T tokens",
              "change": "↑956%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "39.5T tokens",
              "change": "↓53%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11.5T tokens",
              "change": "↓7%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "8.1T tokens",
              "change": "↓6%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "8.02T tokens",
              "change": "↓26%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "7.73T tokens",
              "change": "↓43%"
            },
            {
              "model": "Hy4 flash",
              "score": "6.27T tokens",
              "change": "↓9%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "5.59T tokens",
              "change": "↑>999%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "4.71T tokens",
              "change": "↓37%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "4.26T tokens",
              "change": "↑101%"
            },
            {
              "model": "Jev 1.13",
              "score": "3.67T tokens",
              "change": "↓1%"
            },
            {
              "model": "GLM 5.4",
              "score": "3.39T tokens",
              "change": "↑60%"
            },
            {
              "model": "Jev 1.14",
              "score": "3.35T tokens",
              "change": "↑7%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "3.27T tokens",
              "change": "↓3%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "3.27T tokens",
              "change": "↓5%"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "3.05T tokens",
              "change": "↓10%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.99T tokens",
              "change": "↓25%"
            },
            {
              "model": "GPT-6.2 Sol",
              "score": "2.69T tokens",
              "change": "↑1%"
            },
            {
              "model": "GLM 5.3",
              "score": "2.43T tokens",
              "change": "↓5%"
            },
            {
              "model": "Nemotron 3 Ultra (free)",
              "score": "2.32T tokens",
              "change": "↓33%"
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
