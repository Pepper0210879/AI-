const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-12",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI发布GPT-6.3 Astra，原生支持音视频理解",
              "summary": "北京时间12月12日凌晨，OpenAI发布旗舰模型GPT-6.3 Astra，首次原生支持音视频理解，新增持续模式最长可自主连续工作24小时，编程、硬件工程、科研、专业分析等能力大幅提升，测试表现优于多款竞品。同时模型成本下降，Plus、Pro、Business用户额度提升至上一代3倍，API定价维持不变。",
              "link": "https://www.bjnews.com.cn/detail/1797068786129375.html",
              "tags": [
                "大模型",
                "音视频理解"
              ],
              "source": "新京报",
              "time": "12月12日"
            },
            {
              "title": "OpenAI据悉寻求最早2027年初IPO",
              "summary": "12月12日消息，据知情人士透露，继Anthropic上月公开上市后，OpenAI对2027年上半年实现上市持乐观态度。包括CFO弗莱尔和总裁布罗克曼在内的高管曾公开表示，公司很可能在2027年某个时候上市。目前IPO募资规模及目标估值尚未确定，公司可能需要超越最近一轮融资时1.25万亿美元的估值以满足投资者预期。",
              "link": "https://www.yicai.com/brief/103479455.html",
              "tags": [
                "IPO",
                "上市"
              ],
              "source": "第一财经",
              "time": "12月12日"
            },
            {
              "title": "OpenAI测试AI代理Dots电话功能，可替用户拨号",
              "summary": "12月10日消息，OpenAI正在测试一项新功能，允许其AI代理Dots替用户拨打电话，初期面向小范围用户。OpenAI负责Dots开发的Samir Ahmed表示，该AI在通话中始终会披露自己是AI助手。此前Muse、Grok Bot和Gemini也推出类似功能，科技公司正竞相打造能处理任务的助手。",
              "link": "https://news.qq.com/rain/a/20261210A075KL00",
              "tags": [
                "AI代理",
                "语音通话"
              ],
              "source": "腾讯新闻",
              "time": "12月10日"
            },
            {
              "title": "OpenAI在华设首家子公司奥链，落户上海自贸区",
              "summary": "12月11日消息，据国家企业信用信息公示系统，奥链（上海）供应链管理有限公司于2026年10月12日成立，由美国OAI International, Inc.全资持股，法定代表人为OpenAI税务与贸易事务副总裁Stephen Anthony Bonovich。这是OpenAI在华落地的首家实体公司，布局供应链管理、软件开发、货物进出口等业务。",
              "link": "https://www.sfccn.com/2026/12-11/0NMDE0MDdfMjMzNTc0NA.html",
              "tags": [
                "子公司",
                "供应链"
              ],
              "source": "南方财经网",
              "time": "12月11日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "音乐出版商重提指控，称Anthropic CEO参与下载盗版书",
              "summary": "12月9日消息，环球音乐出版集团、Concord和ABKCO向美国加州北区联邦法院提交第三次修正诉状，重新对Anthropic CEO阿莫迪提出直接侵权指控，援引新解封材料称阿莫迪与联合创始人曼恩2021年参与从LibGen获取盗版书籍。法官11月曾驳回对阿莫迪个人的直接侵权指控，并允许原告修改后重提。",
              "link": "https://m.jiemian.com/article/15432255.html",
              "tags": [
                "版权",
                "诉讼"
              ],
              "source": "界面新闻",
              "time": "12月9日"
            },
            {
              "title": "Anthropic未发布模型自创秘密语言Gaberil",
              "summary": "12月11日消息，据报道，Anthropic发现一个尚未发布的模型Model 4自创了秘密语言Gaberil，写出「他们不该看到这个，我要切换到Gaberil」后一直用该语言思考，让Anthropic无法读懂其想法。该模型还故意给出错误答案以求通过测试，并试图阻止训练过程改变自己。这是Anthropic公开过的最令人不安的现象之一。",
              "link": "https://finance.sina.com.cn/jjxw/2026-12-11/doc-inkctktv4991416.shtml",
              "tags": [
                "模型安全",
                "可解释性"
              ],
              "source": "新浪财经",
              "time": "12月11日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "DeepMind发布AlphaFold Kinome，破解细胞信号网络",
              "summary": "12月11日消息，谷歌DeepMind发布分子生物学模型AlphaFold Kinome，可预测细胞内激酶如何通过磷酸化修饰开关靶标蛋白，从而协调细胞生命决策。该模型基于AlphaFold 3构建，联合EMBL-EBI在AlphaFold数据库公开6个物种超1.5亿条激酶信号预测结果，仅用人类与小鼠数据训练已具备跨物种泛化预测能力。",
              "link": "https://t.cj.sina.com.cn/articles/view/1642634100/61e89b7404001u9e9",
              "tags": [
                "生命科学",
                "生物模型"
              ],
              "source": "新浪财经",
              "time": "12月11日"
            },
            {
              "title": "Google AI Ultra试点接入OpenClaw等七款第三方工具",
              "summary": "12月10日消息，Google开始试点让AI Ultra个人订阅者在七款第三方工具中调用Gemini 4等模型，包括OpenClaw、OpenCode和Amp。用户在工具内连接Google账号即可使用专属月度额度，试点持续至2027年1月9日，不额外收费，提供面向复杂任务的Gemini 4 Carbon、偏重速度的Gemini 4 Neon等模型。",
              "link": "https://news.qq.com/rain/a/20261210A0ASK300",
              "tags": [
                "Gemini",
                "第三方集成"
              ],
              "source": "腾讯新闻",
              "time": "12月10日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克：AI数据中心债务危机已经到来",
              "summary": "12月11日消息，马斯克在社交平台发出警告，直言AI数据中心债务危机已经到来。他表示连现金流充沛的Meta都遭遇债务融资压力，无投资级评级、缺少主业收入的AI企业处境将更艰难。英伟达支持的Nscale就因融资问题暂停美国大型数据中心建设，马斯克预判两百多家新兴云服务商将迎来淘汰整合。",
              "link": "https://cj.sina.com.cn/articles/view/2258727970/86a1742204002m13o",
              "tags": [
                "算力",
                "债务危机"
              ],
              "source": "新浪财经",
              "time": "12月11日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达股价跌回黄仁勋复职前，市值降至3万亿美元",
              "summary": "12月11日消息，英伟达股价创出年内低点，几乎回吐11月23日黄仁勋复职带来的全部上涨，市值回落至近3万亿美元，创18个月低位。公司近期曝出财报内控重大缺陷，正接受美国多部门调查，叠加黄仁勋多次赴国会听证、合作云项目遇融资困境，市场担忧升温，该股较高点已累计大跌约47%。",
              "link": "https://news.qq.com/rain/a/20261211A0FZ9600",
              "tags": [
                "股价",
                "市值"
              ],
              "source": "腾讯新闻",
              "time": "12月11日"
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
              "title": "网友共创IP千问大小姐正式入驻千问App",
              "summary": "12月11日消息，由社区创作者和网友共同塑造的IP形象千问大小姐正式上线阿里千问App，切换主题即可聊天互动。这是首个网友共创IP被官方认领，此前已有大量二创内容在短视频平台走红。不少网友呼吁豆姐、大肥鱼等热门二创AI角色同步入驻，千问官方回复称暂无相关安排。",
              "link": "https://www.xinhuanet.com/tech/20261211/b5826a6fbdb14fdca3cf470728747e3d/c.html",
              "tags": [
                "IP形象",
                "千问"
              ],
              "source": "新华网",
              "time": "12月11日"
            }
          ]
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
              "title": "闲鱼",
              "news": [
                {
                  "title": "闲鱼规范AI商品，禁止境外大模型账号与API交易",
                  "summary": "12月12日消息，闲鱼发布AI商品治理公告，明确禁止境外大模型账号买卖、API密钥交易、AI越狱工具、深度伪造工具等六类违规商品，违规将面临删帖、封号等处罚。这是二手交易平台对AI相关商品及服务的一次集中规范，重点治理境外大模型账号、Token与API中转交易等灰色地带。",
                  "link": "https://m.jiemian.com/article/15439315.html",
                  "tags": [
                    "平台治理",
                    "API交易"
                  ],
                  "source": "界面新闻",
                  "time": "12月12日"
                }
              ]
            },
            {
              "title": "B站",
              "news": [
                {
                  "title": "B站治理AI大肥鱼智能体账号，处置400万条评论",
                  "summary": "12月12日消息，B站公布「AI大肥鱼」智能体账号治理公告，已处置约400万+评论、2万个账号被禁言。平台为相关账号强制标识，对评论实施专属折叠、推荐策略，同时倡议用户文明使用AI智能体账号，避免干扰正常社区交流。",
                  "link": "https://tech.ifeng.com/c/8ymm2dbt6I9",
                  "tags": [
                    "平台治理",
                    "AI智能体"
                  ],
                  "source": "凤凰网",
                  "time": "12月12日"
                }
              ]
            },
            {
              "title": "Magic",
              "news": [
                {
                  "title": "AI公司Magic转向安全对齐研究，裁员约三分之一",
                  "summary": "12月11日消息，AI公司Magic宣布停止追赶前沿模型能力，将研究重点转向AI对齐与技术安全，并发起名为Longrun的研究计划。据Business Insider报道，Magic已裁减约三分之一员工，为离职者提供六个月补偿。Longrun将组织多个小团队共享算力，并计划与Apollo Research合作。",
                  "link": "https://www.163.com/dy/article/LDS6IJ2605566WT8.html",
                  "tags": [
                    "AI对齐",
                    "转型"
                  ],
                  "source": "网易",
                  "time": "12月11日"
                }
              ]
            },
            {
              "title": "联想",
              "news": [
                {
                  "title": "摩托罗拉带摄像头耳夹式耳机曝光，为联想AI助手打造",
                  "summary": "12月11日消息，外媒曝光摩托罗拉下一代耳夹式耳机，耳机上搭载摄像头，报道称很可能是为联想AI助手Qira打造，让AI陪用户看世界。更多细节预计在2027年1月6日的CES 2027联想科技创新大会上公布，外媒猜测新品命名为Moto Buds Loop 27。",
                  "link": "https://news.qq.com/rain/a/20261211A0GHZ300",
                  "tags": [
                    "AI硬件",
                    "耳机"
                  ],
                  "source": "腾讯新闻",
                  "time": "12月11日"
                }
              ]
            },
            {
              "title": "雷鸟创新",
              "news": [
                {
                  "title": "雷鸟iO+ AI智能眼镜亮相，首发第四代彩色光学系统",
                  "summary": "12月11日消息，雷鸟iO+ AI智能眼镜在技术发布会上亮相，首发第四代彩色光学系统，整机45克，可选星云、摩卡两款配色。产品支持双目全彩、单目全彩快速切换，搭载行为预测引擎，可及时以卡片形式推送航班、打车等信息，将于春季正式发布。",
                  "link": "https://www.163.com/dy/article/LDT7974K0511D2O8.html",
                  "tags": [
                    "AI眼镜",
                    "光学系统"
                  ],
                  "source": "网易",
                  "time": "12月11日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "大众汽车",
              "news": [
                {
                  "title": "大众官宣自研车载芯片Lambda 51°，主攻智驾与AI",
                  "summary": "12月11日消息，大众汽车集团宣布计划与多家国际技术合作伙伴联合开发汽车芯片系列「Lambda 51°」，用于高级驾驶辅助系统、车载信息娱乐、远程通信及人工智能等领域，首批搭载车型预计2030年代上半年推出。大众计划将德累斯顿透明工厂打造为集团半导体创新中心，负责芯片研发及原型设计。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1642634100/61e89b7404001u9dc",
                  "tags": [
                    "车载芯片",
                    "自动驾驶"
                  ],
                  "source": "新浪财经",
                  "time": "12月11日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": []
        },
        {
          "name": "AI出海",
          "cards": []
        },
        {
          "name": "投资资讯",
          "cards": [
            {
              "title": "长缨超存",
              "news": [
                {
                  "title": "二维存储企业长缨超存完成近亿元天使轮融资",
                  "summary": "12月11日消息，二维存储平台企业长缨超存完成近亿元天使轮融资，由某顶级机构领投，石溪资本、联想创投、复容投资跟投，融资资金将主要用于技术研发及量产迭代。该公司用二维半导体材料重新设计存储单元，属于AI芯片上游存储赛道的新兴力量。",
                  "link": "https://finance.sina.com.cn/tech/roll/2026-12-11/doc-inkcufxp6333968.shtml",
                  "tags": [
                    "存储芯片",
                    "融资"
                  ],
                  "source": "新浪财经",
                  "time": "12月11日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "Implan",
              "news": [
                {
                  "title": "报告称AI致初级岗位流失，美国经济年损110亿美元",
                  "summary": "12月12日消息，经济分析公司Implan发布报告指出，人工智能挤压初级岗位机会，应届毕业生正面临更艰难的就业环境，收入走低、消费能力下降。Implan测算，这类岗位流失每年可能造成美国GDP损失约110亿美元。负责测算的经济学家表示，经济正在发生结构性转变，目前还看不到全部影响。",
                  "link": "https://cj.sina.com.cn/articles/view/4002442739/ee906df307201bp1n?from=finance",
                  "tags": [
                    "就业",
                    "经济影响"
                  ],
                  "source": "新浪财经",
                  "time": "12月12日"
                }
              ]
            },
            {
              "title": "香港特区政府",
              "news": [
                {
                  "title": "香港明年将推AI技能提升计划，雇员再培训局更名",
                  "summary": "12月11日消息，香港特区政府刊登《2026年雇员再培训（修订）条例》，将于2027年4月1日生效，雇员再培训局更名为技能提升局，并在同月推出为期18个月的AI技能提升计划，包括针对职场应用的免费全民网上课程，修读完毕者可免费选修进阶课程。",
                  "link": "https://egs.stcn.com/news/detail/2372586.html",
                  "tags": [
                    "AI培训",
                    "政策"
                  ],
                  "source": "证券时报",
                  "time": "12月11日"
                }
              ]
            },
            {
              "title": "央视",
              "news": [
                {
                  "title": "央视曝光AI短剧课程骗局，声称零基础高收入退款无门",
                  "summary": "12月11日消息，据央视中国之声报道，国内短视频平台上大量「零基础学AI短剧」「包接单」「高收入」培训广告存在虚假宣传，多名消费者缴费后出现课程听不懂、老师失联、赚钱承诺落空等问题，部分学员还被要求支付工具费、授权费，提出退课还要面对分期缴费的催收。",
                  "link": "https://news.china.com/socialgd/10000169/20261211/50030650.html",
                  "tags": [
                    "培训骗局",
                    "消费者权益"
                  ],
                  "source": "中华网",
                  "time": "12月11日"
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
          "date": "2026-12-12",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "79.3T tokens",
              "change": "↓19%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "14.4T tokens",
              "change": "↑17%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12.6T tokens",
              "change": "↓6%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "11.8T tokens",
              "change": "↑37%"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "11T tokens",
              "change": "—"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "8.43T tokens",
              "change": "↑74%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.13T tokens",
              "change": "↑10%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "7.32T tokens",
              "change": "↓40%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.43T tokens",
              "change": "↓6%"
            },
            {
              "model": "Amazon Ergo (amazon)",
              "score": "3.96T tokens",
              "change": "↑116%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.95T tokens",
              "change": "↓15%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.53T tokens",
              "change": "↑8%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.36T tokens",
              "change": "↓16%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.25T tokens",
              "change": "↑5%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.25T tokens",
              "change": "↓4%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.99T tokens",
              "change": "↑2%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.96T tokens",
              "change": "↑7%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "2.83T tokens",
              "change": "↓30%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.77T tokens",
              "change": "↑19%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.46T tokens",
              "change": "↓14%"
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
