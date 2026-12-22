const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-22",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 发布 GPT-Ada，可设计芯片并控制机器人",
              "summary": "当地时间12月21日，OpenAI 宣布推出 Voyager 计划，向部分企业和研究机构开放内部前沿模型，首个模型为 GPT-Ada，早期合作伙伴包括 AMD、Shopify 等。GPT-Ada 擅长芯片设计、内核优化与软件工程，从零设计的 64 位 RISC-V CPU 核吞吐量达参考核的 5 倍，并能在实验室真实机器人及仿真环境中完成控制任务。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34759319",
              "tags": [
                "前沿模型",
                "芯片设计",
                "机器人"
              ],
              "source": "澎湃新闻",
              "time": "当地时间12月21日"
            },
            {
              "title": "OpenAI 发布网络安全模型 GPT-6.2 Cyber",
              "summary": "当地时间12月21日，OpenAI 发布内部网络安全模型 GPT-6.2 Cyber，在 ExploitBench Plus 测试中击败 GPT-6.3 Astra、Gemini Titanium 等竞品，利用已知 Chrome 漏洞执行代码的成功率达 82.7%。OpenAI 同步放宽安全限制，并扩大 Daybreak Blue 项目范围。",
              "link": "https://www.ithome.com/1/045/429.htm",
              "tags": [
                "网络安全",
                "漏洞利用"
              ],
              "source": "IT之家",
              "time": "当地时间12月21日"
            },
            {
              "title": "曝 OpenAI 为三星开发 Hey ChatGPT 语音唤醒",
              "summary": "12月22日消息，OpenAI 被曝正在为三星 Galaxy 设备开发专属「Hey ChatGPT」语音唤醒功能，若落地，ChatGPT 或获得手机系统级语音入口。媒体对 ChatGPT 安卓应用进行拆解，发现相关唤醒词字符串，以及指向与三星日历、相册、提醒等原生应用联动的代码。",
              "link": "https://cj.sina.com.cn/articles/view/1644983660/620c756c02001zbmz",
              "tags": [
                "语音唤醒",
                "系统集成"
              ],
              "source": "新浪财经",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6",
              "summary": "当地时间12月22日，Anthropic 发布新一代大模型 Claude Opus 5.6 和 Sonnet 5.6，重点提升编程、视觉理解与空间感知能力，并新增 Claude 3D Builds 功能，可根据指令创建和修改 3D 模型。API 每 Token 定价与上一代保持一致，Sonnet 5.6 成为免费方案默认模型。",
              "link": "https://ishare.ifeng.com/c/s/8z3LQYFcI6C",
              "tags": [
                "基座模型",
                "3D建模",
                "空间推理"
              ],
              "source": "凤凰网科技",
              "time": "当地时间12月22日"
            },
            {
              "title": "Anthropic 入指首日股价跌超 10%",
              "summary": "12月21日美股开盘后，正式纳入纳斯达克100指数的 Anthropic（ANT）股价一度跌超 10%，报 139.56 美元，市值跌破两万亿美元。此前该股已连续六个交易日上涨，近期因宣布限制外部用户使用未来版本 Claude 开展大模型预训练研究而陷入争议。",
              "link": "https://m.zhitongcaijing.com/content/detail/1540938.html",
              "tags": [
                "股价",
                "纳斯达克100"
              ],
              "source": "智通财经",
              "time": "12月21日"
            },
            {
              "title": "Anthropic 修订 Claude 宪法，设七条铁律",
              "summary": "12月22日消息，Anthropic 更新《Claude 宪法》，新增七条不可逾越的硬性约束，覆盖反人类、夺权、网络攻击、大规模杀伤性武器等高危行为，并要求 Claude 跨 AI 协作时标记可疑指令、未经人类确认不得执行破坏性操作，强化高自主性下的 AI 安全底线。",
              "link": "https://www.ithome.com/1/045/443.htm",
              "tags": [
                "AI安全",
                "对齐"
              ],
              "source": "IT之家",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌上线手机版 Antigravity，移动端 AI 编程",
              "summary": "当地时间12月21日，谷歌发布博文，宣布旗下 AI 编程智能体工具 Antigravity 已作为原生移动应用登陆 Android 和 iOS 移动端，用户可在手机上通过自然语言指挥 AI 编写代码。",
              "link": "https://www.ithome.com/1/045/434.htm",
              "tags": [
                "AI编程",
                "移动端"
              ],
              "source": "IT之家",
              "time": "当地时间12月21日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX 向 920 万美国儿童捐赠股票",
              "summary": "12月22日消息，SpaceX 在「向每位符合条件的美国儿童捐赠一股股票」承诺的首次分配中，已将一股 A 类普通股存入截至 12 月 17 日所有已认领账户，共为 920 万个账户提供资金。马斯克个人也向每个账户额外捐出一股，所有在 2026 年底前出生的儿童均有资格获得两股。",
              "link": "https://weibo.com/ttarticle/p/show?id=2309405378852611555751",
              "tags": [
                "股票捐赠",
                "儿童账户"
              ],
              "source": "财联社",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋年终信致歉：将全力以赴重赢信任",
              "summary": "12月22日消息，英伟达首席执行官黄仁勋在内部年终信中再次向员工致歉，称「我让你们失望了」，承诺「全力以赴」重塑信任与 AI 版图，试图提振因近期争议而受挫的员工士气。",
              "link": "https://m.huanqiu.com/article/4UX1VAJ6qdK",
              "tags": [
                "CEO致歉",
                "员工信"
              ],
              "source": "环球网",
              "time": "12月22日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 推出 Muse Network，智能体可互联协作",
              "summary": "当地时间12月22日，Meta 宣布为个人 AI 智能体 Muse 推出 Muse Network 与共享空间功能，双方智能体可在后台直接对话，代为比对日历、敲定约会或出行计划，并同步接入 WhatsApp。智能体间通过加密通道直接交换消息，超出预设规则的内容须经用户本人批准后方可发送。",
              "link": "https://www.ithome.com/1/045/435.htm",
              "tags": [
                "AI智能体",
                "多智能体协作"
              ],
              "source": "IT之家",
              "time": "当地时间12月22日"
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
              "title": "阿里携手嵊泗打造全国首个 Token 自由岛",
              "summary": "12月22日，浙江嵊泗县与阿里公益、千问办公联合宣布，将在黄龙岛打造全国首个「Token 自由岛」，面向数字游民和旅居游客提供免费 AI 服务，登岛住宿可免费申领一年 AI 会员。",
              "link": "https://www.ithome.com/1/045/545.htm",
              "tags": [
                "AI会员",
                "千问",
                "数字游民"
              ],
              "source": "IT之家",
              "time": "12月22日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "首款纯血豆包车型 AIVA ME7 开启预订",
              "summary": "12月21日，赛力斯赛豆科技旗下首款量产车型 AIVA ME7 在「AIVA 生命进化日」开启预订，预售价 25 万至 35 万元。该车首搭与火山引擎联合打造的豆包座舱助手双擎版，采用端云协同架构，支持免唤醒词、多人互动区分及自然连续对话，并具备记忆与主动服务能力。",
              "link": "https://www.ithome.com/1/045/159.htm",
              "tags": [
                "豆包座舱",
                "智能汽车",
                "端云协同"
              ],
              "source": "IT之家",
              "time": "12月21日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 将首次向普通用户收费",
              "summary": "12月21日消息，DeepSeek 即将在网页和 App 端推出付费功能。不同于主流 AI 助手普遍采用的订阅制，DeepSeek 选择按量计费，网页和 App 端默认免费，用户用完免费额度后可自行开启付费，收费标准参考 DeepSeek API 价格。这将是 DeepSeek 成立以来首次向普通用户提供付费服务。",
              "link": "https://www.ithome.com/1/045/360.htm",
              "tags": [
                "商业化",
                "按量计费"
              ],
              "source": "IT之家",
              "time": "12月21日消息"
            },
            {
              "title": "DeepSeek V4.1 Flash 首周调用量登顶全球",
              "summary": "12月21日消息，据 OpenRouter 数据测算，12 月 14 日发布的 DeepSeek V4.1 Flash 1214 上线首周调用量达 110 万亿 Token，占全球总盘子的三分之一以上并登顶。上周全球大模型总调用量 308 万亿 Token，前五名中中国模型占四席，前三名均为 DeepSeek 系列。",
              "link": "http://finance.sina.com.cn/tech/roll/2026-12-21/doc-inkewkkt7649766.shtml",
              "tags": [
                "调用量",
                "OpenRouter"
              ],
              "source": "新浪科技",
              "time": "12月21日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯混元 Hy4.1 flash 开放公测",
              "summary": "12月21日，腾讯混元宣布轻量模型 Hy4.1 flash 完成研发，面向日常办公等生产力场景开放公测。官方称其以约 1/12 的成本取得略好于旗舰版 Hy4 的效果，本次公测采用限量白名单，首批用户可在 WorkBuddy 中测试任务完成、Agent 能力和前端生成等场景。",
              "link": "http://finance.sina.com.cn/tech/roll/2026-12-21/doc-inkewuyp7679508.shtml",
              "tags": [
                "轻量模型",
                "公测"
              ],
              "source": "新浪科技",
              "time": "12月21日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "REDMI Note 18 Pro 首搭跌倒风险预警",
              "summary": "12月21日消息，小米 REDMI Note 18 全系出厂搭载澎湃 OS 4 系统，Note 18 Pro 首搭跌倒风险预警，支持步态实时检测。其三大步态健康 AI 模型可识别潜在跌倒风险，感知常见五大步态，精准检测步行步速。",
              "link": "https://www.onlinedown.net/article/10051554.htm",
              "tags": [
                "健康监测",
                "步态AI"
              ],
              "source": "IT之家",
              "time": "12月21日消息"
            }
          ]
        },
        {
          "name": "智谱AI",
          "news": []
        },
        {
          "name": "月之暗面",
          "news": [
            {
              "title": "月之暗面发布 Kimi K3.2 Flash 模型",
              "summary": "12月22日，月之暗面发布首个 Flash 模型 Kimi K3.2 Flash，支持百万 Tokens 上下文，并针对国产芯片优化适配。基准测试显示，K3.2 Flash 在代码、推理和 Agent 任务上均有不错表现，但在更难任务上仍弱于 K3.1 Pro。",
              "link": "https://www.ithome.com/1/045/486.htm",
              "tags": [
                "Flash模型",
                "国产芯片"
              ],
              "source": "IT之家",
              "time": "12月22日"
            },
            {
              "title": "汤臣倍健 7000 万元认购月之暗面 F 轮股份",
              "summary": "12月21日消息，汤臣倍健公告称，因 Moonshot AI 股权架构重组，投资标的变更为北京月之暗面科技股份有限公司，公司已签署 F 轮《增资协议》，以 7000 万元认购月之暗面 F 轮股份，完成后合计持有 0.13% 股权。这是汤臣倍健年内第三次对月之暗面追加投资。",
              "link": "https://www.nbd.com.cn/rss/zaker/articles/4683593.html",
              "tags": [
                "融资",
                "F轮"
              ],
              "source": "每日经济新闻",
              "time": "12月21日消息"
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
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊首次向第三方 AI 助手开放购物服务",
                  "summary": "12月21日，亚马逊宣布与 AI 智能体初创企业 Instinct 达成合作，使其成为首个获得官方授权、集成亚马逊购物服务的第三方个人 AI 助手。当用户在 Instinct 上寻求购物帮助时，可看到来自 Alexa for Shopping 的商品推荐，点击链接跳转亚马逊完成购买。",
                  "link": "https://www.ebrun.com/ebrungo/zb/731078.shtml",
                  "tags": [
                    "AI购物",
                    "智能体"
                  ],
                  "source": "亿邦动力",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "苹果 Siri 团队研发新一代 AI 智能体",
                  "summary": "12月20日消息，苹果 Siri 团队正在研发可在 iPhone 等设备上运行的新一代 AI 智能体。招聘信息显示，公司正招聘 Siri 智能体建模机器学习研究工程师，工作内容包括训练大语言模型理解用户请求并完成任务，同时优化模型运行效率以支持在设备端运行。",
                  "link": "https://m.huanqiu.com/article/4UVLcJt3iUD",
                  "tags": [
                    "AI智能体",
                    "端侧AI"
                  ],
                  "source": "环球网",
                  "time": "12月20日消息"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软 CEO 纳德拉呼吁向网络安全开放 AI 工具",
                  "summary": "当地时间12月20日，微软首席执行官纳德拉在社交平台发文呼吁，以更低成本向网络安全专业人员提前开放先进 AI 工具，并警告能力日益增强的 AI 系统正使软件漏洞更易被识别和利用。",
                  "link": "https://www.thepaper.cn/newsDetail_forward_34752950",
                  "tags": [
                    "AI安全",
                    "网络安全"
                  ],
                  "source": "澎湃新闻",
                  "time": "当地时间12月20日"
                }
              ]
            },
            {
              "title": "三星",
              "news": [
                {
                  "title": "机构：三星明年 HBM 出货份额有望超 SK 海力士",
                  "summary": "12月21日消息，市场研究机构 Counterpoint 预计，三星电子明年 HBM 出货量市场份额将达到 40%，超过 SK 海力士的 37% 升至第一位；今年 SK 海力士预计以 46% 位居第一，三星以 31% 排名第二。美光市场份额预计从 22% 升至 23%。",
                  "link": "https://cj.sina.com.cn/articles/view/8330648469/1f08b9b9507201e60d",
                  "tags": [
                    "HBM",
                    "存储芯片"
                  ],
                  "source": "新浪财经",
                  "time": "12月21日消息"
                }
              ]
            },
            {
              "title": "美团",
              "news": [
                {
                  "title": "美团推出「小美」App，AI 钱包可代下单",
                  "summary": "12月21日，美团推出「小美」App，这款个人助理基于 Personal Agent 架构，支持持续记忆、情景感知和跨时间执行，经用户授权后可连接日历、邮箱等服务，并在对话中完成筛选、比价、下单和履约跟进。「AI 钱包」需用户单独充值并设置预算上限与授权规则。",
                  "link": "https://g.pconline.com.cn/x/2187/21878848.html",
                  "tags": [
                    "AI助手",
                    "AI钱包"
                  ],
                  "source": "太平洋科技",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax 与四家国产 EDA 龙头达成战略合作",
                  "summary": "12月22日，MiniMax 官宣与华大九天、概伦电子、鸿芯微纳、芯和半导体四家国产 EDA 龙头达成战略合作，联合研发芯片设计智能体、推进模拟及数字芯片设计、探索芯片封装方案，目前已接入 10 余款国产 EDA 工具。",
                  "link": "https://www.ithome.com/1/045/673.htm",
                  "tags": [
                    "芯片设计",
                    "国产EDA"
                  ],
                  "source": "IT之家",
                  "time": "12月22日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "速腾聚创",
              "news": [
                {
                  "title": "速腾聚创发布 3D 安全激光雷达 Safety Airy",
                  "summary": "12月22日，速腾聚创发布全球首款 3D 安全激光雷达 Safety Airy，面向工业场景，发布即交付。其具备 270°×90° 立体视场角，可获取更完整的三维环境信息，提供超大半径 3D 预警区和保护区，并具备多档可配置检测能力。",
                  "link": "https://www.ithome.com/1/045/708.htm",
                  "tags": [
                    "激光雷达",
                    "工业安全"
                  ],
                  "source": "IT之家",
                  "time": "12月22日"
                }
              ]
            },
            {
              "title": "元戎启行",
              "news": [
                {
                  "title": "元戎启行新一代 Robotaxi 在深圳启动示范运营",
                  "summary": "12月22日消息，元戎启行基于量产车辆打造的新一代自动驾驶出租车（Robotaxi）在深圳正式启动示范运营，凭借规模化量产优势加速拓展全球市场。",
                  "link": "https://www.stcn.com/article/detail/4390027.html",
                  "tags": [
                    "Robotaxi",
                    "示范运营"
                  ],
                  "source": "证券时报",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏 Robotaxi 正式面向公众开放",
                  "summary": "12月22日，小鹏 Robotaxi 正式面向公众开放，用户可通过「小鹏 YOYO 自动驾驶」小程序体验，标志着小鹏自动驾驶从技术验证跨越到用户开放运营。",
                  "link": "https://www.xiaopeng.com/news/company_news/5633.html",
                  "tags": [
                    "Robotaxi",
                    "自动驾驶"
                  ],
                  "source": "小鹏官网",
                  "time": "12月22日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "魔法原子",
              "news": [
                {
                  "title": "曝魔法原子 CTO 陈春玉离职",
                  "summary": "12月22日消息，魔法原子 CTO 陈春玉已卸任 CTO 及法定代表人、董事、经理等职务，相关职位由总裁顾诗韬接任。公司回应称属正常经营变更，陈春玉转为技术顾问。",
                  "link": "https://www.ithome.com/1/045/450.htm",
                  "tags": [
                    "人事变动",
                    "具身智能"
                  ],
                  "source": "IT之家",
                  "time": "12月22日消息"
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
              "title": "合肥深度睡眠",
              "news": [
                {
                  "title": "合肥深度睡眠获科大讯飞战略投资",
                  "summary": "12月22日消息，「合肥深度睡眠」已获科大讯飞及其旗下生态企业的战略投资。融资完成后，公司将加速 AI 助眠硬件产品的研发、迭代与市场落地。",
                  "link": "https://36kr.com/newsflashes/4121517734007042",
                  "tags": [
                    "AI助眠",
                    "战略投资"
                  ],
                  "source": "36氪",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "实感智能",
              "news": [
                {
                  "title": "实感智能完成 3000 万元天使轮融资",
                  "summary": "12月22日消息，空间物理 AI 感知公司「实感智能」完成 3000 万元天使轮融资，由国内代码型闪存芯片设计企业芯天下领投。本轮资金主要用于第一代产品投向海内外市场的销售拓展与产品研发迭代。",
                  "link": "https://36kr.com/p/4121318044684292",
                  "tags": [
                    "天使轮",
                    "AI感知"
                  ],
                  "source": "36氪",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "优艾智合",
              "news": [
                {
                  "title": "优艾智合冲刺港股 IPO，有望成移动操作机器人第一股",
                  "summary": "12月21日消息，移动操作机器人公司优艾智合启动港股招股，引入合肥国资为基石投资者，有望成为「移动操作机器人第一股」。公司业务覆盖晶圆厂、燃煤电厂等工业场景。",
                  "link": "http://finance.sina.com.cn/stock/hkstock/hkzmt/2026-12-21/doc-inkevxve3156678.shtml",
                  "tags": [
                    "IPO",
                    "工业机器人"
                  ],
                  "source": "新浪财经",
                  "time": "12月21日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "美国国会",
              "news": [
                {
                  "title": "美国众议院通过 AI 芯片出口管制法案",
                  "summary": "当地时间12月21日，美国众议院以 331 票赞成、0 票反对通过一揽子限制中国获取先进 AI 芯片的出口管制法案，并送交特朗普签署。该立法包含《人工智能监督法案》《MATCH 法案》和《芯片安全法案》三项法案内容。",
                  "link": "https://xnews.jin10.com/details/238137",
                  "tags": [
                    "芯片管制",
                    "出口限制"
                  ],
                  "source": "金十数据",
                  "time": "当地时间12月21日"
                }
              ]
            },
            {
              "title": "Counterpoint",
              "news": [
                {
                  "title": "Anthropic 营收领跑全球大模型，单用户月均营收是 OpenAI 的 7 倍",
                  "summary": "12月22日消息，Counterpoint《2026 年第三季度全球大语言模型市场观察》显示，Anthropic 每位用户月均营收为 18.16 美元，约为 OpenAI 的 7 倍、微软的 6 倍，用户规模增速达 158%。该指标包含企业和 API 服务营收，不能直接等同于消费者订阅金额。",
                  "link": "https://cj.sina.com.cn/articles/view/9082276182/21d58895607201kr7w",
                  "tags": [
                    "营收报告",
                    "大模型市场"
                  ],
                  "source": "新浪财经",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "汉语盘点",
              "news": [
                {
                  "title": "2026 年度字词揭晓：「智」「词元」入选",
                  "summary": "12月21日，「汉语盘点 2026」活动在京揭晓年度字词，经语料库大数据推荐、专家评议和网友投票，2026 国内年度字为「智」、年度词为「词元（Token）」；国际年度字为「人」、年度词为「人工智能治理」。",
                  "link": "https://sdxw.iqilu.com/w/article/YS0yMS0xNzU1NDAzNg.html",
                  "tags": [
                    "年度字词",
                    "人工智能治理"
                  ],
                  "source": "新华社",
                  "time": "12月21日"
                }
              ]
            },
            {
              "title": "斯坦福",
              "news": [
                {
                  "title": "斯坦福 CS329Z 公开 Agent 工程课程课件",
                  "summary": "12月22日消息，斯坦福 CS329Z《Engineering AI Agents》课程已结课，公开全部课件、18 节课堂录像和开源作业。课程由杨笛一、John Yang 等人主讲，聚焦 Agent 工程化落地，吴恩达参与客座对谈。",
                  "link": "https://cs329z.stanford.edu/",
                  "tags": [
                    "Agent工程",
                    "开源课程"
                  ],
                  "source": "斯坦福",
                  "time": "12月22日消息"
                }
              ]
            },
            {
              "title": "大睡理论",
              "news": [
                {
                  "title": "中国「大睡理论」走红海外科技圈",
                  "summary": "12月21日消息，中国互联网流行的「大睡理论」——「AI 负责卷，人负责睡」——走红海外并引发共鸣。其核心观点是，既然大模型进化速度过快，与其熬夜追赶，不如先休息等待 AI 解决问题。《黑神话：悟空》制作人冯骥等业内人士也建议普通人不必因 AI 焦虑而盲目买课。",
                  "link": "https://news.mydrivers.com/1/1174/1174963.htm",
                  "tags": [
                    "AI焦虑",
                    "行业观点"
                  ],
                  "source": "快科技",
                  "time": "12月21日消息"
                }
              ]
            },
            {
              "title": "独立开发者",
              "news": [
                {
                  "title": "开发者 5 年游戏被 ChatGPT 20 分钟仿制后退圈",
                  "summary": "12月22日消息，独立开发者 Rozz Games 耗时 5 年打造的 Steam 好评赛车游戏，被人用 ChatGPT 花 11 美元、20 分钟仿制并免费发布。该开发者宣布 2027 年 2 月退出游戏行业，引发大量玩家购买正版支持。",
                  "link": "https://www.gamersky.com/news/202612/2275538.shtml",
                  "tags": [
                    "Vibe Coding",
                    "独立开发者"
                  ],
                  "source": "游民星空",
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
          "date": "2026-12-21",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "121T tokens",
              "change": "↑>999%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "44T tokens",
              "change": "↓49%"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "11.6T tokens",
              "change": "↓7%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "8.57T tokens",
              "change": "↓23%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "8.42T tokens",
              "change": "↓41%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "8.19T tokens",
              "change": "↓5%"
            },
            {
              "model": "Hy4 flash",
              "score": "6.27T tokens",
              "change": "↓12%"
            },
            {
              "model": "Muse Ember 1.1 (free)",
              "score": "5.8T tokens",
              "change": "↓68%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "4.8T tokens",
              "change": "↓42%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "4.61T tokens",
              "change": "↑>999%"
            },
            {
              "model": "Jev 1.13",
              "score": "4.22T tokens",
              "change": "↑39%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "4.02T tokens",
              "change": "↑87%"
            },
            {
              "model": "GLM 5.4",
              "score": "3.58T tokens",
              "change": "↑63%"
            },
            {
              "model": "Jev 1.14",
              "score": "3.51T tokens",
              "change": "↑15%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "3.3T tokens",
              "change": "↓2%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "3.25T tokens",
              "change": "↓7%"
            },
            {
              "model": "Claude Sonnet 5.5",
              "score": "3.24T tokens",
              "change": "↓3%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "3.1T tokens",
              "change": "↓25%"
            },
            {
              "model": "GPT-6.2 Sol",
              "score": "2.63T tokens",
              "change": "↓1%"
            },
            {
              "model": "Nemotron 3 Ultra (free)",
              "score": "2.42T tokens",
              "change": "↓32%"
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
