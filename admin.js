const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-24",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "GPT-6.2 Sol 推送至 ChatGPT 对话页",
              "summary": "11月23日，OpenAI 开始向 ChatGPT 对话页推送针对日常交流调校的 GPT-6.2 Sol，首批覆盖 Plus、Pro、Business 和 Enterprise 用户，Enterprise 工作区由管理员控制模型访问权限。更新后模型处理截图、复杂指令和网页检索更可靠，并能主动调整追问时机，例如询问用户是否需要在商品降价时提醒。",
              "link": "http://finance.sina.com.cn/tech/roll/2026-11-24/doc-inizutpq0205683.shtml",
              "tags": [
                "大模型",
                "产品更新"
              ],
              "source": "新浪科技",
              "time": "11月23日"
            },
            {
              "title": "OpenAI 首席科学家呼吁业界限制模型开发，奥特曼赞同",
              "summary": "11月23日，OpenAI 首席科学家帕乔茨基发文提议，AI 企业应就开发能力日益强大的模型设置共同限制，直到研究人员有更好的方法理解和监控模型行为。他警告最早到 2027 年 AI 就可能加速自身进化，速度超过研究人员提高监控能力的速度，CEO 奥特曼称这是 OpenAI 一段时间以来发布的最重要内容。",
              "link": "http://finance.sina.com.cn/roll/2026-11-23/doc-inizsuwe5538857.shtml",
              "tags": [
                "AI安全",
                "行业规范"
              ],
              "source": "新浪财经",
              "time": "11月23日"
            }
          ],
          "color": "#10A37F",
          "softBg": "#E8F7F2",
          "initial": "O"
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 推出 Claude Ship，自动审查修复代码",
              "summary": "11月23日，Anthropic 推出 Claude Ship，将代码审查、修复和审批嵌入 GitHub 拉取请求流程，面向 Claude Team 和 Enterprise 用户。其中 Code Review 已正式开放，PR Steward 可处理持续集成失败、合并冲突和审查反馈，提交修复后会说明改动内容及如何撤销，Claude Approvals 按团队政策自动审批改动。",
              "link": "https://www.myzaker.com/article/6b04bab08e9f095ec46402be",
              "tags": [
                "代码审查",
                "AI智能体"
              ],
              "source": "ZAKER",
              "time": "11月23日"
            },
            {
              "title": "Anthropic CEO 上市当天套现约 2.8 亿美元",
              "summary": "当地时间11月23日，美国证券交易委员会披露的文件显示，Anthropic CEO 达里奥·阿莫代伊在 IPO 上市当天出售约 337.8 万股 A 类普通股，成交价为每股 83 美元的发行价，套现总额约 2.8 亿美元。截至当日收盘，Anthropic 股价报 87.64 美元，总市值约 1.15 万亿美元。",
              "link": "https://sina.cn/news/detail/5368690730077954.html",
              "tags": [
                "IPO",
                "高管减持"
              ],
              "source": "新浪",
              "time": "当地时间11月23日"
            },
            {
              "title": "Anthropic 债券恐被归入垃圾级",
              "summary": "尽管 Anthropic 上周通过上市募资约 1000 亿美元，但其已承诺未来几年投入约 9000 亿美元算力开支。多位大型债券基金经理预计，评级机构仍大概率将其债券列入垃圾级，最终评级可能落在 BB 档，距投资级尚有两档，或成为美股市值最大的高收益级债券发行主体。",
              "link": "https://m.jrj.com.cn/madapter/finance/2026/11/24084759236917.shtml",
              "tags": [
                "债券评级",
                "融资"
              ],
              "source": "金融界",
              "time": "11月23日"
            }
          ],
          "color": "#D97757",
          "softBg": "#F9EFE8",
          "initial": "A"
        },
        {
          "name": "Google",
          "news": [],
          "color": "#4285F4",
          "softBg": "#EAF1FD",
          "initial": "G"
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "Grok Bot 接管 SpaceX 财务，5 个 bot 顶替十余岗位",
              "summary": "SpaceX 旗下 AI 部门 SpaceXSI 已将五个 Grok Bot 部署至财务团队担任全职岗位，完成原本需要 10 至 15 名新员工才能覆盖的工作量。账单 Bot 将开票时间从约 24 小时压缩至数分钟。马斯克此前公开为 Grok Bot 站台，称其可为企业节省数百万美元开支。",
              "link": "https://app.myzaker.com/news/article.php?pk=6b03e720b15ec06ce070315c",
              "tags": [
                "AI智能体",
                "财务自动化"
              ],
              "source": "ZAKER",
              "time": "11月24日消息"
            },
            {
              "title": "马斯克承认 AI 研发落后，出租算力比自研更赚钱",
              "summary": "当地时间11月23日，据报道 SpaceX 首席执行官马斯克向员工表示，公司在 AI 研发方面落后于 Anthropic、OpenAI 等对手，与其将数据中心算力全部用于自研 Grok，不如出租给竞争对手获取更高商业回报。SpaceX 自 5 月以来已向 Anthropic、谷歌等出租算力，每月可带来数十亿美元收入。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d02802001zv78",
              "tags": [
                "算力租赁",
                "AI竞争"
              ],
              "source": "新浪财经",
              "time": "当地时间11月23日"
            }
          ],
          "color": "#1D9BF0",
          "softBg": "#EAF4FE",
          "initial": "x"
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋恢复英伟达 CEO 职务，市值一夜暴增 9520 亿美元",
              "summary": "当地时间11月23日，英伟达宣布董事会一致投票决定恢复黄仁勋总裁兼首席执行官及董事职务，此前他已因个人风波辞职 11 天。消息带动芯片股与 AI 概念全线反弹，英伟达单日收涨 31.48%，市值增加约 9520 亿美元，刷新全球上市公司单日市值增幅纪录。",
              "link": "https://www.sctv.com/news/2125045338276593665",
              "tags": [
                "管理层",
                "股价"
              ],
              "source": "川观新闻",
              "time": "当地时间11月23日"
            }
          ],
          "color": "#76B900",
          "softBg": "#F1F8E5",
          "initial": "N"
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 首席 AI 官：超级智能到来，实验数据成瓶颈",
              "summary": "北京时间11月23日，Meta 首席 AI 官 Alexandr Wang 在长文《Superintelligence is Arriving》中判断，超级智能正在到来，但高水平 AI 的进展将越来越受限于领域知识、实验和反馈机制。他以数学进展为例指出，模型要把抽象推理能力用到工程和商业，还需补上实际情境、行业知识和工作流程，并呼吁同步推进安全、对齐与防护。",
              "link": "https://www.cls.cn/detail/2542129",
              "tags": [
                "超级智能",
                "AI安全"
              ],
              "source": "财联社",
              "time": "11月23日"
            }
          ],
          "color": "#0082FB",
          "softBg": "#EAF3FE",
          "initial": "M"
        }
      ]
    },
    "domestic": {
      "vendors": [
        {
          "name": "阿里云",
          "news": [],
          "color": "#FF6A00",
          "softBg": "#FFF1E6",
          "initial": "阿"
        },
        {
          "name": "火山引擎",
          "news": [],
          "color": "#3370FF",
          "softBg": "#EDF2FF",
          "initial": "火"
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 最新估值或达 6078 亿元",
              "summary": "近日，DeepSeek 完成工商变更，注册资本由 1644.75 万元增至 1991.87 万元，新一轮融资落地信号显现。本轮外部融资统一持股平台杭州程砚新增 31 名合伙人，认缴出资额增至 34.39 亿元。据市场消息，本轮融资募资总额 1055 亿元，DeepSeek 投后估值达 6078 亿元。",
              "link": "https://stock.jrj.com.cn/2026/11/24170259249735.shtml",
              "tags": [
                "融资",
                "估值"
              ],
              "source": "金融界",
              "time": "11月24日消息"
            },
            {
              "title": "知乎参投基金间接入股 DeepSeek，股价大涨 10%",
              "summary": "11月23日，知乎在港交所发布公告，其参投的天津砺思星深股权投资基金已通过中间主体间接投资 DeepSeek，取得低个位数百分比股权。知乎是该基金有限合伙人，权益比例低于 30%。公告披露后，知乎股价应声大涨约 10%。",
              "link": "https://www.ithome.com/1/031/339.htm",
              "tags": [
                "股权投资",
                "跨界"
              ],
              "source": "IT之家",
              "time": "11月23日"
            }
          ],
          "color": "#4D6BFE",
          "softBg": "#EEF0FF",
          "initial": "D"
        },
        {
          "name": "腾讯",
          "news": [],
          "color": "#0052D9",
          "softBg": "#EAF1FC",
          "initial": "腾"
        },
        {
          "name": "小米",
          "news": [],
          "color": "#FF6900",
          "softBg": "#FFF0E6",
          "initial": "米"
        },
        {
          "name": "智谱AI",
          "news": [
            {
              "title": "智谱 GLM-5.4 上线，首搭 Loop Transformer 架构",
              "summary": "11月23日，智谱宣布 GLM-5.4 上线 Coding Plan 订阅体系，新增读图能力，是公司首款采用 Loop Transformer 架构的旗舰模型，将 GLM-5 基座 28 层循环执行两轮以增加推理深度。据第一财经报道，智谱管理层预计 12 月推出约 3 万亿参数的下一款旗舰模型 GLM-5.5。",
              "link": "https://www.yicai.com/brief/103450246.html",
              "tags": [
                "大模型",
                "开源"
              ],
              "source": "第一财经",
              "time": "11月23日"
            }
          ],
          "color": "#3B5BDB",
          "softBg": "#EDF0FD",
          "initial": "智"
        },
        {
          "name": "月之暗面",
          "news": [],
          "color": "#7C5CFF",
          "softBg": "#F1EDFF",
          "initial": "月"
        },
        {
          "name": "华为",
          "news": [],
          "color": "#C7000B",
          "softBg": "#FBEAEA",
          "initial": "华"
        }
      ]
    },
    "other": {
      "categories": [
        {
          "name": "其他厂商",
          "cards": [
            {
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "蚂蚁阿福上线视频咨询，推出福环福戒",
                  "summary": "11月23日，蚂蚁阿福新版上线实时音视频功能，用户可拨打视频电话展示药盒、检查报告进行咨询，也能听咳嗽声追问症状，并可一键连接真人医生。蚂蚁同时公布 AI 健康手环「福环」和 AI 健康戒指「福戒」，可记录心率、血氧、睡眠等数据，由 App 生成健康日报和周报。",
                  "link": "https://c.m.163.com/news/v/VDBG5V056.html",
                  "tags": [
                    "医疗健康",
                    "AI硬件"
                  ],
                  "source": "网易",
                  "time": "11月23日"
                }
              ]
            },
            {
              "title": "Arm",
              "news": [
                {
                  "title": "Arm CEO 哈斯任期延至 2033 年，出任软银副董事长",
                  "summary": "11月23日，英国芯片设计公司 Arm 宣布 CEO 雷内·哈斯任期延长至 2033 年，同时出任软银集团副董事长。哈斯曾在英伟达工作七年，担任计算产品业务总经理，黄仁勋辞职阶段一度被视为英伟达 CEO 热门继任人选，英伟达聘请的猎头公司也曾接洽他。",
                  "link": "https://www.nbd.com.cn/articles/2026-11-23/4656292.html",
                  "tags": [
                    "人事",
                    "半导体"
                  ],
                  "source": "每日经济新闻",
                  "time": "11月23日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏 X-World 升级 1.6，可搭建虚拟城市",
                  "summary": "11月23日，小鹏公布辅助驾驶研发模型 X-World 1.6。研发团队可用实车采集数据重建道路、建筑和路口设施，再改变车流、天气和其他车辆动作，在同一路口反复测试驾驶系统。此前实车测试只遇到一次的场景，如行人突然过街，可用重建画面反复演练。",
                  "link": "https://www.12365auto.com/news/20261124/579666.shtml",
                  "tags": [
                    "世界模型",
                    "自动驾驶"
                  ],
                  "source": "车质网",
                  "time": "11月23日"
                }
              ]
            },
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "马斯克：AI4 芯片成本翻番，AI5 不用于特斯拉车辆",
                  "summary": "马斯克近日透露，特斯拉车载电脑芯片 AI4 的物料清单成本已翻番，主因内存和存储组件涨价，可能导致车价、FSD 订阅服务等跟随上涨。他还表示下一代 AI5 芯片优先留给 Optimus 机器人，不会应用于特斯拉车辆。",
                  "link": "https://www.ithome.com/1/031/915.htm",
                  "tags": [
                    "芯片",
                    "成本"
                  ],
                  "source": "IT之家",
                  "time": "11月23日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "自变量",
              "news": [
                {
                  "title": "自变量发布具身基础模型 WALL-OSS-1.0",
                  "summary": "11月23日，自变量发布新一代具身基础模型 WALL-OSS-1.0，并推出开发者 API。模型在预训练时同时学习语言、图像和机器人动作，在评估人员自由选定的 312 项真机任务中，无需任务示范和专项微调即可完成 55.1%，覆盖工具使用、双臂协作和多步骤操作。",
                  "link": "http://finance.people.com.cn/n1/2026/1124/c1004-40839728.html",
                  "tags": [
                    "具身智能",
                    "基础模型"
                  ],
                  "source": "人民网",
                  "time": "11月23日"
                }
              ]
            },
            {
              "title": "星海图",
              "news": [
                {
                  "title": "星海图发布具身基础模型 G0.7",
                  "summary": "11月24日，星海图发布新一代具身基础模型 G0.7，支持 5 分钟长上下文与 60ms 实时动作生成，进一步推动机器人走向真实产线。",
                  "link": "https://www.cnstock.com/commonDetail/833204",
                  "tags": [
                    "具身智能",
                    "基础模型"
                  ],
                  "source": "上海证券报",
                  "time": "11月24日"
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
              "title": "至简动力 Pre-A 轮",
              "news": [
                {
                  "title": "人形机器人公司至简动力完成 1 亿美元融资",
                  "summary": "11月23日，人形机器人公司至简动力完成由蚂蚁集团领投的 Pre-A 轮融资，规模为 1 亿美元，估值 16 亿美元。腾讯、红杉中国和蓝驰创投等现有投资方也参与了本轮。至简动力董事长、联合创始人王凯向彭博社确认了融资信息。",
                  "link": "https://caifuhao.eastmoney.com/news/20261123170152742623430",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "东方财富",
                  "time": "11月23日"
                }
              ]
            },
            {
              "title": "越凡创新",
              "news": [
                {
                  "title": "配送机器人龙头越凡创新完成数亿元融资",
                  "summary": "近日，社区末端配送机器人公司越凡创新完成数亿元融资，由策源资本领投，多家国资机构共同加码。公司聚焦外卖、快递、生鲜到户无人配送，与华润、龙湖、万科等头部企业合作，在全国数千栋楼宇落地运营，累计服务超 6500 万人次。",
                  "link": "https://36kr.com/p/4082087493112704",
                  "tags": [
                    "机器人",
                    "融资"
                  ],
                  "source": "36氪",
                  "time": "11月24日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "钟南山",
              "news": [
                {
                  "title": "钟南山谈医学 AI：回答要有循证依据",
                  "summary": "11月23日，中国工程院院士钟南山在蚂蚁阿福医疗健康生态大会上表示，医学容不得半点「差不多」，专业医学 AI 回答问题时应给出可追溯的循证依据。他认为专业 AI 可为基层和偏远地区患者提供权威健康指导，但医患交流仍是建立信任的关键，最终如何诊治应由医生决定。",
                  "link": "https://finance.eastmoney.com/a/202611233937220551.html",
                  "tags": [
                    "医疗AI",
                    "行业观点"
                  ],
                  "source": "东方财富",
                  "time": "11月23日"
                }
              ]
            },
            {
              "title": "Vals",
              "news": [
                {
                  "title": "研究：新一代 AI 模型更爱在思维链里爆粗口",
                  "summary": "据人工智能分析公司 Vals 发布的报告，2026 年 7 月后训练的大型语言模型出现粗俗语言的频率明显高于早期模型，且几乎都出现在思维链中。在受评估的 102 个模型中，88 个从未出现粗口，含脏话的运行成功率仅 12%，远低于整体 39% 的水平。",
                  "link": "https://www.163.com/dy/article/LCERNRT50511BLFD.html",
                  "tags": [
                    "大模型",
                    "研究"
                  ],
                  "source": "网易",
                  "time": "11月24日消息"
                }
              ]
            },
            {
              "title": "ZHU·GE",
              "news": [
                {
                  "title": "中国气象局与上海 AI 实验室推出地球科学平台 ZHU·GE",
                  "summary": "11月23日，中国气象局与上海人工智能实验室共同牵头研发的地球系统智能科研平台「ZHU·GE」在雄安气象人工智能国际研讨会上推出。研究人员可用自然语言描述课题，由平台查找文献、调用数据和模型、编写实验程序，已接入约 10PB 公共科学数据和首批 1PB 气象局授权数据。",
                  "link": "https://www.thepaper.cn/newsDetail_forward_34538557",
                  "tags": [
                    "科研平台",
                    "AI应用"
                  ],
                  "source": "澎湃新闻",
                  "time": "11月23日"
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
          "date": "2026-11-23",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "65T tokens",
              "change": "↑16%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "15.4T tokens",
              "change": "↓1%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12.2T tokens",
              "change": "↑3%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "10.2T tokens",
              "change": "—"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.31T tokens",
              "change": "↑28%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.97T tokens",
              "change": "↑48%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.29T tokens",
              "change": "↑461%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.07T tokens",
              "change": "↑17%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.93T tokens",
              "change": "↑23%"
            },
            {
              "model": "MiMo-V2.6-Flash (xiaomi)",
              "score": "3.7T tokens",
              "change": "↑381%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3.47T tokens",
              "change": "↑78%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.45T tokens",
              "change": "↓8%"
            },
            {
              "model": "Step 5 Preview (stepfun)",
              "score": "3.23T tokens",
              "change": "↑999%+"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.12T tokens",
              "change": "↑4%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.91T tokens",
              "change": "↓3%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "2.89T tokens",
              "change": "↑5%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.86T tokens",
              "change": "↑1%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.79T tokens",
              "change": "↑9%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "2.52T tokens",
              "change": "↓32%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.51T tokens",
              "change": "↓24%"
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
