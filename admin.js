const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-03",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 向 Plus 及欧洲用户开放 Dots 智能体",
              "summary": "12月2日，OpenAI宣布扩大ChatGPT常驻助手Dots的开放范围，分批面向Plus用户推出，英国、瑞士和欧洲经济区同时向Pro用户开放。Dots拥有独立云端电脑，可设定目标、连接应用并决定哪些动作需要确认，能在对话结束后继续跟进任务，如监测邮件和日程，还可接入Slack、Gmail等超1万个插件。",
              "link": "https://www.mgcj.net/kuaixun/1246609.html",
              "tags": [
                "智能体",
                "ChatGPT"
              ],
              "source": "新浪财经",
              "time": "12月2日"
            },
            {
              "title": "OpenAI：ChatGPT 周活用户超 12 亿，付费用户超 1 亿",
              "summary": "12月2日，彭博社报道，OpenAI在拓展个人AI智能体的媒体吹风会上表示，ChatGPT周活跃用户已超过12亿，其中付费用户超过1亿。这一数据凸显了ChatGPT在全球范围的用户规模，也意味着其持续增长的算力成本压力。",
              "link": "https://caifuhao.eastmoney.com/news/20261203103058058263620",
              "tags": [
                "用户规模",
                "算力"
              ],
              "source": "东方财富",
              "time": "12月2日"
            },
            {
              "title": "OpenAI 洽购 AI 智能体初创公司 Cowboy Labs",
              "summary": "12月3日，The Information援引知情人士消息称，OpenAI正在洽购AI智能体初创公司Cowboy Labs，以加速AI智能体商店布局。此举被视为OpenAI在智能体生态竞争中的又一动作，意在补齐面向开发者的智能体分发渠道。",
              "link": "https://cj.sina.com.cn/articles/view/9191024801/223d3e8a1072022j1x",
              "tags": [
                "智能体",
                "收购"
              ],
              "source": "新浪财经",
              "time": "12月3日"
            },
            {
              "title": "OpenAI 前沿模型 5 小时攻克英国最难网络安全测试",
              "summary": "12月3日报道，OpenAI的GPT-6.2 Astra仅用5小时便攻克了英国人工智能安全研究所（AISI）设计的网络安全测试，而人类出题用了5个月。Astra通过设计原创性实验黑客手法完成挑战，这类操作AISI此前从未在测试中见过，意味着AI发起复杂网络攻击的能力取得重大进展。",
              "link": "https://m.huanqiu.com/article/4UHDrhWV1DL",
              "tags": [
                "网络安全",
                "GPT-6.2"
              ],
              "source": "环球网",
              "time": "12月3日"
            },
            {
              "title": "OpenAI 与 SpaceX 达成协议，模型将接入 Grok Build",
              "summary": "12月3日，OpenAI宣布与SpaceX达成新协议，将Astra等模型接入Grok Build（原Cursor）。此前双方因收购事件终止合作的风波告一段落，此举意味着OpenAI模型将进一步渗透开发者编程工具生态。",
              "link": "https://www.yicai.com/brief/103465377.html",
              "tags": [
                "SpaceX",
                "编程工具"
              ],
              "source": "第一财经",
              "time": "12月3日"
            },
            {
              "title": "OpenAI 拟打造定制芯片数据中心，已与软银 SB Energy 洽谈",
              "summary": "12月2日，知情人士透露，OpenAI正在与软银旗下SB Energy洽谈，计划在租赁的数据中心内安装约300兆瓦的OpenAI定制设计的Jalapeno芯片。该合作有望增强定制AI芯片的吸引力，从而削弱GPU供应商的定价权。",
              "link": "https://m.jrj.com.cn/madapter/finance/2026/12/02101759353229.shtml",
              "tags": [
                "定制芯片",
                "数据中心"
              ],
              "source": "金融界",
              "time": "12月2日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Claude 宣称证伪希尔伯特空间不变子空间问题",
              "summary": "12月2日，Anthropic在GitHub公开一篇由Claude撰写的数学论文，宣称找到希尔伯特空间「不变子空间问题」的反例，为这一困扰数学界近百年的难题给出否定答案。该证明由Anthropic内部Claude研究模型于11月14日独立完成，随论文公开了Lean 4形式化证明代码，成果仍待数学界独立审查。",
              "link": "https://c.m.163.com/news/a/LD73RN270511ABV6.html",
              "tags": [
                "数学证明",
                "Lean"
              ],
              "source": "网易",
              "time": "12月2日"
            },
            {
              "title": "Anthropic 推出 Claude Managed Agents 预览版",
              "summary": "当地时间12月1日，Anthropic面向Amazon Bedrock推出Claude Managed Agents预览版，由AWS托管，支持开发者构建可长期运行的自主AI智能体，执行任务规划、代码编写与运行、工具调用及多步骤工作流。智能体数据和代码运行在用户自己的AWS账户中，已在14个AWS区域开放预览，不额外收费。",
              "link": "https://news.17173.com/content/12032026/023425157.shtml",
              "tags": [
                "智能体",
                "AWS"
              ],
              "source": "17173",
              "time": "当地时间12月1日"
            },
            {
              "title": "Claude Opus 5 接入活体小鼠脑电，三晚构建数字孪生体",
              "summary": "12月3日报道，一家初创企业将Claude Opus 5接入实验平台，实时读取小鼠脑电等多类信号，让AI主导自主开展刺激实验并迭代优化模型，三个晚上便构建出数字孪生体。该案例展示了前沿模型在闭环科学实验中的自主能力。",
              "link": "http://finance.sina.com.cn/tech/digi/2026-12-03/doc-inkaviwr0437501.shtml",
              "tags": [
                "数字孪生",
                "AI for Science"
              ],
              "source": "新浪科技",
              "time": "12月3日"
            },
            {
              "title": "Anthropic 内部 Claude 连发 4 篇密码学论文，385 定理通过 Lean 验证",
              "summary": "12月1日，Anthropic内部Claude模型连续发布4篇密码学论文，385个定理全部通过Lean形式化验证，直接瞄准「后量子密码」，并触及结构化格密码的代数弱点。这一成果展示了AI在尖端数学与密码学研究中的能力，引发学界关注。",
              "link": "http://hk.szhk.com/2026/12/01/31808467247212320.html",
              "tags": [
                "密码学",
                "后量子"
              ],
              "source": "深港在线",
              "time": "12月1日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌发布 Gemini 4 Live，翻译开口等待缩至两秒内",
              "summary": "12月2日，谷歌推出实时语音模型Gemini 4 Live和实时翻译模型Gemini 4 Live Translate，语音对话首段音频等待从上一代一秒多降至0.39秒，实时翻译播报等待从三秒多降至两秒内，支持超70种语言。新模型新增「主动视频」功能，可持续分析摄像头画面并在变化时主动提醒，已在Gemini应用及Antigravity提供。",
              "link": "http://c.sina.com.cn/article/6560531064/rslcd1d7hom",
              "tags": [
                "实时语音",
                "翻译"
              ],
              "source": "华尔街见闻",
              "time": "12月2日"
            },
            {
              "title": "美国家长起诉谷歌，要求保留课堂 AI 使用选择权",
              "summary": "当地时间12月1日，一群美国家长在得克萨斯州联邦法院起诉谷歌，指控公司通过学校产品设置迫使学生使用Gemini，认为这让学生更容易作弊并削弱批判性思维。家长未要求金钱赔偿，而是希望将Gemini移出学校产品套件或由家长决定孩子是否使用。谷歌回应称将审查指控，工具由儿童发展和教育专家参与开发。",
              "link": "https://www.163.com/dy/article/LD68IODT05561FZP.html",
              "tags": [
                "AI教育",
                "监管"
              ],
              "source": "网易",
              "time": "当地时间12月1日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX 四年来首次整月未发射星链卫星",
              "summary": "12月2日报道，SpaceX主力火箭猎鹰9号在11月没有发射任何一颗星链宽带卫星，上一次出现如此长的空档期还是在2022年11月。猎鹰9号并未完全停飞，11月为美国政府执行了六项国家安全任务，并为NASA运送了天鹅座XL货运飞船。星链目前在轨近11200颗卫星，占在轨运行卫星的65%。",
              "link": "https://c.m.163.com/news/a/LD62O9BB0511CPVM.html",
              "tags": [
                "星链",
                "火箭"
              ],
              "source": "网易",
              "time": "12月2日"
            },
            {
              "title": "曝马斯克 Terafab 晶圆厂拟向阿斯麦下达 400 亿美元订单",
              "summary": "12月3日，The Information报道，Terafab近日向阿斯麦提出，到2030年可能需要多达100台EUV光刻机，按每台约4亿美元计算，订单总价值预计达400亿美元。Terafab由马斯克旗下业务推进，此举折射出其加码半导体制造、支撑AI算力布局的野心。",
              "link": "http://finance.sina.com.cn/stock/bxjj/2026-12-03/doc-inkavqee6388006.shtml",
              "tags": [
                "光刻机",
                "半导体"
              ],
              "source": "新浪财经",
              "time": "12月3日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋突然现身 GTC 大会，回应短暂离职：我离开了大概两周",
              "summary": "当地时间12月2日，英伟达CEO黄仁勋意外现身美国华盛顿举行的GTC开发者大会，这是他经历短暂离职、复职风波后首次出席英伟达大型开发者活动。他临时加入一场围绕AI安全的圆桌讨论，自嘲「我离开英伟达大概有两周了，你们可能还不知道」，并强调加快AI开发与保障安全、支持开放AI模型的重要性。",
              "link": "http://finance.sina.com.cn/stock/bxjj/2026-12-03/doc-inkaviwn8999695.shtml",
              "tags": [
                "GTC",
                "黄仁勋"
              ],
              "source": "新浪财经",
              "time": "当地时间12月2日"
            },
            {
              "title": "英伟达黄仁勋首次公开承认有多起婚外情",
              "summary": "12月1日，科技媒体Business Insider报道，英伟达CEO黄仁勋在向美国国会议员提交的书面声明中首次公开承认曾有多段婚外情，称这些私人事务给英伟达带来了混乱，自己辜负了公司所有人的行为标准，愿意为错误承担全部责任并深感抱歉。婚外情当事人之一、英伟达医疗保健业务副总裁金伯莉·鲍威尔目前已被曝正在休假。",
              "link": "https://www.ithome.com/1/035/644.htm",
              "tags": [
                "黄仁勋",
                "公司治理"
              ],
              "source": "IT之家",
              "time": "12月1日"
            },
            {
              "title": "黄仁勋经受近 12 小时美国闭门听证，在安保人员护送下沉默离场",
              "summary": "当地时间12月2日，综合美联社、华盛顿邮报报道，英伟达CEO黄仁勋在美国国会山接受了长达近12小时的闭门听证，在安保人员护送下沉默离场。据报道，黄仁勋否认泄密，并准备了5页自辩书，听证中多次表示「不清楚」。此次听证与英伟达面临的出口管制及竞争政策审查相关。",
              "link": "https://k.sina.com.cn/article_1682207150_m644471ae03301r6q1.html",
              "tags": [
                "听证会",
                "出口管制"
              ],
              "source": "新浪新闻",
              "time": "当地时间12月2日"
            },
            {
              "title": "特朗普与黄仁勋考虑周五在凤凰城共同露面",
              "summary": "12月3日报道，特朗普和英伟达CEO黄仁勋考虑周五在亚利桑那州访问期间共同公开露面，两人能否共同露面取决于黄仁勋周四在参议院的公开听证会情况，相关安排尚未最终敲定。双方还在考虑周五举行非公开会晤的可能性。",
              "link": "https://www.tmtpost.com/nictation/8226994.html",
              "tags": [
                "特朗普",
                "黄仁勋"
              ],
              "source": "钛媒体",
              "time": "12月3日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 接近达成数百亿美元协议，拟从 Crux AI 租赁 AI 芯片",
              "summary": "12月3日，知情人士透露，Meta接近与Crux AI达成协议租赁人工智能芯片，Crux AI由黑石集团和谷歌母公司Alphabet共同支持，交易总价值预计达数百亿美元，涉及约375兆瓦算力容量。Meta还接近与谷歌云单独敲定一项价值可能达数百亿美元的五年TPU租赁协议。",
              "link": "https://caifuhao.eastmoney.com/news/20261203110600689532580",
              "tags": [
                "算力租赁",
                "TPU"
              ],
              "source": "东方财富",
              "time": "12月3日"
            },
            {
              "title": "Meta 正在开发名为 IRL 的新社交应用",
              "summary": "12月2日报道，Meta正在开发一款名为IRL的新应用，旨在帮助用户发现本地活动，已在苹果App Store上架，将于2027年4月27日正式推出。用户可选择特定日期查看活动列表，应用将根据用户兴趣及好友中较受欢迎的活动提供个性化推荐，显示Meta持续探索线下社交场景。",
              "link": "https://tech.huanqiu.com/article/4UGDSUeAYup",
              "tags": [
                "社交应用",
                "线下活动"
              ],
              "source": "环球网",
              "time": "12月2日"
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
              "title": "阿里云发布多款 Agent 交付提效工具，升级 AgentCore",
              "summary": "12月2日，阿里云在上海「码上2027」大会宣布升级企业级Agent构建与治理平台AgentCore，并推出上下文数据湖Context Lake、研发交付平台AutoWonder等，为企业级Agent规模化应用提供算力、沙箱、记忆管理、安全防护和编排治理能力，支持Agent 7×24小时持续运行，主要针对AI Coding从开发到交付的等待和返工。通义千问4-Max与编程平台Qoder已联合优化，相关能力已服务工商银行、中国平安、中国移动等企业。",
              "link": "https://36kr.com/newsflashes/4094845088105221",
              "tags": [
                "Agent",
                "AI编程"
              ],
              "source": "36氪",
              "time": "12月2日"
            },
            {
              "title": "OPPO 与阿里巴巴深化 AI 战略合作，小布助手已支持调用支付宝 200 项服务",
              "summary": "12月2日，OPPO与阿里巴巴宣布深化AI战略合作，双方已在模型、AI云、AI服务生态及企业AI提效等领域建立合作。目前小布助手已支持调用支付宝200项服务，此次深化后双方将进一步探索个人智能体、生态及企业应用等领域合作。",
              "link": "http://finance.sina.com.cn/tech/digi/2026-12-03/doc-inkavqek9047140.shtml",
              "tags": [
                "AI合作",
                "智能体"
              ],
              "source": "第一财经",
              "time": "12月2日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "火山 AI 版权商业化平台将上架近百个 IP",
              "summary": "12月2日，字节跳动表示，近期火山AI版权商业化平台会上架近百个IP，包括李连杰及其经典动作电影、英皇金曲MV、TVB经典电视剧、动漫等。企业可基于Seedance、Seedream等模型制作经授权的商业化IP内容，显示火山引擎在AI内容版权商业化上的布局。",
              "link": "https://news.17173.com/content/12032026/023509586.shtml",
              "tags": [
                "版权",
                "火山引擎"
              ],
              "source": "17173",
              "time": "12月2日"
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
              "title": "腾讯混元 Hy4 系列模型单日 Tokens 调用量首破 100 万亿",
              "summary": "12月2日，腾讯混元宣布Hy4系列模型单日Tokens调用量首次突破100万亿，两周海外平台累计处理125万亿。腾讯11月发布的新一代大语言模型Hy4被称为目前最强开源模型之一，此次调用量数据反映出其企业内外使用的快速增长。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d02804002032g",
              "tags": [
                "大模型",
                "调用量"
              ],
              "source": "新浪财经",
              "time": "12月2日"
            },
            {
              "title": "微信开源端侧模型 WePM，一套权重兼顾识图、检索和决策",
              "summary": "12月2日，微信AI模式识别中心开源WePocketModel（WePM），提供2B和4B两个规格，让图片检索、视觉问答和任务决策共用一套视觉语言骨干。团队在搭载M5芯片的Mac上演示，4B版常驻权重约占8GB内存，相比专用模型组合减少约62%，已提供MLX和GGUF版本。",
              "link": "https://mp.weixin.qq.com/s?__biz=MzU0ODg4NzMxOA==&mid=2247666243&idx=1&sn=eb5b742a880d2e5f742a5f71f191f6b0",
              "tags": [
                "端侧模型",
                "开源"
              ],
              "source": "微信",
              "time": "12月2日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米发布机器人数据模型 Xiaomi-Robotics-U1",
              "summary": "12月2日，小米机器人团队发布Xiaomi-Robotics-U1，可根据文字指令同时编辑机器人头部和双腕相机记录的画面，在三个视角中同步改变物体摆放，并可更换光照、桌布和干扰物同时保留机器人动作标签。在书本上架、手机装盒等五项任务的120次真机试验中，加入U1编辑数据后平均任务成功率从11.1%升至82.2%。",
              "link": "https://news.mydrivers.com/1/1170/1170367.htm",
              "tags": [
                "具身智能",
                "数据模型"
              ],
              "source": "快科技",
              "time": "12月2日"
            },
            {
              "title": "小米自驾团队发布 DriveFoundry 技术报告",
              "summary": "12月1日，小米自驾团队发布最新技术报告DriveFoundry，围绕自动驾驶大模型的六个问题展开，提出车上做决定和车下改模型可以沿着同一条记录往回查的思路，深入解读了小米在自动驾驶数据闭环与模型训练上的最新进展。",
              "link": "https://www.qbitai.com/2026/12/514239.html",
              "tags": [
                "自动驾驶",
                "技术报告"
              ],
              "source": "量子位",
              "time": "12月1日"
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
              "title": "华为嘉奖鸿蒙团队，约 6.2 万名员工工资升一档",
              "summary": "12月2日，华为召开鸿蒙生态表彰大会，授予61987名员工集体大功连荣誉，正式员工工资升一等，9356名研发外包人员获两个月工资特别激励，当日生效。余承东披露搭载HarmonyOS 5、6或7的华为设备合计超1.03亿台，鸿蒙生态物联网设备规模超14.8亿，注册开发者超1200万，并官宣HarmonyOS终端设备数突破1亿、鸿蒙出海加速。",
              "link": "https://www.yicai.com/brief/103464716.html",
              "tags": [
                "鸿蒙",
                "华为"
              ],
              "source": "第一财经",
              "time": "12月2日"
            },
            {
              "title": "余承东：美国制裁断供把我们逼上了梁山",
              "summary": "12月2日，华为常务董事、终端BG董事长余承东在鸿蒙生态集体大功连表彰大会上回顾，2019年遭遇制裁后华为海外安卓和国内Windows使用都受到限制，华为别无选择，坚信「没有退路就是胜利之路」，快速集结2012实验室、终端BG、海思等部门上万名专家，基于鸿蒙内核开发操作系统。他称操作系统是全球科技竞争的战略高地。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d02802002033c",
              "tags": [
                "余承东",
                "操作系统"
              ],
              "source": "新浪财经",
              "time": "12月2日"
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
              "title": "字节跳动",
              "news": [
                {
                  "title": "字节剪映系换帅：支颖出任负责人，张楠卸任",
                  "summary": "12月2日，36氪独家获悉，字节跳动近期完成剪映系整体组织调整，剪映、CapCut、即梦、Dreamina、醒图等业务整体交由TikTok产品与运营负责人支颖负责，原负责人张楠转任内部顾问。支持即梦的模型算法团队将向Seedance负责人曾妍汇报，显示字节正进一步聚焦AI战略、加快业务和模型融合。",
                  "link": "https://ad.36kr.com/p/4094470921847554",
                  "tags": [
                    "组织调整",
                    "字节"
                  ],
                  "source": "36氪",
                  "time": "12月2日"
                },
                {
                  "title": "字节跳动旗下头显 PICO Space Pro 正式发布",
                  "summary": "12月2日，字节跳动旗下PICO发布混合现实头显PICO Space Pro并于当天开售，采用分体式设计，头戴部分重264克，两块1.35英寸Micro-OLED屏提供单眼4K级显示，搭载PICO OS 6，接入豆包可就眼前画面提问。16GB+256GB版售价15999元，开售前五天每天限量1000台以13499元发售。",
                  "link": "https://c.m.163.com/news/a/LD5LJ2CP0519D4UH.html",
                  "tags": [
                    "头显",
                    "混合现实"
                  ],
                  "source": "网易",
                  "time": "12月2日"
                },
                {
                  "title": "字节 Seed TTS 3.0 语音合成模型在同音色盲测中排到首位",
                  "summary": "12月2日，Artificial Analysis更新语音合成同音色榜单，字节跳动Seed TTS 3.0点估计排第一，得分区间与阿里Qwen-Audio-3.1-TTS-Plus重叠。Seed TTS 3.0支持80多种声音控制标签，可逐句标注耳语、笑声或说话方式，预设音色覆盖100多种语言和变体。",
                  "link": "https://www.leiphone.com/category/industrynews/wXT4rwYJYNfy1zrZ.html",
                  "tags": [
                    "语音合成",
                    "大模型"
                  ],
                  "source": "雷峰网",
                  "time": "12月2日"
                },
                {
                  "title": "豆包工作向企业开放「AI 同事」，支持团队共用智能体",
                  "summary": "12月2日，豆包工作向企业开放「AI同事」功能，企业可在飞书中创建团队共用的AI智能体，让它以独立身份参与协作、执行任务，企业客户开通后可获赠14天免费试用额度。此举显示字节在To B AI办公领域的持续投入。",
                  "link": "https://news.17173.com/content/12032026/133211402.shtml",
                  "tags": [
                    "AI办公",
                    "智能体"
                  ],
                  "source": "17173",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "可灵AI",
              "news": [
                {
                  "title": "可灵AI携手杜比，首次将杜比视界引入AI视频生成平台",
                  "summary": "12月1日晚，可灵AI宣布与杜比合作，全球范围内率先将杜比视界引入AI视频生成工作流程。目前海外用户可通过Kling 4.0生成杜比视界视频，呈现更耀眼的亮部、更深邃的暗部与更丰富的色彩，推动AI视频创作从创意表达迈向高品质视觉呈现。",
                  "link": "https://yrd.huanqiu.com/article/4UGQKBzyjdK",
                  "tags": [
                    "视频生成",
                    "杜比"
                  ],
                  "source": "央广网",
                  "time": "12月1日"
                }
              ]
            },
            {
              "title": "魅族",
              "news": [
                {
                  "title": "魅族回应「手机复活」：入网产品为 AI 端侧设备 AI 小方块",
                  "summary": "12月2日，工信部网站显示魅族一款设备完成入网，市场传出魅族手机「复活」说法。魅族方面回应称，该设备并非传统手机，而是魅族端侧AI设备「AI小方块」，目前处于系统端测试阶段，预计很快上市，显示魅族转向AI硬件赛道。",
                  "link": "https://i.ifeng.com/c/8yWvZvlLslX",
                  "tags": [
                    "AI硬件",
                    "魅族"
                  ],
                  "source": "凤凰网",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "小红书",
              "news": [
                {
                  "title": "小红书：将持续打击利用点点进行 GEO 违规营销行为",
                  "summary": "12月2日，小红书发布公告，将治理利用虚假笔记、评论或互动来操纵AI助手「点点」推荐的行为，根据情节处理违规笔记、评论和账号。组织、委托或参与违规营销的品牌也可能被限制在点点回答与榜单里的展示，并复核和调整受影响的回答和榜单。",
                  "link": "http://finance.sina.com.cn/jjxw/2026-12-02/doc-inkatmfk9363231.shtml",
                  "tags": [
                    "AI助手",
                    "内容治理"
                  ],
                  "source": "新浪财经",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "Groq",
              "news": [
                {
                  "title": "AI 推理云公司 Groq 换帅，由前谷歌云基础设施负责人接任",
                  "summary": "12月2日，Groq宣布任命Sachin Gupta为CEO即日生效，Gupta此前负责谷歌云基础设施和解决方案业务。Groq最初以AI推理芯片LPU起家，去年12月向英伟达作出非独家技术授权后继续独立运营，目前在全球13个数据中心拥有约54兆瓦已投运容量，计划明年用英伟达Groq 3 LPX和Vera Rubin系统扩容。",
                  "link": "https://www.huxiu.com/moment/1302037.html",
                  "tags": [
                    "换帅",
                    "AI芯片"
                  ],
                  "source": "虎嗅网",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软苏莱曼：聊天机器人没有意识，只是在预测下一个词",
                  "summary": "12月2日，微软AI业务负责人穆斯塔法·苏莱曼表示，当前的AI聊天机器人并不具备意识，也没有真实的感受或痛苦体验，只是在预测下一个词。他强调应确保AI「永远如此」，此番表态被视为对当前AI能力边界的谨慎定调。",
                  "link": "https://www.mgcj.net/kuaixun/1246684.html",
                  "tags": [
                    "AI意识",
                    "微软"
                  ],
                  "source": "芒果财经",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "阶跃星辰",
              "news": [
                {
                  "title": "阶跃发布全新旗舰 Step 5，1T 以下全球第一",
                  "summary": "12月1日，阶跃星辰发布全新旗舰模型Step 5，在1T参数以下规模中位居全球前列，具备自动生成数据、辅助模型优化的能力，Token效率号称国模第一。阶跃称用更少的Token兑现更强的智能，5块钱即可直出《饥饿游戏》宣传片。",
                  "link": "http://finance.sina.com.cn/roll/2026-12-01/doc-inkaqzyn9744100.shtml",
                  "tags": [
                    "大模型",
                    "旗舰"
                  ],
                  "source": "新浪财经",
                  "time": "12月1日"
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
                  "title": "比亚迪获时速 120 公里 L3 测试牌照，多辆车已上路实测",
                  "summary": "12月2日，比亚迪宣布获得时速120公里的L3自动驾驶测试牌照，120km/h L3自动驾驶车辆已批量投入实测，参与实测车型包括腾势N9。比亚迪称测试车采用自研芯片、算法和整车架构。此前长安、北汽已获批，蔚来等多家车企进入「准生」通道。",
                  "link": "https://m.thepaper.cn/newsDetail_forward_34607970",
                  "tags": [
                    "L3",
                    "自动驾驶"
                  ],
                  "source": "澎湃新闻",
                  "time": "12月2日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "工信部",
              "news": [
                {
                  "title": "工信部拟为人形机器人制定强制标准，涉及情感交互和隐私",
                  "summary": "12月2日，工信部就《人形机器人伦理设计要求》强制性国家标准制定计划公开征求意见，拟要求设备开机后持续提示机器人身份，亲密肢体交互需用户主动确认，提供情感模式一键关闭，禁止诱导用户产生情感依赖；数据保护方面拟纳入生物特征加密存储、数据限时清理、整机报废时不可逆销毁数据等要求。公示时间为12月3日至9日。",
                  "link": "https://news.cctv.cn/2026/12/02/ARTIhB2yi73lk5PT5SL8VjLS261202.shtml",
                  "tags": [
                    "人形机器人",
                    "监管"
                  ],
                  "source": "央视网",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "生数科技",
              "news": [
                {
                  "title": "生数科技开源 Motubrain 2.0，首批公开约 288 小时机器人真机数据",
                  "summary": "12月2日，生数科技开放机器人模型Motubrain 2.0的权重及执行代码，同时公开首批约288小时真机数据和60项质检算子。该系统由世界动作模型和可编辑执行框架组成，开放的200亿参数主模型含预训练、蒸馏、微调和评测权重，另有80亿参数轻量版。在覆盖13台机器人、18项家务的真机测试中，加入执行框架后任务成功率从22%提高到91%。",
                  "link": "https://aiera.com.cn/asi-post.html?id=126202",
                  "tags": [
                    "具身智能",
                    "开源"
                  ],
                  "source": "新智元",
                  "time": "12月2日"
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
              "title": "苔源MossCode Pre-A 轮",
              "news": [
                {
                  "title": "AI 运动穿戴品牌苔源 MossCode 完成数亿元 Pre-A 轮融资",
                  "summary": "12月2日，AI运动穿戴品牌苔源MossCode宣布完成数亿元Pre-A轮融资，由小红书领投、红杉中国跟投，老股东XVC、清流资本持续加注。资金将重点推进产品量产爬坡与供应链体系搭建，扩充运动生理模型及数据平台研发团队，并落地海外商业化。",
                  "link": "http://field.10jqka.com.cn/20261202/c682466246.shtml",
                  "tags": [
                    "融资",
                    "AI穿戴"
                  ],
                  "source": "同花顺",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "OmAI联汇",
              "news": [
                {
                  "title": "OmAI 联汇完成新一轮融资，加速端侧多模态基础模型落地",
                  "summary": "12月1日，OmAI联汇宣布完成新一轮融资，由前海母基金等数亿元押注。公司正以端侧原生多模态基础模型推动人工智能在真实物理世界的规模化落地，加速端侧AI商业化。",
                  "link": "https://www.jfdaily.com/staticsg/res/html/web/newsDetail.html?id=1155467",
                  "tags": [
                    "融资",
                    "端侧AI"
                  ],
                  "source": "上观新闻",
                  "time": "12月1日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "国产芯片替代",
              "news": [
                {
                  "title": "路透社：腾讯、阿里、字节拟把部分英伟达预算转向国产芯片",
                  "summary": "12月2日，路透社报道，腾讯、阿里巴巴和字节跳动正在调整2027年的芯片和算力服务采购计划，拟把原先分配给英伟达的部分预算转向国产芯片。知情人士称，腾讯可能增加对燧原科技的采购，阿里计划增加对旗下平头哥的投入，字节则计划提高自研芯片投入并继续向华为和寒武纪采购。美国上月收紧了中国企业远程使用境外先进英伟达算力的限制。",
                  "link": "https://c.m.163.com/news/a/LD59UDD30556I485.html",
                  "tags": [
                    "国产芯片",
                    "算力"
                  ],
                  "source": "网易",
                  "time": "12月2日"
                }
              ]
            },
            {
              "title": "世界经济论坛",
              "news": [
                {
                  "title": "世界经济论坛报告：AI 剧烈颠覆就业，2032 年仍将净增 8900 万岗位",
                  "summary": "12月3日，世界经济论坛报告指出，AI预计将带来约1900万个新岗位，同时使1800万个岗位消失，成为推动就业结构变化的最大单一因素，到2032年仍将净增约8900万个岗位。报告强调AI对就业市场的剧烈颠覆与净创造并存。",
                  "link": "https://industry.cfi.cn/p20261203000493.html",
                  "tags": [
                    "AI就业",
                    "报告"
                  ],
                  "source": "中财网",
                  "time": "12月3日"
                }
              ]
            },
            {
              "title": "沐曦杨建",
              "news": [
                {
                  "title": "沐曦杨建：国产 GPU 最终只能活下来三家公司",
                  "summary": "12月2日，沐曦创始人杨建表示，国产GPU最终只能活下来三家公司，竞争早已不止于单卡性能，而是延伸到软件生态、集群效率与行业落地的综合较量。此番观点折射出国产GPU赛道在洗牌加速下的整合预期。",
                  "link": "https://c.m.163.com/news/a/LD5K3H4A05198NMR.html",
                  "tags": [
                    "国产GPU",
                    "行业观点"
                  ],
                  "source": "网易",
                  "time": "12月2日"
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
          "date": "2026-12-02",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "110T tokens",
              "change": "↑49%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "18.7T tokens",
              "change": "↓42%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.2T tokens",
              "change": "↓8%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "11.1T tokens",
              "change": "↓16%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "7.31T tokens",
              "change": "↑13%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.19T tokens",
              "change": "↓8%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.9T tokens",
              "change": "↑4%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.49T tokens",
              "change": "↑3%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.49T tokens",
              "change": "↑17%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "4.4T tokens",
              "change": "↑261%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.33T tokens",
              "change": "↑4%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.45T tokens",
              "change": "↑7%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.29T tokens",
              "change": "↑15%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.11T tokens",
              "change": "↑3%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "2.91T tokens",
              "change": "↓13%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.78T tokens",
              "change": "↑10%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.7T tokens",
              "change": "↓1%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.55T tokens",
              "change": "↑2%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.5T tokens",
              "change": "↓14%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "1.98T tokens",
              "change": "↓11%"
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
