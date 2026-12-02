const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-02",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 年烧钱 450 亿美元，200 亿美元融资遇阻",
              "summary": "12月1日消息，OpenAI 今年现金消耗预计达 450 亿美元，远高于年初预计的 250 亿美元，2027 年还将消耗约 400 亿美元；巨额支出主要来自算力采购与基础设施建设。公司 200 亿美元融资遇阻，投资者担忧其 1.25 万亿美元估值。",
              "link": "https://36kr.com/p/4094468857659912",
              "tags": [
                "现金消耗",
                "融资"
              ],
              "source": "36氪",
              "time": "12月1日消息"
            },
            {
              "title": "OpenAI 奥尔特曼：下一代 AI 模型将是最聪明的事物，推出 GPT-6.2 Cyber",
              "summary": "12月2日消息，OpenAI CEO 奥尔特曼在 AWS re:Invent 2026 大会上表示，下一代 AI 大模型将成为人类史上最聪明的存在；双方宣布拓展合作，推出具备强网络安全能力的 GPT-6.2 Cyber 模型，词元使用效率更高。",
              "link": "https://www.ithome.com/1/035/427.htm",
              "tags": [
                "GPT-6",
                "网络安全"
              ],
              "source": "IT之家",
              "time": "12月2日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic CEO 支持英国首相推动全球 AI 安全协议",
              "summary": "12月1日消息，Anthropic CEO 达里奥·阿莫迪支持英国首相伯纳姆推动建立全球 AI 安全监管机制的倡议，称「没有任何一家公司或国家能够独自完成这项工作」；伯纳姆计划利用英国明年担任 G20 轮值主席国的机会促成 AI 监管协议。",
              "link": "https://36kr.com/newsflashes/4092968688190212",
              "tags": [
                "AI监管",
                "全球协议"
              ],
              "source": "36氪",
              "time": "12月1日消息"
            },
            {
              "title": "Claude 首次登陆 Apple Watch，抬腕可继续语音对话",
              "summary": "12月1日消息，Anthropic 在新版 Claude iPhone App 中加入 Apple Watch 支持，手表端打开后直接进入语音模式，可切换模型、在会话列表里接着聊之前的话题，还能更换语音、调整语速，并可将 Claude 添加为表盘复杂功能。",
              "link": "https://36kr.com/p/4094510422278664",
              "tags": [
                "Apple Watch",
                "语音助手"
              ],
              "source": "36氪",
              "time": "12月1日消息"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌 Antigravity 重置 Gemini 额度，开放第三方框架调用",
              "summary": "12月1日消息，谷歌 Antigravity 负责人宣布为所有用户重置 Gemini 模型使用额度，Gemini 3.8 Flash 和 Argon 等模型将退出、算力集中于 Neon；同时更新服务条款，允许开发者通过受支持接口将 Antigravity 作为工具或子智能体接入其他框架。",
              "link": "https://readhub.cn/topic/8yVMQvYt1rp",
              "tags": [
                "AI编程",
                "额度"
              ],
              "source": "Readhub",
              "time": "12月1日消息"
            },
            {
              "title": "谷歌 DeepMind 开源细胞模型 CellGemma，助力破解 CAR-T 耐药",
              "summary": "12月2日消息，谷歌 DeepMind 发布开放模型 CellGemma，基于 Gemma 4 架构、在超 5.64 亿种细胞状态数据上训练，能预测细胞对药物和基因干预的反应，实验显示可筛选提升 GPNMB 蛋白表达的候选药物、使耐药癌细胞对 CAR-T 疗法敏感，单台工作站 GPU 即可运行。",
              "link": "https://www.pconline.com.cn/ai/2186/21866847.html",
              "tags": [
                "AI医疗",
                "癌症"
              ],
              "source": "太平洋科技",
              "time": "12月2日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": []
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达正考虑撤换现任董事，全面改革董事会",
              "summary": "12月2日消息，英伟达正在考虑全面改组董事会，潜在措施包括扩大董事会规模或撤换现有成员，以回应外界对其监督能力的质疑；此前董事会接受黄仁勋辞职又快速复职的处理方式饱受争议，公司还宣布扩大出口管制合规计划并新设首席合规官。",
              "link": "https://www.ithome.com/1/034/761.htm",
              "tags": [
                "董事会",
                "治理"
              ],
              "source": "IT之家",
              "time": "12月2日消息"
            },
            {
              "title": "NVIDIA GTC 2026：英伟达与 SpaceX 合作开发太空计算平台",
              "summary": "12月1日，英伟达在华盛顿 GTC 公布与 SpaceX 共同设计的轨道算力系统 Kyber Galaxy，把 72 颗 Rubin GPU 和 36 颗 Vera CPU 连成一体，体积仅为地面版 Vera Rubin NVL72 的三分之一，具备抗辐射及单粒子翻转恢复能力，计划 2027 年发射。",
              "link": "https://www.yicai.com/news/103462813.html",
              "tags": [
                "太空计算",
                "GTC"
              ],
              "source": "第一财经",
              "time": "12月1日"
            },
            {
              "title": "特朗普据悉正考虑让美国政府入股英伟达",
              "summary": "12月1日消息，据报道，特朗普正考虑让美国政府入股英伟达，继此前入股英特尔之后再度出手；这一动向引发市场对政府干预科技巨头的关注。",
              "link": "https://c.m.163.com/news/a/LD4SE1FU0550B1DU.html",
              "tags": [
                "政府入股",
                "英伟达"
              ],
              "source": "网易",
              "time": "12月1日消息"
            },
            {
              "title": "NVIDIA GTC 2026：英伟达发布 Nemotron 4 开源模型与物理 AI 进展",
              "summary": "12月1日，英伟达在 GTC 华盛顿发布 Nemotron 4 Super 开源模型，吞吐量最高提升 5 倍、2027 年初上线，主攻编程与 Agent；同场还发布人形机器人开源模型、导航模型 GR00T 2 及通过安全认证的机器人芯片，展示物理 AI 新进展。",
              "link": "https://www.ithome.com/1/035/306.htm",
              "tags": [
                "开源模型",
                "GTC"
              ],
              "source": "IT之家",
              "time": "12月1日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta AI 硬件 Muse Charm 开放订购，售价 299 美元",
              "summary": "12月2日消息，Meta 开放 AI 挂件 Muse Charm 订购，售价 299 美元，大小接近秒表可随身佩戴，用户可在 Muse App 里让语音助手代为发起订单；该产品将于 12 月 3 日开始线下门店销售，配套 Muse AI 应用月活已突破 1000 万。",
              "link": "https://www.ithome.com/1/035/410.htm",
              "tags": [
                "AI硬件",
                "可穿戴"
              ],
              "source": "IT之家",
              "time": "12月2日消息"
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
              "title": "阿里 Qoder 发布 QBot：7×24 小时在线的 AI 团队",
              "summary": "12月2日消息，阿里旗下智能体编程平台 Qoder 发布 QBot，可自主拆解任务、在云端推进多类工作，相当于一支 7×24 小时在线的 AI 团队，订阅用户可享 1000 专属积分福利。",
              "link": "https://k.sina.com.cn/article_5953190046_162d6789e06703ylq0.html",
              "tags": [
                "AI编程",
                "智能体"
              ],
              "source": "新浪新闻",
              "time": "12月2日消息"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": []
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 开源生产级昇腾推理代码，国产算力补上关键一环",
              "summary": "12月1日消息，DeepSeek 正式开源 DeepInfer 在华为昇腾平台上的生产级推理代码，已用于处理 V4.1 Flash 线上请求，对核心算子、芯片间通信、内存管理和任务调度作了优化；在平均输入约 9.8 万 Token 下首字时延中位数 277 毫秒。",
              "link": "https://www.ithome.com/1/035/314.htm",
              "tags": [
                "国产算力",
                "推理"
              ],
              "source": "IT之家",
              "time": "12月1日消息"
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
          "news": [
            {
              "title": "智谱 GLM-5.4 API 上线开放平台，价格与上代一致",
              "summary": "12月2日消息，智谱宣布 GLM-5.4 API 正式上线智谱开放平台，在提供更强性能的同时，价格与上代模型保持一致，主打泛 Coding 与复杂工作流。",
              "link": "https://www.ithome.com/1/035/646.htm",
              "tags": [
                "API",
                "Coding"
              ],
              "source": "IT之家",
              "time": "12月2日消息"
            }
          ]
        },
        {
          "name": "月之暗面",
          "news": []
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "华为 HarmonyOS 7 AI 快捷栏折叠屏、平板适配效果公开",
              "summary": "12月1日消息，华为今年 9 月预告的 AI 快捷栏功能将于本月开启大规模推送，官网公开折叠屏手机和平板设备的适配效果，AI 快捷栏默认位于桌面底部区域右侧，8GB 内存手机、折叠屏、平板均在支持范围内。",
              "link": "https://www.ithome.com/1/035/336.htm",
              "tags": [
                "AI快捷栏",
                "鸿蒙"
              ],
              "source": "IT之家",
              "time": "12月1日消息"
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
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊发布开放权重模型 Ergo 及新一代 AI 芯片",
                  "summary": "12月2日消息，亚马逊在 AWS re:Invent 发布开放权重推理模型 Ergo，总参数 1.1 万亿、支持 100 万 Token 上下文，登陆 Amazon Bedrock，每百万输入和输出 Token 分别收费 1 美元和 3 美元；同场发布 Trainium3SR 系统，双芯片协同下每秒最多输出 2200 Token。",
                  "link": "https://m.jrj.com.cn/madapter/finance/2026/12/02081959350773.shtml",
                  "tags": [
                    "开放权重",
                    "AI芯片"
                  ],
                  "source": "金融界",
                  "time": "12月2日消息"
                },
                {
                  "title": "亚马逊打击 AI 生成书籍，波及使用 Stripe 支付的初创企业",
                  "summary": "12月1日消息，亚马逊正加大力度打击平台上日益泛滥的低质量 AI 生成书籍，限制了多家支付处理商通过 Kindle Direct Publishing 平台向出版者支付版税，波及数家使用 Stripe 旗下稳定币公司 Bridge 服务、面向非洲客户的初创企业。",
                  "link": "https://36kr.com/newsflashes/4093835745329921",
                  "tags": [
                    "AI内容",
                    "平台治理"
                  ],
                  "source": "36氪",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软宣布 Copilot AI 可单独购买，不再必须订阅 Microsoft 365",
                  "summary": "12月1日消息，微软宣布自 12 月 1 日起，企业用户可单独订阅购买 Copilot，无需再同时购买 Microsoft 365 许可证，以降低企业使用 AI 办公助手的门槛、按实际需求选择产品。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d0280200202ue",
                  "tags": [
                    "AI办公",
                    "订阅"
                  ],
                  "source": "新浪财经",
                  "time": "12月1日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "Waymo",
              "news": [
                {
                  "title": "Waymo 与 AMD 签多年合作，AMD 芯片参与自动驾驶车载计算",
                  "summary": "12月1日消息，Waymo 和 AMD 宣布达成多年合作，Waymo 将采用包括 x86 嵌入式处理器在内的 AMD 技术，为自动驾驶平台的感知、路径规划和实时车辆控制提供算力，以在扩大车队、进入更多城市时维持车载处理效率。",
                  "link": "https://www.ithome.com/1/035/462.htm",
                  "tags": [
                    "自动驾驶",
                    "芯片"
                  ],
                  "source": "IT之家",
                  "time": "12月1日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "宇树科技",
              "news": [
                {
                  "title": "中国石油、宇树科技等在雄安成立具身智能科技公司",
                  "summary": "12月1日消息，中石油（雄安）具身智能科技有限公司成立，注册资本 4800 万元，经营范围含智能机器人研发、人工智能基础/应用软件开发，由中国石油集团昆仑制造、昆仑资本、北京泛界智能、宇树科技共同持股，持股比例分别为 40%、20%、20%、20%。",
                  "link": "https://cj.sina.com.cn/articles/view/5597884738/14da8f14202002bizu",
                  "tags": [
                    "具身智能",
                    "合资"
                  ],
                  "source": "新浪财经",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏回应机器人出口管制：IRON 全球交付计划不变",
                  "summary": "12月1日消息，针对商务部、海关总署自 12 月 29 日起对部分腿式机器人相关物项实施出口管制，小鹏汽车动力总成高级总监表示，经专项比对，IRON 人形机器人现有产品及关键监管指标均符合新规要求，不影响整机出口，2027 年下半年开启全球交付的计划不变。",
                  "link": "https://36kr.com/newsflashes/4094441978299141",
                  "tags": [
                    "出口管制",
                    "人形机器人"
                  ],
                  "source": "36氪",
                  "time": "12月1日消息"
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
              "title": "智元机器人 新一轮融资",
              "news": [
                {
                  "title": "智元机器人完成数十亿元融资，估值超 600 亿元",
                  "summary": "12月1日消息，智元机器人近期完成新一轮融资，规模约数十亿元，最新估值已超过 600 亿元，股东阵容进一步多元化，投资方包括国家人工智能大基金、国泰海通、正大集团等；智元此前已宣布筹备港股上市。",
                  "link": "https://m.thepaper.cn/newsDetail_forward_34601011",
                  "tags": [
                    "融资",
                    "人形机器人"
                  ],
                  "source": "澎湃新闻",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "优艾智合 港股IPO",
              "news": [
                {
                  "title": "优艾智合机器人据悉寻求通过香港 IPO 筹集至多 1 亿美元",
                  "summary": "12月1日消息，优艾智合机器人据悉寻求通过香港 IPO 筹集至多 1 亿美元，冲刺「移动操作机器人第一股」。",
                  "link": "https://www.stcn.com/article/detail/3361005.html",
                  "tags": [
                    "IPO",
                    "机器人"
                  ],
                  "source": "证券时报",
                  "time": "12月1日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "2026 十大流行语",
              "news": [
                {
                  "title": "「词元」「手搓」领衔《咬文嚼字》2026 十大流行语",
                  "summary": "12月1日，《咬文嚼字》编辑部发布 2026 年十大流行语，「词元」和「手搓」分列前两位，「一人公司」等也入选；「词元」译自 Token，是大语言模型处理信息的基本单位，也用于衡量 AI 服务的用量和定价，反映 AI 时代的工作生活变化。",
                  "link": "https://cj.sina.com.cn/articles/view/1496814565/593793e5020029e7y",
                  "tags": [
                    "AI词汇",
                    "文化"
                  ],
                  "source": "新浪财经",
                  "time": "12月1日"
                }
              ]
            },
            {
              "title": "英国智能眼镜监管",
              "news": [
                {
                  "title": "英国拟禁售带摄像头智能眼镜，苹果眼镜或成例外",
                  "summary": "12月1日消息，随着智能眼镜逐渐普及、偷拍风险引发关注，英国政府正研究限制智能眼镜使用及销售的方案，包括限制在医疗、教育场所使用，以及对特定群体限制销售；自由民主党建议仅允许盲人及视力障碍人士购买带摄像头的智能眼镜。",
                  "link": "https://m.163.com/dy/article/LD0UHQPQ055680UT.html",
                  "tags": [
                    "智能眼镜",
                    "隐私"
                  ],
                  "source": "网易",
                  "time": "12月1日消息"
                }
              ]
            },
            {
              "title": "我国 AI 产业规模",
              "news": [
                {
                  "title": "我国 AI 核心产业规模超 1.2 万亿元，企业数量超 6600 家",
                  "summary": "12月2日消息，「人工智能 + 制造」专项行动实施以来，我国人工智能产业规模迈上新台阶，目前核心产业规模超过 1.2 万亿元，企业数量超过 6600 家，智能产品形成新增量。",
                  "link": "https://news.cctv.cn/2026/12/02/ARTInxQpnsW3i68DFsTDeq3x261202.shtml",
                  "tags": [
                    "AI产业",
                    "规模"
                  ],
                  "source": "央视网",
                  "time": "12月2日消息"
                }
              ]
            },
            {
              "title": "马克龙谈欧洲 AI",
              "news": [
                {
                  "title": "马克龙：欧洲 AI 发展落后中美，但仍具备追赶条件",
                  "summary": "12月2日消息，法国总统马克龙在美国《政治报》访谈中表示，欧洲 AI 发展相对落后，资金投入规模不及美国和中国，但在电力、人才等方面仍具备追赶的有利条件，呼吁欧洲在 AI 方面实现战略自主。",
                  "link": "https://news.fx678.com/202612021313242468.shtml",
                  "tags": [
                    "AI观点",
                    "欧洲"
                  ],
                  "source": "汇通财经",
                  "time": "12月2日消息"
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
          "date": "2026-12-02",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "111T tokens",
              "change": "↑59%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "20.7T tokens",
              "change": "↓28%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.2T tokens",
              "change": "↓11%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "11.1T tokens",
              "change": "↓16%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.19T tokens",
              "change": "↓12%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "7.1T tokens",
              "change": "↑10%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.95T tokens",
              "change": "↑8%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.48T tokens",
              "change": "↑19%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.37T tokens",
              "change": "—"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.33T tokens",
              "change": "↑4%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.74T tokens",
              "change": "↑302%"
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
