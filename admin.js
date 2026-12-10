const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-09",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": []
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic禁止用户用Claude破解加密技术",
              "summary": "12月9日，Anthropic在官网宣布，鉴于先进AI模型的数学能力加速提升，正式更新使用政策，即日起禁止用户利用Claude开发新的或改进现有的密码破解方法，以及求解广泛使用的密码技术赖以保障安全的数学问题。相关限制涵盖现行标准加密算法、后量子加密算法及安全通信协议，新防护措施已在Claude Opus 5.5、Fable 5.2和Mythos 5.2模型上线。",
              "link": "https://news.china.com/socialgd/10000169/20261209/50018339.html",
              "tags": [
                "密码学",
                "使用政策"
              ],
              "source": "中华网",
              "time": "12月9日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌发布Nano Banana 3，支持独立图层编辑",
              "summary": "12月9日，谷歌发布新一代图像生成模型Nano Banana 3，支持将图片拆解为背景、物体、文字等独立图层并自动补全被遮挡画面，还支持透明背景输出、可编辑SVG矢量图形和8K高清生成。相比上一代，其4K图片渲染时间缩短约30%。模型将陆续登陆Gemini、Google Flow等产品，API生成1K图片单价与上代持平为0.034美元。",
              "link": "http://finance.sina.com.cn/tech/digi/2026-12-09/doc-inkcnset2759899.shtml",
              "tags": [
                "图像生成",
                "图层编辑"
              ],
              "source": "新浪科技",
              "time": "12月9日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "纽约时报起诉SpaceXSI，指控Grok盗用文章训练",
              "summary": "12月8日消息，据路透社报道，《纽约时报》在旧金山联邦法院对马斯克旗下SpaceXSI提起诉讼，指控其未经许可滥用该新闻机构数百万篇文章来训练AI聊天机器人Grok，索赔数十亿美元，并指控其将网站流量引流至Grok。这是首家美国新闻媒体针对SpaceXSI AI训练问题提起的诉讼。",
              "link": "https://www.tmtpost.com/agent/ai-article/24286",
              "tags": [
                "版权诉讼",
                "Grok"
              ],
              "source": "钛媒体",
              "time": "12月8日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达股东就黄仁勋复职起诉董事会",
              "summary": "12月8日消息，据彭博社报道，英伟达投资者罗布·詹尼斯在特拉华州衡平法院起诉公司董事会，指控董事们违反受托责任，在黄仁勋辞职仅11天后便恢复其CEO职务，且当时针对他的独立调查尚未完成。诉状称董事会屈服于特朗普的压力，11名董事中至少一半缺乏对黄仁勋的充分独立性。",
              "link": "https://m.21jingji.com/timeline/a57210f02dbfabcbd240f314f261d819.html",
              "tags": [
                "治理",
                "股东诉讼"
              ],
              "source": "21财经",
              "time": "12月8日"
            },
            {
              "title": "花旗下调英伟达目标价至190美元，治理隐忧盖过基本面",
              "summary": "12月8日消息，花旗发布英伟达研究报告《治理暂时压倒基本面》，将目标价从240美元下调至190美元，维持买入评级。触发点是申报延迟，英伟达独立董事会调查发现高管利益冲突披露、治理监督与上报程序存在重大缺陷，公司因此推迟10-Q申报，调查涉及CEO黄仁勋与Megaspeed International前高管的关系。",
              "link": "https://www.guruhk.com/live/2797413",
              "tags": [
                "目标价",
                "治理"
              ],
              "source": "格隆汇",
              "time": "12月8日"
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
          "news": [
            {
              "title": "字节组织调整，梁汝波兼任大模型负责人",
              "summary": "12月8日，字节跳动宣布进行新一轮组织架构调整，在保持业务线相对独立的同时推行产品与技术职能化。信息平台业务将抖音、TikTok、头条、番茄小说和红果短剧的产品战略、研发、算法团队整合，分别由支颖、梁宇明、刘作涛负责；AI业务方面由CEO梁汝波兼任大模型部门负责人，「创造力服务平台」负责人谭待向梁汝波汇报。",
              "link": "https://m.nbd.com.cn/articles/2026-12-08/4673081.html",
              "tags": [
                "组织架构",
                "大模型"
              ],
              "source": "每日经济新闻",
              "time": "12月8日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": []
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯WorkBuddy接入苹果办公三件套",
              "summary": "12月9日消息，腾讯WorkBuddy宣布成为国内首个接入苹果办公三件套（Keynote、Pages、Numbers）的办公智能体。借助Apple提供的MCP协议，用户在Mac上完成授权后即可让WorkBuddy直接读取和编辑已打开的文稿，对话中提出的修改会实时显示在原App窗口内，无需来回粘贴。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34656364",
              "tags": [
                "办公智能体",
                "MCP"
              ],
              "source": "澎湃新闻",
              "time": "12月9日"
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
              "title": "AMD",
              "news": [
                {
                  "title": "AMD管理层调整，李飞飞出任首席科学家",
                  "summary": "当地时间12月8日，AMD公布管理层调整，确认执行副总裁兼首席科学家李飞飞将领导AMD研究院，把前沿技术研究和AI模型研究纳入同一团队。李飞飞已于11月随World Labs收购加入AMD，直接向CEO苏姿丰汇报。同时CTO马克·皮珀马斯特升任总裁并兼任CTO，AMD将GPU、架构、芯片设计等纳入扩大的AI部门。",
                  "link": "https://tech.ifeng.com/c/8yicmIksdFZ",
                  "tags": [
                    "高管变动",
                    "AI研究"
                  ],
                  "source": "凤凰网",
                  "time": "当地时间12月8日"
                }
              ]
            },
            {
              "title": "蚂蚁",
              "news": [
                {
                  "title": "蚂蚁整合灵光阿宝团队，加码个人智能体",
                  "summary": "12月8日消息，据《科创板日报》报道，蚂蚁集团进一步聚焦个人智能体领域，近日整合灵光、阿宝产研团队成立新的灵光团队，由灵光负责人蔡伟负责。灵光2.0定位于「能管事的个人AI助理」，上线两周事务托管量超300万项、任务执行量超1100万次，用户规模突破2000万。",
                  "link": "https://m.jiemian.com/article/15421745.html",
                  "tags": [
                    "个人智能体",
                    "灵光"
                  ],
                  "source": "界面新闻",
                  "time": "12月8日"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax发布Code技术报告并开源核心代码",
                  "summary": "12月9日消息，MiniMax发布MiniMax Code技术报告并宣布将核心代码以MIT协议开源。在覆盖软件工程、终端、浏览器、桌面操作和深度检索的230个任务盲测中，MiniMax Code得分57.59%与Claude Code的58.18%无显著差异，但单任务Token消耗降低57.1%、加权成本降低55.1%，并引入Window Freeze等机制减少「上下文税」。",
                  "link": "https://www.php.cn/faq/3538144.html",
                  "tags": [
                    "开源",
                    "编程Agent"
                  ],
                  "source": "PHP中文网",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "生数科技",
              "news": [
                {
                  "title": "生数科技开放Vidu S3权重，可实时驱动数字人",
                  "summary": "12月9日消息，生数科技开放视频生成模型Vidu S3权重，可实时驱动数字人和编辑视频，8张消费级GPU即可跑1080p实时数字人。",
                  "link": "https://my.oschina.net/u/9487999/blog/19829898",
                  "tags": [
                    "开源",
                    "视频模型"
                  ],
                  "source": "开源中国",
                  "time": "12月9日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "智驾险",
              "news": [
                {
                  "title": "国内首个智驾险在北京试点落地",
                  "summary": "12月8日消息，据《财经》杂志报道，国内首个智能网联新能源汽车商业保险在北京开启试点，覆盖L2至L4级智能网联新能源汽车，首批纳入八家车企的372款L2级家用车型，包括北汽、理想、小米、赛力斯、蔚来、吉利、一汽和小鹏。保障场景将高速领航、城市领航、自动泊车及OTA升级等纳入责任范围。",
                  "link": "http://auto.anhuinews.com/rdzx/202612/t20261209_9896239.html",
                  "tags": [
                    "智驾险",
                    "试点"
                  ],
                  "source": "中安在线",
                  "time": "12月8日"
                }
              ]
            },
            {
              "title": "智驾收费",
              "news": [
                {
                  "title": "多家车企对智驾收费与否产生分歧",
                  "summary": "12月9日消息，理想汽车回应称在L2阶段不对高阶辅助驾驶软件额外收费；小鹏计划明年二季度向新购车用户推出图灵AI智驾付费订阅；蔚来ES6的NOP+全域领航辅助按月订阅收费380元。何小鹏谈到高阶功能需要在用车周期内持续投入研发、数据和算力。",
                  "link": "https://finance.cctv.com/2026/12/09/ARTI7ZNKXk2TFj6bNF0cgi1G261209.shtml",
                  "tags": [
                    "智驾收费",
                    "商业模式"
                  ],
                  "source": "央视网",
                  "time": "12月9日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "千寻智能",
              "news": [
                {
                  "title": "千寻智能开源具身基础模型Spirit v1.8",
                  "summary": "12月8日，千寻智能面向全球开源新一代具身基础模型Spirit v1.8。针对操作数据持续增加、能力收益却未必同步增长的「数据虚胖」难题，Spirit v1.8通过协同优化数据质量、多样性与训练配比改善Scaling学习曲线，预训练500小时性能超上代5000小时版本。",
                  "link": "https://tech.ifeng.com/c/8ygxql77EkA",
                  "tags": [
                    "具身智能",
                    "开源"
                  ],
                  "source": "凤凰网",
                  "time": "12月8日"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "曝苹果拟2027年推机械臂版HomeView智能屏",
                  "summary": "12月9日消息，据彭博社报道，苹果正计划在2027年底前推出一款搭载机械臂的HomeView智能家居设备，最快可能于明年6月WWDC亮相。新设备内部代号J595，配备约9英寸屏幕，机械臂可上下左右移动，底座支持360度旋转，苹果希望它成为AI家庭伴侣。现款HomeView售价299美元。",
                  "link": "https://i.ifeng.com/c/8yhlwJFtaS6",
                  "tags": [
                    "机械臂",
                    "智能家居"
                  ],
                  "source": "凤凰网",
                  "time": "12月9日"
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
              "title": "雷鸟创新 C轮",
              "news": [
                {
                  "title": "雷鸟创新完成数亿元C轮融资，德礼高入股",
                  "summary": "12月9日消息，智能眼镜厂商雷鸟创新宣布完成数亿元C轮融资，携手欧洲老牌眼镜集团德礼高，多名老股东超额追投。雷鸟创新全球出货量已突破100万台。",
                  "link": "https://www.stcn.com/article/detail/4371372.html",
                  "tags": [
                    "AI眼镜",
                    "融资"
                  ],
                  "source": "证券时报",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "Viktor B轮",
              "news": [
                {
                  "title": "AI办公助手Viktor融资1亿美元，估值20亿美元",
                  "summary": "12月9日消息，总部位于波兰的AI办公助手Viktor完成由DST领投的1亿美元B轮融资，估值达20亿美元，高于今年5月的4.5亿美元。Viktor致力于打造像虚拟同事一样工作的AI智能体。",
                  "link": "http://news.iheima.com/article-405271.html",
                  "tags": [
                    "AI办公",
                    "融资"
                  ],
                  "source": "i黑马",
                  "time": "12月9日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "段永平",
              "news": [
                {
                  "title": "段永平：Claude已写99%代码，码农工作大概没了",
                  "summary": "12月8日消息，投资人段永平12月7日在社交平台回复网友时表示：「现在还写什么代码啊？Claude已经写了99%的代码了，码农的工作大概是没了啊。」他同时表示AI才开始，未必啥都比人强。此前微软Copilot负责人拉曼纳本月初表示，逐行读写代码的时代已经过去，未来开发者将更多通过自然语言向AI描述软件需求。",
                  "link": "https://app.myzaker.com/news/article.php?pk=6b1768ca8e9f095baf16aa9e",
                  "tags": [
                    "AI编程",
                    "行业观点"
                  ],
                  "source": "ZAKER",
                  "time": "12月8日"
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
          "date": "2026-12-06",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "85.9T tokens",
              "change": "↓14%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.3T tokens",
              "change": "↓1%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12T tokens",
              "change": "↑0%"
            },
            {
              "model": "Hy4 flash * (tencent)",
              "score": "10.7T tokens",
              "change": "↓60%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "9.21T tokens",
              "change": "↑40%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.42T tokens",
              "change": "↑0%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.78T tokens",
              "change": "↑2%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.76T tokens",
              "change": "↑0%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.63T tokens",
              "change": "↑7%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.99T tokens",
              "change": "↓9%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.62T tokens",
              "change": "↑15%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.39T tokens",
              "change": "↓2%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.32T tokens",
              "change": "↑7%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.08T tokens",
              "change": "↑18%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3T tokens",
              "change": "↑1%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.93T tokens",
              "change": "↓16%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.93T tokens",
              "change": "↑14%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.82T tokens",
              "change": "↑9%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.48T tokens",
              "change": "↑69%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.41T tokens",
              "change": "↓13%"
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
