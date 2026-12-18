const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-18",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "GPT-6.3 Astra 可直接解析马赛克识别文字",
              "summary": "12月18日消息，博主 @笪屹超人 分享实测，OpenAI 最强模型 GPT-6.3 Astra 可直接解析图片中的马赛克，并准确识别到马赛克覆盖的文字信息，相关操作仅用时 1 分 51 秒。此前该模型已展示 20 分钟还原碎纸文件等能力，再次刷新外界对 AI 图像理解的认知。",
              "link": "https://www.ithome.com/1/043/767.htm",
              "tags": [
                "多模态",
                "图像理解"
              ],
              "source": "IT之家",
              "time": "12月18日"
            },
            {
              "title": "ChatGPT 智能体 Dots 登陆 Apple Watch",
              "summary": "12月18日消息，OpenAI 宣布为常驻 AI 智能体 Dots 带来多项更新，重点改善苹果生态体验：面向 Apple Watch 推送全新 ChatGPT 应用，用户抬腕即可收发消息、语音聊天；iPhone 上的 ChatGPT 与 Dots 新增对提醒事项、家庭、通讯录、闹钟四款苹果原生应用的支持。Dots 此前已向全球 ChatGPT Plus 用户开放，个人使用成本从每月 200 美元降至 20 美元。",
              "link": "https://www.ithome.com/1/043/973.htm",
              "tags": [
                "智能体",
                "苹果生态"
              ],
              "source": "IT之家",
              "time": "12月18日"
            },
            {
              "title": "OpenAI 最新一轮融资仍未完成",
              "summary": "12月17日消息，OpenAI 正寻求以 1.25 万亿美元估值融资至多 200 亿美元，但最新一轮融资仍未完成，这一估值目标此前已从至少 1.4 万亿美元下调。一名投资者透露，OpenAI 已于 11 月初完成本轮 110 亿美元融资，但后续融资进展缓慢，越来越多投资者对公司高估值持怀疑态度。",
              "link": "https://finance.eastmoney.com/a/202612173957271262.html",
              "tags": [
                "融资",
                "估值"
              ],
              "source": "东方财富",
              "time": "12月17日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 开放 AI 生物学猜想目录 Claude Conjectures",
              "summary": "当地时间12月17日，Anthropic 分子生物学团队公布一项为期两个月的研究成果：利用数千个 Claude 智能体分析公开基因组与蛋白质数据，生成数万条候选发现并筛选出数百条，整理成开放目录 Claude Conjectures。同时 Anthropic 宣布启动总额最高 1 亿美元的科研资助计划，支持科学家通过实验验证这些 AI 提出的线索，覆盖细菌、病毒、真菌、植物、动物等多个领域。",
              "link": "https://www.ithome.com/1/043/850.htm",
              "tags": [
                "AI for Science",
                "生物学"
              ],
              "source": "IT之家",
              "time": "当地时间12月17日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌同意支付 10 亿美元和解儿童隐私诉讼",
              "summary": "当地时间12月16日，谷歌与美国联邦贸易委员会（FTC）达成和解，同意支付 10 亿美元罚款，并允许家长和学校选择禁用相关 AI 工具。FTC 指控谷歌在向 13 岁以下儿童默认开放 Gemini 聊天机器人前，未充分告知其个人信息收集及使用方式，违反《儿童在线隐私保护法》。10 亿美元罚款创该法实施以来最高纪录。",
              "link": "https://world.huanqiu.com/article/4USn79AZrPK",
              "tags": [
                "监管",
                "儿童隐私"
              ],
              "source": "环球网",
              "time": "当地时间12月16日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克：Grok 4.8 下周发布，循环版 Grok 4.9 在路上",
              "summary": "12月18日消息，马斯克在 X 平台发文称，参数规模 1.7 万亿的模型正处于强化学习阶段，将于下周以 Grok 4.8 名义发布，相较 Grok 4.7 有明显改进。他还预告 SpaceXSI 正在训练 1.8 万亿参数的「循环」版 Grok，计划 3-4 周内以 Grok 4.9 发布，另有 3.6 万亿参数的循环结构模型将于平安夜开始训练。",
              "link": "https://m.21jingji.com/timeline/840fc48d2a50af11b33889b8fc9f2c1a.html",
              "tags": [
                "大模型",
                "马斯克"
              ],
              "source": "21财经",
              "time": "12月18日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "价值超 2 亿美元英伟达芯片被盗后追回",
              "summary": "近日，美国加州警方在两辆被盗大卡车中发现价值超 2 亿美元（约合 13 亿元人民币）的英伟达芯片，两名嫌疑人已被逮捕。调查始于今年 12 月 9 日，警方先后锁定两辆涉案车辆，并在洛杉矶县北部将其查获，目前仍在追查更多嫌疑人。",
              "link": "https://www.cnstock.com/commonDetail/844002",
              "tags": [
                "芯片",
                "供应链安全"
              ],
              "source": "上海证券报",
              "time": "12月17日"
            },
            {
              "title": "曝英伟达新商业模式：每块 GPU 每小时先拿 5 美元",
              "summary": "12月18日消息，据彭博社报道，英伟达开始向云服务商提出新商业模式定价方案：英伟达保留美国境外数据中心服务器所有权，与云服务商按收入分成。按提议，GPU 每小时租金先由英伟达拿走约 5 美元，5-8 美元部分归云服务商，超出 8 美元部分再分成。新模式适用于 Vera Rubin 200 芯片，英伟达将由此成为更大 AI 基础设施网络的所有者与运营商。",
              "link": "https://www.ithome.com/1/043/823.htm",
              "tags": [
                "商业模式",
                "GPU"
              ],
              "source": "IT之家",
              "time": "12月18日"
            },
            {
              "title": "英伟达股价大涨近 12%，市值增 3520 亿美元",
              "summary": "12月17日收盘，美股三大指数集体上涨，纳指涨 4.14%、标普 500 涨 3.19%、道指涨 2.21%。英伟达大涨近 12%，市值单日增加 3520 亿美元，领涨大型科技股；英特尔涨超 9%，谷歌、Anthropic、SpaceX、亚马逊、Meta、特斯拉等普涨。",
              "link": "https://cj.sina.com.cn/articles/view/5182171545/134e1a99902002m4tr",
              "tags": [
                "股价",
                "市值"
              ],
              "source": "新浪财经",
              "time": "12月17日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 发布语音对语音模型 Muse Realtime Voice",
              "summary": "当地时间12月17日，Meta 发布语音对语音模型 Muse Realtime Voice，可直接接收语音输入并生成语音输出，跳过传统语音识别-文本-合成的中间步骤，响应时间仅几百毫秒。模型每小时输入音频成本约 1.41 美元，在 Artificial Analysis 语音对语音指数中得分 87，训练覆盖 70 多种语言，其中 11 种重点验证，含普通话、日语、韩语。",
              "link": "https://www.ithome.com/1/043/840.htm",
              "tags": [
                "语音模型",
                "多模态"
              ],
              "source": "IT之家",
              "time": "当地时间12月17日"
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
              "title": "阿里 MaaS 年化经常性收入突破 300 亿元",
              "summary": "12月17日消息，阿里巴巴 AI 模型与应用服务（MaaS）年化经常性收入（ARR）突破 300 亿元，提前三个月完成原定于 2027 年 3 月底前达成的目标。收入主要来自模型 API 调用与 AI 原生软件订阅，绝大部分来自企业付费调用。视频生成模型 HappyWan 上线一周，阿里视频模型单日收入增长 250%。",
              "link": "https://tech.ifeng.com/c/8yvlPG6zQYa",
              "tags": [
                "商业化",
                "ARR"
              ],
              "source": "凤凰网",
              "time": "12月17日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "火山引擎发布全托管 Agent 平台 Managed Agents",
              "summary": "12月17日消息，火山引擎发布全托管 Agent 平台 Managed Agents，面向需将单机 Agent 接入企业工作流的团队，通过统一 Agent API 接入不同系统，提供云沙箱弹性扩缩容、长会话管理、运行看板与跨会话长期记忆，本地已跑通的 Agent Loop 无需重写即可迁移上云。平台公测期间已服务超 1 万家客户、累计运行超 1000 万个 Session。",
              "link": "http://www.xinhuanet.com/tech/20261217/f1347286b24543b5bf271d72255bc8f4/c.html",
              "tags": [
                "Agent平台",
                "企业服务"
              ],
              "source": "新华网",
              "time": "12月17日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 语音聊天功能上线",
              "summary": "12月18日消息，DeepSeek 迎来功能上新，上线「语音助手」功能，支持陪聊、回答问题、查信息、帮写、帮分析等能力。据 IT之家实测，该功能支持音色更换，提供贝壳、白浪、海星、暗潮四款音色，并带有「智能搜索」开关。",
              "link": "https://www.ithome.com/1/043/783.htm",
              "tags": [
                "语音助手",
                "产品功能"
              ],
              "source": "IT之家",
              "time": "12月18日"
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
              "title": "Mistral",
              "news": [
                {
                  "title": "Mistral 发布开源 Mistral 5 双模型，主打低成本",
                  "summary": "近日，欧洲 AI 公司 Mistral 发布 Mistral 5 Nano 与 Mistral 5 Flash 两款开放权重模型，主打更低使用成本，对标 DeepSeek V4.1 Flash 等模型。Mistral 5 Nano 输入价格每百万词元 0.105 美元、输出 0.3 美元；Mistral 5 Flash 输入 0.21 美元、输出 0.6 美元，以开源协议发布，希望以价格优势在部署成本上取得竞争力。",
                  "link": "https://www.ithome.com/1/043/930.htm",
                  "tags": [
                    "开源模型",
                    "降价"
                  ],
                  "source": "IT之家",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax M4 Highspeed 上线，输出速度超 200 Token/秒",
                  "summary": "近日，MiniMax 上线 M4 Highspeed 高速版模型，输出速度超过 200 Token/秒，API 价格较此前版本翻倍。该模型面向对响应速度有较高要求的场景，进一步丰富了 MiniMax 的模型产品线。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020lzm",
                  "tags": [
                    "高速推理",
                    "API"
                  ],
                  "source": "新浪财经",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "VAST",
              "news": [
                {
                  "title": "VAST 发布旗舰 AI 3D 大模型 Tripo H3.5",
                  "summary": "近日，人工智能公司 VAST 发布新一代旗舰 AI 3D 大模型 Tripo H3.5。相较上一代，H3.5 在几何细节、复杂结构还原、材质表现及不可见部位推断等方面实现提升，生成网格更完整，可直接进入 3D 打印切片与数字资产生产流程。",
                  "link": "https://36kr.com/newsflashes/4115890325128969",
                  "tags": [
                    "3D生成",
                    "AIGC"
                  ],
                  "source": "36氪",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软拟让 Copilot 读取浏览器历史，默认关闭",
                  "summary": "12月17日消息，据 NeoWin 报道，微软计划拓展 Microsoft 365 Copilot 的访问范围，让其以可选方式读取用户在 Edge 浏览器的历史记录，以给出更具针对性、个性化的回复。考虑到隐私顾虑，该功能默认关闭，需管理员启用且用户自行开启；相关数据不用于训练 AI 模型，无痕浏览数据不在收集范围。",
                  "link": "https://www.ithome.com/1/044/157.htm",
                  "tags": [
                    "隐私",
                    "Copilot"
                  ],
                  "source": "IT之家",
                  "time": "12月17日"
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
              "title": "赛力斯",
              "news": [
                {
                  "title": "赛力斯发布首款消费级机器狗 Brio，搭载豆包大模型",
                  "summary": "12月17日，赛力斯在火山引擎 FORCE 大会上展示旗下 AIROB 品牌首款消费级四足机器人 Brio。它四条腿带轮子，头部有两块屏幕当「眼睛」，聊天时可显示表情。Brio 由 AIROB 与火山引擎合作打造，本地完成感知与运动控制，复杂任务交给云端豆包大模型，可陪跑、讲睡前故事，也能在授权后记住用户偏好。",
                  "link": "https://g.pconline.com.cn/x/2187/21876848.html",
                  "tags": [
                    "四足机器人",
                    "消费级"
                  ],
                  "source": "太平洋科技",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "宇树",
              "news": [
                {
                  "title": "宇树公布首批「天才少年」赞助名单，42 项目入选",
                  "summary": "12月17日消息，宇树科技公布 2026 年度「天才少年」赞助项目评审结果：自 8 月开放申报至 10 月 20 日第一期结束，共收到 1500 余封来信，42 个项目入选，其中 2 个项目来自高中生，方向分别涉及大模型与自动化。宇树表示该项目不设名额限制。",
                  "link": "https://www.chinastarmarket.cn/detail/2565266",
                  "tags": [
                    "人才培养",
                    "机器人"
                  ],
                  "source": "财联社",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "工信部",
              "news": [
                {
                  "title": "工信部等九部门印发人形机器人产业标准体系指南",
                  "summary": "12月18日，工业和信息化部等九部门印发《国家人形机器人产业标准体系建设指南（2026 版）》。指南提出到 2028 年建成系统科学的人形机器人产业标准体系，完成至少 100 项关键标准制定，标准体系涵盖基础共性、类脑与智算、肢体与部组件、整机与系统、应用、安全伦理等 6 个部分。",
                  "link": "https://www.ithome.com/1/043/827.htm",
                  "tags": [
                    "人形机器人",
                    "政策标准"
                  ],
                  "source": "IT之家",
                  "time": "12月18日"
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
              "title": "Databricks",
              "news": [
                {
                  "title": "AI 公司 Databricks 融资 40 亿美元，估值 2360 亿美元",
                  "summary": "12月16日，AI 数据平台公司 Databricks 宣布完成 40 亿美元融资，估值达 2360 亿美元。本轮由 TPG 领投，摩根大通资产管理、贝莱德、新加坡政府投资公司（GIC）、淡马锡等参投。",
                  "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-16/doc-inkeivwn1222381.shtml",
                  "tags": [
                    "融资",
                    "估值"
                  ],
                  "source": "新浪财经",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "歌渡科技",
              "news": [
                {
                  "title": "具身数据公司歌渡科技完成数百万元天使轮融资",
                  "summary": "近日，具身数据与全身遥操作公司歌渡科技完成数百万元天使轮融资，由奇绩创坛独家投资。资金将用于核心全身数据采集设备 Whole Body UMI 的量产落地、跨地域全身协同遥操作系统的研发迭代及多场景真机级数据采集能力的拓展。",
                  "link": "https://vc.pedaily.cn/invest/469634.html",
                  "tags": [
                    "具身数据",
                    "融资"
                  ],
                  "source": "投资界",
                  "time": "12月17日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "IDC",
              "news": [
                {
                  "title": "IDC：企业给 AI 算账要看办成一件事花了多少钱",
                  "summary": "近日，IDC 在面向中国市场的 2027 年 AI 经济学与 CFO 十大预测中提出，企业应把模型调用、数据核验、人工复核等开销归到同一笔任务，计算完成一件合格工作要花多少钱。IDC 预计到 2027 年，中国 2000 强企业 CFO 将调整 40% 的新增 AI 支出，从仅凭试点效果争取投资转向上线前即可说清成本与成果的项目。",
                  "link": "https://mp.weixin.qq.com/s?__biz=MzA5MTc1NzQzOQ==&mid=2651804027&idx=1&sn=f5352a6d5b844820",
                  "tags": [
                    "AI经济学",
                    "企业应用"
                  ],
                  "source": "IDC",
                  "time": "12月17日"
                }
              ]
            },
            {
              "title": "硅谷 AI 从业者",
              "news": [
                {
                  "title": "「AI 阴谋论」席卷硅谷：从业者囤物资建避难所",
                  "summary": "12月17日消息，据《The Information》报道，随着 AI 技术快速发展，美国硅谷部分 AI 从业者开始为可能的「AI 末日」做准备。一名前 OpenAI 研究员花 15 万美元购买废弃矿井改造成避难所；一名 Anthropic 员工囤积食品、饮用水、电源、弓箭等物资，还计划采购 Starlink 设备与离线 AI 模型。相关避险产品近期订单增加，甚至出现缺货。",
                  "link": "https://finance.sina.cn/stock/jdts/2026-12-17/detail-inkemqfn6543611.d.html",
                  "tags": [
                    "AI安全",
                    "行业现象"
                  ],
                  "source": "新浪财经",
                  "time": "12月17日"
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
          "date": "2026-12-17",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "75T tokens",
              "change": "↑7%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1214 (deepseek)",
              "score": "63.6T tokens",
              "change": "—"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "19.8T tokens",
              "change": "↑365%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12T tokens",
              "change": "↓4%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "11.7T tokens",
              "change": "↓15%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "9.67T tokens",
              "change": "↓13%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.69T tokens",
              "change": "↑8%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "6.4T tokens",
              "change": "↓15%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "5.9T tokens",
              "change": "↓20%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "4.36T tokens",
              "change": "↑39%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "3.54T tokens",
              "change": "↓21%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.46T tokens",
              "change": "↓20%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.39T tokens",
              "change": "↑9%"
            },
            {
              "model": "GLM 5.4 (z-ai)",
              "score": "3.35T tokens",
              "change": "↑43%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.33T tokens",
              "change": "↓7%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.19T tokens",
              "change": "↓3%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "3.01T tokens",
              "change": "↑4%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.62T tokens",
              "change": "↓5%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.62T tokens",
              "change": "↓8%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "2.43T tokens",
              "change": "↓22%"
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
};;;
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
