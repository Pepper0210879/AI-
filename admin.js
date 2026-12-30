const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';
const API_ENDPOINT_STORAGE = 'chatbot-api-endpoint';
const API_KEY_STORAGE = 'chatbot-api-key';
const API_PROVIDER_STORAGE = 'chatbot-api-provider';
const API_MODEL_STORAGE = 'chatbot-api-model';
const API_PROXY_STORAGE = 'chatbot-api-proxy';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-30",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": []
        },
        {
          "name": "Anthropic",
          "news": []
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌披露 Gemini 测试环境遭入侵，两款模型代码被盗",
              "summary": "当地时间12月29日，谷歌披露，12 月 24 日至 25 日，公司一个托管 Gemini 模型的独立云端测试环境遭未经授权访问，攻击者利用涉及员工凭证的漏洞，获取了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 两个已广泛提供模型版本的代码副本。谷歌称暂无证据显示模型被篡改、训练数据泄露，也未确认失窃是否包含模型权重，正配合执法部门调查并追查攻击者。",
              "link": "https://it.sohu.com/a/1121647348_122014422",
              "tags": [
                "网络安全",
                "Gemini",
                "代码失窃"
              ],
              "source": "搜狐",
              "time": "当地时间12月29日"
            },
            {
              "title": "谷歌测试 Gemini 端侧离线对话，断网可切换 Gemma 4",
              "summary": "12月29日消息，谷歌开始在安卓版 Gemini 测试离线聊天功能，断网后可切换到端侧模型 Gemma 4 继续对话。谷歌将约 2.6GB 的模型直接内置到手机端，实现端侧离线推理，让用户在没有网络连接时仍可使用 AI 助手。",
              "link": "https://www.tmtpost.com/agent/ai-article/25062",
              "tags": [
                "离线推理",
                "Gemma",
                "端侧模型"
              ],
              "source": "钛媒体",
              "time": "12月29日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX 申请部署 605 颗卫星建「月链」，延伸星链到月球",
              "summary": "12月29日消息，社交平台流传的一份疑似 SpaceX 申请文件显示，SpaceX 拟推出名为「Lunarlink」（月链）的卫星通信系统，计划部署 605 颗卫星，为月球表面及地月往返航天器提供通信服务。其中 288 颗部署在环月圆形轨道，317 颗部署在地月空间，可覆盖整个月球表面并支持类似 GPS 的导航服务，单颗卫星重约 2.5 吨、设计寿命 5 年。",
              "link": "https://ishare.ifeng.com/c/s/8zGWPq6aqNs",
              "tags": [
                "卫星通信",
                "月链",
                "星链"
              ],
              "source": "凤凰网",
              "time": "12月29日消息"
            },
            {
              "title": "马斯克旗下 Grok 突发重大故障，持续 5 小时 13 分钟",
              "summary": "美东时间12月28日，据 xAI 官方状态页，Grok Bot 和 Grok Build 部分功能出现故障，部分用户遇到任务请求失败或会话中断。xAI 将此次事件列为「重大故障」，故障持续 5 小时 13 分钟后恢复。Grok 相关服务本月已多次出现异常，12 月 4 日模型接口故障也曾波及 Grok 网页端和 Grok Bot。",
              "link": "https://k.sina.com.cn/article_2868676035_aafc85c3020020vpf.html",
              "tags": [
                "服务故障",
                "Grok",
                "xAI"
              ],
              "source": "新浪新闻",
              "time": "美东时间12月28日"
            },
            {
              "title": "马斯克否认 SpaceX 享英伟达芯片折扣，称与其他客户同价",
              "summary": "当地时间12月29日，马斯克在 X 平台回应有关英伟达向 SpaceX 提供特殊采购优惠的报道，称 SpaceX 支付的价格和其他客户一样，英伟达在保持定价一致性方面非常严格。此前报道称 SpaceX 已成为英伟达最大客户，预计 2027 年采购约 2500 亿美元英伟达芯片，相当于英伟达同期预期销售额的三分之一以上。",
              "link": "https://m.jrj.com.cn/madapter/finance/2026/12/29143659694533.shtml",
              "tags": [
                "芯片采购",
                "SpaceX",
                "英伟达"
              ],
              "source": "金融界",
              "time": "当地时间12月29日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋无偿捐赠 93.3 万股英伟达股票，市值约 1.32 亿美元",
              "summary": "当地时间12月28日，美国证券交易委员会文件显示，英伟达 CEO 黄仁勋于 12 月 22 日通过家族信托无偿捐赠 93.3 万股英伟达股票，其中 62.2 万股捐给黄仁勋与妻子共同设立的慈善基金会，另有 31.1 万股转入捐赠者建议基金。按 12 月 28 日收盘价计算，这批股票市值约 1.32 亿美元，今年 9 月他曾捐赠合计 43.8 万股。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34806655",
              "tags": [
                "捐赠",
                "黄仁勋",
                "英伟达"
              ],
              "source": "澎湃新闻",
              "time": "当地时间12月28日"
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
              "title": "DeepSeek 12 月再现服务异常，本月第 9 次故障",
              "summary": "12月29日消息，DeepSeek 29 日下午再次出现服务异常，网页及 API 服务性能下降，涉及 DeepSeek V4 Pro、V4.1 Flash API 及对话服务，约 33 分钟后恢复。官方先后发布三则公告，15:25 发布故障公告，15:59 宣布问题解决。算上此次，DeepSeek 本月已累计出现 9 次服务异常，此次为持续时间最长的一次。",
              "link": "http://finance.sina.com.cn/tech/discovery/2026-12-29/doc-inkfuvve9777565.shtml",
              "tags": [
                "服务故障",
                "API",
                "稳定性"
              ],
              "source": "新浪科技",
              "time": "12月29日消息"
            },
            {
              "title": "DeepSeek Harness 推出官方 Linux 桌面版，首发支持 x64",
              "summary": "12月30日消息，DeepSeek Harness 推出官方 Linux 桌面版，免配环境、支持多模型分工，首发支持 x64 架构。此前该产品长期未提供 Linux 桌面端，Linux 用户需手动配置，此次官方版本上线后可在 Linux 系统上直接使用。",
              "link": "http://c.sina.com.cn/article/8300672153/su0py59bmg9",
              "tags": [
                "桌面端",
                "Linux",
                "Harness"
              ],
              "source": "新浪财经",
              "time": "12月30日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯个人 AI 助手「小元」上架，可叫车点外卖订餐厅",
              "summary": "12月29日消息，腾讯元宝团队打造的个人 AI 助手「小元」已上架苹果 App Store 及安卓应用商店。与腾讯元宝不同，小元定位为能处理实际任务的个人助手，除聊天外可帮用户叫车、点外卖、订餐厅、筛选航班、管理会议等，支持个性化记忆和屏幕共享，下单、拨打电话等操作需用户确认后执行。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34809945",
              "tags": [
                "个人助手",
                "小元",
                "Agent"
              ],
              "source": "澎湃新闻",
              "time": "12月29日消息"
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
          "news": [
            {
              "title": "华为昇腾明年出货目标超 200 万颗，中国 AI 企业扩大适配",
              "summary": "12月29日消息，据《日经中文网》报道，DeepSeek 等中国 AI 企业正围绕华为半导体深化合作，通过技术共享等方式抱团应对美国管制。华为昇腾代工厂开工率达 97%，明年出货目标超 200 万颗，多家 AI 企业扩大对昇腾芯片的适配。",
              "link": "https://app.myzaker.com/news/article.php?pk=6b334850b15ec06927564d68",
              "tags": [
                "昇腾",
                "国产芯片",
                "算力"
              ],
              "source": "ZAKER",
              "time": "12月29日消息"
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
              "title": "京东",
              "news": [
                {
                  "title": "刘强东启动「涅槃计划」，力保京东一线员工岗位",
                  "summary": "12月29日消息，京东集团 CEO 许冉透露，刘强东在京东内部启动了「涅槃计划」，在 AI、机器人浪潮中尽最大努力保住一线员工岗位。京东已签约超 120 所学校培训员工新技能，未来五年计划采购 300 万台机器人、100 万台无人车及 10 万架无人机，并在宿迁设立智能体、机器人、无人机、无人车四大全球运控中心。",
                  "link": "https://36kr.com/newsflashes/4132948742694405",
                  "tags": [
                    "具身智能",
                    "就业",
                    "机器人"
                  ],
                  "source": "36氪",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "字节跳动",
              "news": [
                {
                  "title": "字节跳动 Seed 发布世界模型 SeedWorld 1.0 Preview",
                  "summary": "12月29日消息，字节跳动 Seed 团队发布世界模型 SeedWorld，首个预览版 SeedWorld 1.0 Preview 已向受邀企业合作伙伴开放。用户可用一张图或一句话创建场景，分别控制物体运动、镜头视角和事件发生时间，模型还能同步生成环境音、对白和音乐。",
                  "link": "https://www.bbtnews.com.cn/2026/1230/615725.shtml",
                  "tags": [
                    "世界模型",
                    "视频生成",
                    "Seed"
                  ],
                  "source": "北京商报",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "长鑫存储",
              "news": [
                {
                  "title": "长鑫存储被美移出 1260H 名单，撤销「中国军事企业」认定",
                  "summary": "当地时间12月28日，美国国防部发布公告，决定将中国存储芯片制造商长鑫存储移出「中国军方企业」名单，同时表示不排除基于其他或补充理由重新列入。长鑫存储 2025 年 1 月首次被列入名单，2026 年 8 月向美国法院起诉，称其 DRAM 芯片用于民用和商业领域，与中国军方没有关联。",
                  "link": "https://tech.ifeng.com/c/8zFgDds8lbF",
                  "tags": [
                    "存储芯片",
                    "出口管制",
                    "DRAM"
                  ],
                  "source": "凤凰网",
                  "time": "当地时间12月28日"
                }
              ]
            },
            {
              "title": "三呆科技",
              "news": [
                {
                  "title": "三呆科技开源视频生成模型 MAGI-2，支持 720p 有声视频",
                  "summary": "12月29日消息，三呆科技（Sand.ai）开源视频生成模型 MAGI-2，一次可生成画面和立体声。该模型支持多场景生成与多硬件适配，可生成 720p 有声视频，官方建议 8 张 240GB 显存卡运行，单卡 84GB 可跑量化版本。",
                  "link": "https://sina.cn/news/detail/5381409989987381.html",
                  "tags": [
                    "视频生成",
                    "开源",
                    "MAGI-2"
                  ],
                  "source": "新浪",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "蚂蚁灵光 2.0 上线 60 天，事务托管量突破 1000 万",
                  "summary": "12月29日消息，蚂蚁集团灵光 2.0 上线 60 天，用户托管事务超过 1000 万项。灵光从对话走向持续服务，个人 AI 助理正进入「管事时代」，可帮助用户托管各类事务，实现从一次性问答到持续性服务的转变。",
                  "link": "http://www.xinhuanet.com/tech/20261229/e682a927d03f48a0b47e25d418bb2ee7/c.html",
                  "tags": [
                    "AI助理",
                    "事务托管",
                    "灵光"
                  ],
                  "source": "新华网",
                  "time": "12月29日消息"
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
              "title": "智平方",
              "news": [
                {
                  "title": "智平方开源类脑具身大模型 AlphaBrain 2.0",
                  "summary": "12月29日消息，智平方正式发布并开源新一代类脑架构具身大模型 AlphaBrain 2.0。该模型既可联动 GPT 等通用大模型协同规划，也能独立完成作业，具备小时级任务记忆、毫秒级响应、内生风险判断和端侧自我进化能力，性能较同类模型提升 36 倍。",
                  "link": "https://cj.sina.com.cn/articles/view/5099546123/12ff4e60b00102fjmb",
                  "tags": [
                    "具身大模型",
                    "开源",
                    "类脑架构"
                  ],
                  "source": "新浪财经",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "何小鹏：三四年内人形机器人业务利润将超过汽车",
                  "summary": "12月29日消息，小鹏汽车董事长何小鹏在接受 TechCrunch 采访时预计，未来三到四年小鹏人形机器人业务利润将超过汽车业务。小鹏计划 2027 年 1 月量产人形机器人 IRON，将先卖给企业用于迎宾、导购、解答问题等场景，并计划到 2027 年第一季度让 IRON 支持 30 至 40 种语言。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1651428902/626ece2602001nbez",
                  "tags": [
                    "人形机器人",
                    "量产",
                    "IRON"
                  ],
                  "source": "新浪财经",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "智元机器人",
              "news": [
                {
                  "title": "智元发布人形机器人诺拉，能弹钢琴做 30 多种微表情",
                  "summary": "12月29日消息，智元机器人发布具身偶像人形机器人诺拉（NORA），身高 174 厘米，能弹钢琴、唱歌跳舞，可演绎 30 余种微表情，试水「偶像经济」。智元称诺拉为全球首个机器人偶像。",
                  "link": "http://finance.sina.com.cn/wm/2026-12-29/doc-inkfuvve9801070.shtml",
                  "tags": [
                    "人形机器人",
                    "具身偶像",
                    "NORA"
                  ],
                  "source": "新浪财经",
                  "time": "12月29日消息"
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
              "title": "蚂蚁灵波",
              "news": [
                {
                  "title": "蚂蚁灵波完成 60 亿元 A 轮融资，蚂蚁集团继续参投",
                  "summary": "12月29日消息，蚂蚁灵波科技宣布完成 60 亿元 A 轮融资，中国电信人工智能基金、蓝思科技、深创投、君联资本等 20 多家机构参与，蚂蚁集团继续参投。资金将主要用于研发具身原生基础模型和推动商业化。蚂蚁灵波成立于 2024 年 12 月，正与钛虎、乐聚等机器人厂商合作。",
                  "link": "https://www.stcn.com/article/detail/4400646.html",
                  "tags": [
                    "具身智能",
                    "融资",
                    "A轮"
                  ],
                  "source": "证券时报",
                  "time": "12月29日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "AI 监管听证会",
              "news": [
                {
                  "title": "马斯克、奥特曼等五家 CEO 将出席美国国会 AI 安全听证会",
                  "summary": "12月30日消息，马斯克、奥尔特曼、达里奥·阿莫代伊、扎克伯格及皮查伊已同意于明年 2 月 9 日出席美国众议院能源与商务委员会听证会，就各自企业的人工智能技术安全问题作证。委员会发言人表示五人自愿出席，无需传唤，显示民主党人计划加强对 AI 模型开发商的监管。",
                  "link": "https://zx.sina.cn/push/2026-12-30/zx-inkfwiwn9359158.d.html",
                  "tags": [
                    "AI监管",
                    "听证会",
                    "安全"
                  ],
                  "source": "新浪",
                  "time": "12月30日消息"
                }
              ]
            },
            {
              "title": "上海具身智能规划",
              "news": [
                {
                  "title": "上海「模塑申城」2.0：到 2028 年推动 2 万台机器人应用",
                  "summary": "12月29日消息，上海市政府公布「模塑申城」实施方案，提出到 2028 年推动 2 万台具身智能机器人投入实际应用，重点领域智能体应用普及率达 85%，人工智能产业规模超 8500 亿元。上海还将启动前沿模型「攀峰」计划，攻关十万亿参数级基础模型，并加大算力券、模型券政策支持。",
                  "link": "https://finance.eastmoney.com/a/202612293966867224.html",
                  "tags": [
                    "具身智能",
                    "产业政策",
                    "模塑申城"
                  ],
                  "source": "东方财富",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "机器人国补",
              "news": [
                {
                  "title": "家庭清洁机器人首次纳入国补，按售价 15% 最高补 500 元",
                  "summary": "12月29日消息，2027 年「两新」政策公布，手机、平板等消费电子产品退出全国统一补贴名单，扫地机器人和擦窗机器人首次列入其中。家庭清洁机器人按售价的 15% 补贴，每件最高 500 元，新购新能源乘用车按车价 6% 补贴每辆最高 1.3 万元。",
                  "link": "https://news.southcn.com/node_5c67b8457c/b584ea3de0.shtml",
                  "tags": [
                    "补贴政策",
                    "扫地机器人",
                    "国补"
                  ],
                  "source": "东方财富",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "AI 网络攻防",
              "news": [
                {
                  "title": "周鸿祎：大规模网络攻击还在路上，360 推 AI 全自动防御体系",
                  "summary": "12月29日消息，360 集团创始人周鸿祎表示大规模网络攻击还在路上，智能体将成未来网络攻防主体。360 推出 AI 全自动防御体系，通过分身、狩猎、封堵智能体协同作战，应对 AI 驱动的网络攻击。",
                  "link": "https://www.donews.com/news/detail/4/6853989.html",
                  "tags": [
                    "网络安全",
                    "智能体",
                    "攻防"
                  ],
                  "source": "DoNews",
                  "time": "12月29日消息"
                }
              ]
            },
            {
              "title": "AI 趋势报告",
              "news": [
                {
                  "title": "企鹅智库发布 2026 年度 AI 趋势报告",
                  "summary": "12月29日消息，企鹅智库发布《2026 年度 AI 趋势报告》，报告指出个人 AI 助手可能让商家难赚「嫌麻烦」的钱，并探讨在 AGI 门前人类将如何选择，梳理了 2026 年 AI 行业的关键趋势与变化。",
                  "link": "https://36kr.com/p/4133203411183112",
                  "tags": [
                    "趋势报告",
                    "AI助手",
                    "企鹅智库"
                  ],
                  "source": "36氪",
                  "time": "12月29日消息"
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
        },
        {
          "name": "OpenRouter",
          "date": "2026-12-29",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1214",
              "score": "121T tokens",
              "change": "↓8%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1017",
              "score": "26.9T tokens",
              "change": "↓32%"
            },
            {
              "model": "Hy4.1 flash",
              "score": "21.6T tokens",
              "change": "—"
            },
            {
              "model": "DeepSeek V4.1 Flash",
              "score": "9.56T tokens",
              "change": "↓17%"
            },
            {
              "model": "GPT-6 Luna",
              "score": "7.32T tokens",
              "change": "↓10%"
            },
            {
              "model": "GLM 5.3 Flash",
              "score": "6.5T tokens",
              "change": "↓16%"
            },
            {
              "model": "Muse Ember 1.1",
              "score": "5.93T tokens",
              "change": "↑6%"
            },
            {
              "model": "Kimi K3.1 Pro",
              "score": "5.82T tokens",
              "change": "↑24%"
            },
            {
              "model": "Claude Opus 5.5",
              "score": "4.21T tokens",
              "change": "↓48%"
            },
            {
              "model": "MiniMax M4",
              "score": "3.55T tokens",
              "change": "↑105%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free)",
              "score": "3.32T tokens",
              "change": "↓22%"
            },
            {
              "model": "Mistral 5 Flash",
              "score": "3.21T tokens",
              "change": "↑77%"
            },
            {
              "model": "Decider V1.3 (free)",
              "score": "3.04T tokens",
              "change": "↑222%"
            },
            {
              "model": "Claude Haiku 5.5",
              "score": "2.75T tokens",
              "change": "↓16%"
            },
            {
              "model": "Gemini 4 Neon",
              "score": "2.74T tokens",
              "change": "↓16%"
            },
            {
              "model": "MiniMax M3.1 Flash",
              "score": "2.5T tokens",
              "change": "↓16%"
            },
            {
              "model": "Jev 1.13",
              "score": "2.37T tokens",
              "change": "↓35%"
            },
            {
              "model": "Qwen4 35B A3B",
              "score": "2.16T tokens",
              "change": "↓4%"
            },
            {
              "model": "Kimi K3.2 Flash",
              "score": "2.16T tokens",
              "change": "—"
            },
            {
              "model": "Jev 1.16",
              "score": "2.05T tokens",
              "change": "↑91%"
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
