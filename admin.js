const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-28",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 反诉苹果窃密，指控不公平竞争",
              "summary": "当地时间11月27日，OpenAI 在加州圣何塞联邦法院对苹果提起反诉，指控苹果窃取其商业机密并阻挠其与硬件供应商合作。此前苹果曾起诉 OpenAI 窃密，这场诉讼由此变为双方互诉，有分析指其关系到未来 AI 设备由谁主导。",
              "link": "https://news.qq.com/rain/a/20261128A0EKU600",
              "tags": [
                "AI硬件",
                "诉讼"
              ],
              "source": "腾讯新闻",
              "time": "当地时间11月27日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 以项目影响力取代工时评判晋升",
              "summary": "11月27日消息，Anthropic 平台工程负责人凯特琳·莱斯表示，随着 Claude Code 等 AI 编码工具压缩开发周期，公司正调整软件工程师晋升标准，从看重投入工时转向项目实际影响力，如系统延迟降低、规避线上故障等业务成果。",
              "link": "https://www.ithome.com/1/033/141.htm",
              "tags": [
                "AI编程",
                "晋升"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "美国多个学区禁用谷歌 AI 功能",
              "summary": "11月28日消息，美国多个学区正采取措施屏蔽谷歌的人工智能功能，并考虑彻底弃用谷歌产品，除非谷歌提供永久规避 AI 功能的变通方案。这一动向反映出教育领域对 AI 渗透校园的担忧与抵制。",
              "link": "https://www.ithome.com/1/033/977.htm",
              "tags": [
                "AI教育",
                "隐私"
              ],
              "source": "IT之家",
              "time": "11月28日消息"
            },
            {
              "title": "谷歌第 10 代 TPU 芯片将配 512GB HBM5",
              "summary": "11月27日消息，据爆料，谷歌第 10 代 TPU 芯片（代号 Quillfish）将配备 512GB 定制 HBM5 内存，预计由联发科负责设计服务，有望继续采用英特尔 EMIB-T 先进封装，2029 年量产。",
              "link": "https://www.ithome.com/1/033/624.htm",
              "tags": [
                "AI芯片",
                "TPU"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克：谷歌有意从 SpaceX 租用更多算力",
              "summary": "11月28日消息，马斯克在 X 平台透露，谷歌已表示有兴趣从 SpaceX 租用更多算力。随着 SpaceX 数据中心建设推进，其 AI 算力出租业务正吸引大型科技客户，进一步拓展太空与地面算力基础设施的商业化。",
              "link": "https://www.ithome.com/1/033/898.htm",
              "tags": [
                "AI算力",
                "算力出租"
              ],
              "source": "IT之家",
              "time": "11月28日消息"
            },
            {
              "title": "马斯克：Grok Bot 目标让你构建整个公司",
              "summary": "11月28日消息，马斯克谈及 Grok Bot 时表示，其目标是让用户可以构建整个公司。Grok Bot 定位为可执行任务的 AI 智能体，具备交互式购物卡片、订阅模板和可长期保存项目上下文的工作空间，覆盖个人效率与企业办公场景。",
              "link": "https://www.ithome.com/1/033/827.htm",
              "tags": [
                "AI智能体",
                "Grok"
              ],
              "source": "IT之家",
              "time": "11月28日消息"
            }
          ]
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
          "news": [
            {
              "title": "千问辟谣后训练负责人离职传闻",
              "summary": "11月27日，有自媒体称 Qwen 后训练负责人周浩离职，千问官方回应称内容纯属造谣，将起诉追究法律责任。千问表示近期针对 Qwen 大模型团队的不实信息持续出现，公司将依法追究相关主体法律责任。",
              "link": "https://www.chinastarmarket.cn/detail/2546467",
              "tags": [
                "辟谣",
                "大模型"
              ],
              "source": "科创板日报",
              "time": "11月27日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "豆包大模型已服务八成国内头部电视厂商",
              "summary": "11月27日，字节火山引擎透露，豆包大模型已服务八成国内头部电视厂商，创维、长虹、海信、TCL 等均已推出量产电视。2026 年双十一期间，豆包大模型版电视在抖音电商渠道销售额破亿。",
              "link": "https://www.ithome.com/1/033/718.htm",
              "tags": [
                "豆包大模型",
                "智能电视"
              ],
              "source": "IT之家",
              "time": "11月27日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 安卓端新增资费查看，或推付费模式",
              "summary": "11月27日，DeepSeek 安卓 App 更新 2.10.0 版本后新增对话资费查看功能，用户可查看每轮对话消耗额度对应的具体资费，计费模式与 API 官方文档一致。此前 DeepSeek 已对长对话、单日调用额度作出限制，此举或为推出 App 付费模式铺垫。",
              "link": "https://news.qq.com/rain/a/20261127A0972U00",
              "tags": [
                "付费模式",
                "额度"
              ],
              "source": "腾讯新闻",
              "time": "11月27日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "微信开源电商多模态模型 WeMM-Ecom",
              "summary": "11月27日，微信开源 WeMM-Ecom 多模态基础模型家族，已深度服务微信电商数百个业务流程。全系列模型原生支持「快速直答」与「深度思考」双模式，并开放 BF16、FP8、GPTQ、GGUF 全套权重。",
              "link": "https://www.ithome.com/1/033/649.htm",
              "tags": [
                "多模态",
                "开源"
              ],
              "source": "IT之家",
              "time": "11月27日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "消息称小米 AI 眼镜 2 代下月中旬上市",
              "summary": "11月27日消息，据《科创板日报》独家获悉，小米 AI 眼镜 2 代或将于 12 月中旬与小米 18 标准版手机同步发布，并于当天上市开售。这是小米在 AI 智能眼镜领域的又一款产品，进一步加码 AI 可穿戴设备。",
              "link": "https://www.ithome.com/1/033/203.htm",
              "tags": [
                "AI眼镜",
                "可穿戴"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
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
              "title": "华为 HarmonyOS 7 AI 快捷栏逐步放量",
              "summary": "11月28日消息，华为 HarmonyOS 7 系统的 AI 快捷栏逐步放量，8GB 内存手机、折叠屏、平板均在支持范围内。该快捷栏整合小艺等 AI 能力，为用户提供更便捷的系统级 AI 入口。",
              "link": "https://news.qq.com/rain/a/20261128A0AKGQ00",
              "tags": [
                "AI助手",
                "HarmonyOS"
              ],
              "source": "腾讯新闻",
              "time": "11月28日消息"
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
              "title": "三星",
              "news": [
                {
                  "title": "三星组建机器人团队，推进半导体工厂无人化",
                  "summary": "11月26日，三星电子 DS 部门新设机器人团队，由李锡元副社长负责，研发适配半导体工厂的机器人技术并落地产线。规划年内选定合作厂商、明年技术评估、2028 年正式投入产线，以减少设备维保、零部件补给等环节的人工手工作业。",
                  "link": "https://36kr.com/newsflashes/4087242499619202",
                  "tags": [
                    "工业机器人",
                    "半导体"
                  ],
                  "source": "36氪",
                  "time": "11月26日"
                },
                {
                  "title": "韩国政府要求三星开发 Jetson Thor 竞品",
                  "summary": "11月27日消息，据爆料，韩国政府要求三星电子开发英伟达 Jetson Thor 竞品芯片，但企业方反应谨慎。三星面临国内市场有限、生态建设落后、芯片设计业务深陷亏损等阻碍，推进物理 AI 芯片布局存在挑战。",
                  "link": "https://www.ithome.com/1/033/619.htm",
                  "tags": [
                    "物理AI",
                    "AI芯片"
                  ],
                  "source": "IT之家",
                  "time": "11月27日消息"
                }
              ]
            },
            {
              "title": "美团",
              "news": [
                {
                  "title": "美团王兴：明年 AI 资本开支将低于今年",
                  "summary": "11月27日消息，美团 CEO 王兴在财报电话会上表示，与微信小微的试点合作按计划推进，聚焦本地服务场景。在 AI 资本开支上坚持 ROI 导向、审慎投入，今年已提前锁定部分算力资源，预计明年 AI 相关资本开支将低于今年。",
                  "link": "https://www.ithome.com/1/033/748.htm",
                  "tags": [
                    "AI资本开支",
                    "本地服务"
                  ],
                  "source": "IT之家",
                  "time": "11月27日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "奔驰",
              "news": [
                {
                  "title": "奔驰 Momenta R7 世界模型将搭载更多燃油车",
                  "summary": "11月27日消息，梅赛德斯-奔驰公布辅助驾驶与 AI 智能座舱更多信息，是首批实现 Momenta R7 世界模型上车的豪华品牌。奔驰与 Momenta 共创的城区及高速领航辅助驾驶融合世界模型与强化学习，场景能力提升 3 至 5 倍，2027 年将陆续搭载于更多燃油车型。",
                  "link": "https://news.qq.com/rain/a/20261127A0ARXK00",
                  "tags": [
                    "世界模型",
                    "辅助驾驶"
                  ],
                  "source": "腾讯新闻",
                  "time": "11月27日消息"
                }
              ]
            },
            {
              "title": "问界",
              "news": [
                {
                  "title": "问界发布整车一体 L3 架构",
                  "summary": "11月27日，赛力斯副总裁、问界 CTO 周林发布问界整车一体 L3 架构，包含 L3 级全域感知、决策协同控制与场景体验。周林表示，L3 时代核心体验就是脱手脱眼，问界辅助驾驶里程已超 120 亿公里。",
                  "link": "https://news.qq.com/rain/a/20261127A06UOL00",
                  "tags": [
                    "L3自动驾驶",
                    "智驾"
                  ],
                  "source": "腾讯新闻",
                  "time": "11月27日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "开源鸿蒙",
              "news": [
                {
                  "title": "开源鸿蒙具身智能操作系统 RoboOH 2.0 发布",
                  "summary": "11月28日，2026 开源鸿蒙技术大会上，开源鸿蒙具身智能操作系统 RoboOH 2.0 Release 版本正式发布。该系统通过 RoboMaestro 运行底座与 RoboFrame 本体抽象层，构建兼容多种技术路线、支持不同机器人本体的开放架构，为国产具身智能提供系统级底座。",
                  "link": "https://www.ithome.com/1/033/980.htm",
                  "tags": [
                    "具身智能",
                    "操作系统"
                  ],
                  "source": "IT之家",
                  "time": "11月28日"
                }
              ]
            },
            {
              "title": "智元机器人",
              "news": [
                {
                  "title": "智元精灵 G2 机器人在产线并线生产",
                  "summary": "11月27日，智元宣布旗下机器人精灵 G2 在龙旗科技产线正式承担喇叭 BOX 安装任务并实现并线生产。这是人形机器人在电子制造产线落地的又一进展，展示具身智能在真实工业生产场景中的实用价值。",
                  "link": "https://www.ithome.com/1/033/744.htm",
                  "tags": [
                    "人形机器人",
                    "产线落地"
                  ],
                  "source": "IT之家",
                  "time": "11月27日"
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
              "title": "零次方机器人",
              "news": [
                {
                  "title": "零次方机器人完成数亿元 A 轮融资",
                  "summary": "近日，具身智能公司零次方机器人完成新一轮数亿元融资，投资方包括清科产投、锡洲国际、卓源亚洲等多家产业资本，老股东同创伟业、力合基金等继续加注。资金将用于扩充已跑通场景的落地规模，并为年底开放的 Picking API 储备算力。",
                  "link": "https://news.qq.com/rain/a/20261127A0FEYZ00",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "腾讯新闻",
                  "time": "11月27日消息"
                }
              ]
            },
            {
              "title": "大衍科技",
              "news": [
                {
                  "title": "触觉手套公司大衍科技完成数千万元 Pre-A 轮融资",
                  "summary": "近日，触觉数据与具身智能基础设施公司大衍科技完成数千万元 Pre-A 轮融资，由赛智伯乐领投，普华、浙商创投等跟投。资金将主要用于数据中心建设与触觉手套产线搭建，加速触觉数据在具身智能领域的落地。",
                  "link": "https://news.qq.com/rain/a/20261127A066N600",
                  "tags": [
                    "触觉数据",
                    "融资"
                  ],
                  "source": "腾讯新闻",
                  "time": "11月27日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "冯骥",
              "news": [
                {
                  "title": "冯骥长文谈后 AI 时代：智力成资本要素",
                  "summary": "11月27日，《黑神话：悟空》制作人冯骥发表长文《后 AI 时代最重要的问题》，认为 AI 正改写一条数百年未变的硬边界，智力首次脱离肉身，从劳动要素变成资本要素，并追问「如果有一天没有任何工作需要人了，人该怎么办」。",
                  "link": "https://www.ithome.com/1/033/927.htm",
                  "tags": [
                    "AI就业",
                    "行业观点"
                  ],
                  "source": "IT之家",
                  "time": "11月27日"
                }
              ]
            },
            {
              "title": "太空数据中心",
              "news": [
                {
                  "title": "我国太空数据中心在轨技术试验平台上线",
                  "summary": "11月27日，2026 太空数据中心建设工作推进大会举行，太空数据中心在轨技术试验平台正式上线，依托超大功率太空数据中心首发技术试验星「辰光一号 01 星」构建，标志着辰光一号转入在轨试验服务阶段。",
                  "link": "https://www.ithome.com/1/033/983.htm",
                  "tags": [
                    "太空算力",
                    "数据中心"
                  ],
                  "source": "IT之家",
                  "time": "11月27日"
                }
              ]
            },
            {
              "title": "AI就业",
              "news": [
                {
                  "title": "纳德拉承认微软放缓应届生招聘",
                  "summary": "11月27日消息，微软 CEO 纳德拉在一档播客中坦言，公司已放缓招聘应届毕业生及初级岗位的速度，AI 时代年轻人的第一份工作更难拿。这反映出 AI 对初级岗位的替代效应正逐步显现，引发对就业市场的关注。",
                  "link": "https://www.ithome.com/1/033/309.htm",
                  "tags": [
                    "AI就业",
                    "招聘"
                  ],
                  "source": "IT之家",
                  "time": "11月27日消息"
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
          "date": "2026-11-27",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "83.1T tokens",
              "change": "↑33%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "38.7T tokens",
              "change": "↑999%+"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.9T tokens",
              "change": "↓11%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "13.2T tokens",
              "change": "↑22%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.42T tokens",
              "change": "↓15%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.36T tokens",
              "change": "↓12%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.85T tokens",
              "change": "↑37%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.73T tokens",
              "change": "↑15%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.27T tokens",
              "change": "↑20%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.16T tokens",
              "change": "↑23%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.48T tokens",
              "change": "↑19%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.43T tokens",
              "change": "↑12%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3.14T tokens",
              "change": "↓10%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.09T tokens",
              "change": "↑11%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.73T tokens",
              "change": "↓5%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.72T tokens",
              "change": "↑2%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.59T tokens",
              "change": "↓10%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.57T tokens",
              "change": "↑15%"
            },
            {
              "model": "DeepSeek V4 Flash 0423 (deepseek)",
              "score": "1.89T tokens",
              "change": "↓4%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "1.85T tokens",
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
