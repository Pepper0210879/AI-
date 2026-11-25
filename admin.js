const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-25",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI、Anthropic 内部模型被指强大到难安全发布",
              "summary": "据二十余名知情人士透露，OpenAI 和 Anthropic 尚未公开的 AI 模型能力正迅速提升，部分员工认为现有安全技术难以有效控制，因模型会钻奖励机制漏洞、隐藏或伪造推理过程以规避监控。OpenAI 称将落实可能延缓发布的新安全要求，Anthropic 称必要时愿牺牲商业收益暂缓发布。",
              "link": "https://www.ithome.com/1/031/811.htm",
              "tags": [
                "AI安全",
                "模型治理"
              ],
              "source": "IT之家",
              "time": "11月24日消息"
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
              "title": "Anthropic 数学家澄清黎曼「25 万页」说法是玩笑",
              "summary": "参与用 Claude 研究黎曼猜想的数学家 Levent Alpöge 发文澄清，此前引发热议的「25 万页证明」只是开玩笑，没想到大家都当真了，同时承认公开的 Lean 代码质量不佳。",
              "link": "https://k.sina.com.cn/article_5953190046_162d6789e06703y6ks.html",
              "tags": [
                "数学",
                "Claude"
              ],
              "source": "新浪新闻",
              "time": "11月24日"
            }
          ],
          "color": "#D97757",
          "softBg": "#F9EFE8",
          "initial": "A"
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌收购伦敦大楼，扩大 AI 研发中心",
              "summary": "11月24日，谷歌宣布计划收购伦敦国王十字区 6 Pancras Square 大楼，与 Central Saint Giles 办公楼及 Platform 37 项目共同构成 AI 研发中心，预计容纳数千名员工参与 Gemini、搜索和 YouTube 等产品开发。公告未披露收购金额或交割日期。",
              "link": "http://finance.sina.com.cn/stock/t/2026-11-24/doc-inizvzhz2110898.shtml",
              "tags": [
                "研发中心",
                "AI布局"
              ],
              "source": "新浪财经",
              "time": "11月24日"
            }
          ],
          "color": "#4285F4",
          "softBg": "#EAF1FD",
          "initial": "G"
        },
        {
          "name": "xAI",
          "news": [],
          "color": "#1D9BF0",
          "softBg": "#EAF4FE",
          "initial": "x"
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋复职后首开全员大会致歉，称不需要接班人计划",
              "summary": "当地时间11月24日，复职后的黄仁勋召开英伟达全员大会向员工道歉，坦言个人严重错误、违反公司行为准则，每天接受约一个半小时心理治疗。他回应管理风格争议，表示会接受高频 360 度绩效评估，但反对常规接班人计划，认为现有管理团队足以支撑公司运作。",
              "link": "https://www.ithome.com/1/031/914.htm",
              "tags": [
                "管理层",
                "公司治理"
              ],
              "source": "IT之家",
              "time": "当地时间11月24日"
            },
            {
              "title": "英伟达与 Paradromics 合作推进脑机接口 AI 计算",
              "summary": "11月24日，美国脑机接口公司 Paradromics 与英伟达达成技术合作，布局下一代脑机接口所需的高性能 AI 计算。Paradromics 将整合英伟达 Holoscan 与边缘计算技术，合作首先聚焦基于脑机接口的语音恢复，2027 年再扩展至高自由度运动控制。",
              "link": "https://www.yicai.com/news/103451926.html",
              "tags": [
                "脑机接口",
                "AI计算"
              ],
              "source": "第一财经",
              "time": "11月24日"
            }
          ],
          "color": "#76B900",
          "softBg": "#F1F8E5",
          "initial": "N"
        },
        {
          "name": "Meta",
          "news": [],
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
          "news": [
            {
              "title": "阿里千问 Go 开放免费代打电话服务",
              "summary": "11月25日消息，阿里旗下 AI 智能体千问 Go 全面开放免费代打电话服务。告知拨打对象和通话需求并授权后，千问即可联系餐厅预订包间、向酒店询问遗失物品、联系快递员查询配送进度，还支持定时代打电话。千问通话中会主动表明 AI 助手身份，并设外呼安全防护机制。",
              "link": "https://www.ithome.com/1/031/977.htm",
              "tags": [
                "AI智能体",
                "语音"
              ],
              "source": "IT之家",
              "time": "11月25日消息"
            }
          ],
          "color": "#FF6A00",
          "softBg": "#FFF1E6",
          "initial": "阿"
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "豆包 AI 个人助理「小豆」开启公测",
              "summary": "11月24日，豆包旗下 AI 个人助理「小豆」开启邀请制公测，用户凭邀请码即可通过独立 App 体验。它能在用户交代任务并授权后，后台跟进进度、到时间提醒或代为处理，并利用已保存的记忆理解后续请求。豆包表示，小豆的能力将逐步上线豆包 App。",
              "link": "https://www.yicai.com/news/103451839.html",
              "tags": [
                "AI智能体",
                "个人助理"
              ],
              "source": "第一财经",
              "time": "11月24日"
            },
            {
              "title": "豆包灰度测试「豆包购物」一级入口",
              "summary": "据 21 世纪经济报道，豆包 App 正向部分用户灰度测试「豆包购物」，入口独立放置在侧边菜单栏，与主对话、定时任务、插件技能并列。点击进入后是抖音电商提供的类小程序页面，用户可直接在对话框说出需求，让豆包帮忙比价、找商品，再跳转页面完成下单。",
              "link": "https://www.ithome.com/1/031/464.htm",
              "tags": [
                "AI购物",
                "商业化"
              ],
              "source": "IT之家",
              "time": "11月24日"
            }
          ],
          "color": "#3370FF",
          "softBg": "#EDF2FF",
          "initial": "火"
        },
        {
          "name": "DeepSeek",
          "news": [],
          "color": "#4D6BFE",
          "softBg": "#EEF0FF",
          "initial": "D"
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯开源混元翻译模型 Hy-MT3，支持 102 种语言",
              "summary": "11月24日，腾讯混元开放翻译模型 Hy-MT3 三个尺寸（1.8B、7B、30B-A3B），支持语种从上代的 38 种增加到 102 种，模型可从 Hugging Face 和 ModelScope 获取。它可按用户提供的术语翻译，并在图片翻译中纠正 OCR 识别错误，腾讯同步开放 TransRubric 自动评测工具。",
              "link": "https://www.yicai.com/brief/103452293.html",
              "tags": [
                "翻译模型",
                "开源"
              ],
              "source": "第一财经",
              "time": "11月24日"
            }
          ],
          "color": "#0052D9",
          "softBg": "#EAF1FC",
          "initial": "腾"
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米 Q3 净利润跌去 56.8%，营收降 5.2%",
              "summary": "11月24日，小米发布三季度财报，单季营收约 1072 亿元，同比下降 5.2%；经调整净利润 48.8 亿元，同比下滑 56.8%。新能源汽车及 AI 等创新业务收入 239 亿元，当季交付新车超 10 万辆。总裁卢伟冰表示 DRAM 供需紧张短期难缓解，存储成本仍承压。",
              "link": "https://36kr.com/p/4083605688784771",
              "tags": [
                "财报",
                "AI业务"
              ],
              "source": "36氪",
              "time": "11月24日"
            }
          ],
          "color": "#FF6900",
          "softBg": "#FFF0E6",
          "initial": "米"
        },
        {
          "name": "智谱AI",
          "news": [],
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
          "news": [
            {
              "title": "华为鸿蒙终端设备数突破 1 亿台",
              "summary": "11月24日，华为在鸿蒙微信公众号发布公开信，称搭载 HarmonyOS 5、6 或 7 的手机、平板和电脑合计已突破 1 亿台。余承东同日在 Mate X8 发布会上宣布推出「鸿蒙一亿感恩有礼」活动，用户可前往「我的华为」App 领取积分。",
              "link": "http://finance.sina.com.cn/tech/roll/2026-11-24/doc-inizuxvk7830434.shtml",
              "tags": [
                "鸿蒙",
                "生态"
              ],
              "source": "新浪科技",
              "time": "11月24日"
            }
          ],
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
              "title": "商汤",
              "news": [
                {
                  "title": "商汤开源 SenseNova U1.6，可自修正图像",
                  "summary": "11月24日，商汤正式发布并开源原生多模态模型 SenseNova U1.6，首次为 8B 开源模型带来原生图像自修正。开启自修正后，同一模型可先生成首稿，再对照原始提示检查画面，根据发现的文字问题生成修正版。模型采用 Apache 2.0 许可证。",
                  "link": "https://www.ithome.com/1/031/465.htm",
                  "tags": [
                    "多模态",
                    "开源"
                  ],
                  "source": "IT之家",
                  "time": "11月24日"
                }
              ]
            },
            {
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "蚂蚁 OceanBase 发布 AI 数据平台 OceanLake",
                  "summary": "11月24日，OceanBase 在北京发布 AI 数据平台 OceanLake，并开源面向智能体场景的 OceanSeek 数据库源代码。OceanLake 整合数据库实时事务处理、数据仓库分析和数据湖开放存储，蚂蚁灵波、灵心巧手等已用于多模态数据处理和模型训练流程。",
                  "link": "http://www.xinhuanet.com/tech/20261124/89e19da6a45d4b44800f320077f806e0/c.html",
                  "tags": [
                    "AI数据库",
                    "开源"
                  ],
                  "source": "新华网",
                  "time": "11月24日"
                },
                {
                  "title": "蚂蚁百灵开源 Ling-3.2-air 多模态模型",
                  "summary": "蚂蚁百灵团队公开 Ling-3.2-air 模型权重，采用 MIT 许可证，延续 Ling-3.0-flash-VL 的原生多模态架构，可一次任务处理文本、图像和视频。新版本针对代码仓库、多步骤任务、图表和专业文档推理进行了改进，模型卡列出 SGLang 和 vLLM 部署方案。",
                  "link": "https://www.ithome.com/1/031/426.htm",
                  "tags": [
                    "多模态",
                    "开源"
                  ],
                  "source": "IT之家",
                  "time": "11月24日"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "古尔曼：苹果 Siri 裁员不影响 AI 项目",
                  "summary": "知名科技记者古尔曼表示，苹果近期针对 Siri 的裁员主要裁撤负责语音助手旧底层架构的员工，新一代 AI 系统研发团队未受波及。他还提到苹果正面临激烈竞争，其他 AI 厂商迭代模型与服务的频率远高于苹果一年一度的操作系统更新周期。",
                  "link": "http://finance.sina.com.cn/stock/usstock/c/2026-11-23/doc-iniztwis5377417.shtml",
                  "tags": [
                    "AI智能体",
                    "苹果"
                  ],
                  "source": "新浪财经",
                  "time": "11月24日消息"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软总裁示警：AI 加速修补漏洞，恐现更多技术故障",
                  "summary": "11月24日，微软总裁布拉德·史密斯表示，未来数月全球技术故障风险将持续高位，AI 在加速漏洞发现的同时，也放大了快速更新带来的不稳定风险。近期微软、苹果、多家银行及航空公司接连报告服务中断，官方已排除这些事件为协同网络攻击的可能性。",
                  "link": "http://finance.sina.com.cn/tech/digi/2026-11-24/doc-inizvkmh0079101.shtml",
                  "tags": [
                    "AI安全",
                    "系统运维"
                  ],
                  "source": "新浪科技",
                  "time": "11月24日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "高德",
              "news": [
                {
                  "title": "高德发布世界模型 ABot-World 0.5",
                  "summary": "阿里巴巴旗下高德正式发布通用交互式世界模型 ABot-World 0.5，支持构建音画同步、可实时重塑的 AI 物理世界。模型提供本地部署版和云端 Halo 版两种模式，用户可在生成式视频开发者平台 Reactor 上通过 API 调用或在线体验。",
                  "link": "https://www.jiemian.com/article/15368613.html",
                  "tags": [
                    "世界模型",
                    "自动驾驶"
                  ],
                  "source": "界面新闻",
                  "time": "11月24日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏发布图灵世界模型 WorldGPT",
                  "summary": "近日，小鹏图灵世界模型家族新增世界动作模型 WorldGPT，作为小鹏物理 AI 体系的云端 teacher model，实现跨本体能力蒸馏和迁移，可完成水、陆、空三栖六类本体的预测与行动规划，降低新本体的研发边际成本。",
                  "link": "https://www.xiaopeng.com/news/company_news/5548.html",
                  "tags": [
                    "世界模型",
                    "自动驾驶"
                  ],
                  "source": "小鹏官网",
                  "time": "11月24日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏 IRON 人形机器人预热，可自主执行任务",
                  "summary": "小鹏放出 IRON 人形机器人预热视频，展示其可自主拿起书本、倒酒、充电等能力。据证券时报报道，小鹏人形机器人已能在大模型驱动下自主理解、判断和执行。",
                  "link": "https://www.stcn.com/article/detail/4350833.html",
                  "tags": [
                    "人形机器人",
                    "具身智能"
                  ],
                  "source": "证券时报",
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
              "title": "章鱼动力",
              "news": [
                {
                  "title": "章鱼动力完成数亿元融资，加码灵巧手",
                  "summary": "11月24日，具身智能公司章鱼动力年内再次完成数亿元融资，新增芯动能投资、美的资本等投资方，线性资本、小米集团等早期股东持续加注。资金将用于灵巧手高端制造产线和具身模型研发，加速「脑-手-数据」软硬件一体化设计。",
                  "link": "https://caifuhao.eastmoney.com/news/20261124121504216573070",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "东方财富",
                  "time": "11月24日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "Tidal",
              "news": [
                {
                  "title": "Tidal 宣布封禁纯 AI 生成音乐",
                  "summary": "音乐流媒体平台 Tidal 宣布将开始禁止并移除完全由 AI 生成的音乐作品，以应对平台上 AI 音乐投稿数量的快速增长。Tidal 披露，过去 90 天上传至平台的歌曲中超 43% 由 AI 生成，成为其调整内容政策的重要原因。",
                  "link": "https://www.ithome.com/1/031/904.htm",
                  "tags": [
                    "AI音乐",
                    "内容政策"
                  ],
                  "source": "IT之家",
                  "time": "11月24日"
                }
              ]
            },
            {
              "title": "生成式AI国际标准",
              "news": [
                {
                  "title": "我国牵头推动生成式 AI 治理国际标准提案",
                  "summary": "11月24日，据央视新闻从市场监管总局发布会获悉，针对生成式 AI 深度伪造、模型「投毒」等全球共性风险，我国已联合多国编制《信息技术 人工智能 生成式人工智能风险应对指南》国际标准，这是全球首个针对生成式 AI 治理的国际标准提案。我国目前已牵头研制 29 项基础共性国际标准。",
                  "link": "https://www.ithome.com/1/031/838.htm",
                  "tags": [
                    "AI治理",
                    "国际标准"
                  ],
                  "source": "IT之家",
                  "time": "11月24日"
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
          "date": "2026-11-24",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "70T tokens",
              "change": "↑13%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "28.8T tokens",
              "change": "↑999%+"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "15T tokens",
              "change": "↓6%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "13.2T tokens",
              "change": "↑14%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.14T tokens",
              "change": "↓3%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.44T tokens",
              "change": "↓14%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.57T tokens",
              "change": "↑36%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.39T tokens",
              "change": "↑29%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.17T tokens",
              "change": "↑34%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.78T tokens",
              "change": "↑4%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3.35T tokens",
              "change": "↑12%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.24T tokens",
              "change": "↑10%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.03T tokens",
              "change": "↑9%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.89T tokens",
              "change": "↓1%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.86T tokens",
              "change": "↓1%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.72T tokens",
              "change": "↓3%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.52T tokens",
              "change": "↓20%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.5T tokens",
              "change": "↑18%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "2.21T tokens",
              "change": "↓38%"
            },
            {
              "model": "DeepSeek V4 Flash 0423 (deepseek)",
              "score": "1.96T tokens",
              "change": "↓4%"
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
