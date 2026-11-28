const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-27",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 修复 GPT-6.2 计费错误，额度消耗加快",
              "summary": "11月26日，OpenAI 确认 GPT-6.2 Astra 和 Sol 上线初期存在计费错误，多数用户用量被按较低标准计入额度。修复后相同任务将消耗更多额度，Astra 触及用量上限的速度加快 40%、Sol 加快 25%，但相较上一代模型额度使用效率仍更高，OpenAI 不会追溯补收差额。",
              "link": "https://www.ithome.com/1/033/138.htm",
              "tags": [
                "计费调整",
                "大模型"
              ],
              "source": "IT之家",
              "time": "11月26日"
            },
            {
              "title": "OpenAI 宣称证明矩阵乘法指数为 9/4",
              "summary": "11月26日，OpenAI 再度抛出重要数学成果，宣称证明矩阵乘法指数为 9/4。矩阵乘法指数不仅指明矩阵乘法理论算法优化的极限，也与多项重要复杂度问题相关，这一成果有望为算法优化与复杂度理论带来新思路。",
              "link": "https://www.ithome.com/1/033/050.htm",
              "tags": [
                "数学证明",
                "算法"
              ],
              "source": "IT之家",
              "time": "11月26日消息"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 与 OpenAI 同日宣称证明 VP≠VNP",
              "summary": "11月24日，Anthropic 与 OpenAI 先后在 GitHub 发布论文，给出被称为「代数版 P≠NP」的「VP≠VNP」问题证明，两者发布仅相差约 4 小时。相关成果有望为破解七大千禧年数学难题之一的 P 与 NP 问题提供新思路。",
              "link": "https://www.ithome.com/1/032/122.htm",
              "tags": [
                "数学证明",
                "复杂度理论"
              ],
              "source": "IT之家",
              "time": "11月24日"
            }
          ]
        },
        {
          "name": "Google",
          "news": []
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX Starmind 太空数据中心获 FCC 批准",
              "summary": "当地时间11月25日，美国 FCC 批准 SpaceX 部署 Starmind 太空数据中心星座，系美国历史上首次批准该类项目，授权部署 100 万个轨道计算模块，承接 AI 算力需求、处理海量数据。许可要求 2033 年首发、2040 年完成部署，SpaceX 计划 2027 年发射首批模块入轨。",
              "link": "https://news.qq.com/rain/a/20261126A03JJZ00",
              "tags": [
                "太空算力",
                "数据中心"
              ],
              "source": "腾讯新闻",
              "time": "当地时间11月25日"
            },
            {
              "title": "马斯克推动特斯拉与 SpaceX 年底合并",
              "summary": "11月26日消息，据《金融时报》报道，马斯克正积极推动特斯拉与 SpaceX 合并，争取在 2026 年 12 月 31 日前达成全股票合并协议，合并后公司市值将达约 3.5 万亿美元，可能成为人类有史以来最大并购交易。协议需特斯拉特别股东大会超 50% 流通股赞成方可通过。",
              "link": "https://www.ithome.com/1/032/747.htm",
              "tags": [
                "并购",
                "算力"
              ],
              "source": "IT之家",
              "time": "11月26日消息"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "铠侠联手英伟达，探索将 GPU 显存扩展至 PB 级",
              "summary": "11月26日，铠侠宣布与英伟达开展概念验证，通过英伟达 SCADA 软件将 NVMe 固态硬盘纳入 GPU 可访问数据空间，以解决 HBM 容量有限的问题。双方用 GB200 NVL72 机架测试，配置约 1.1PB 铠侠 XD8 固态硬盘，可容纳约 2 万亿个向量。",
              "link": "https://www.ithome.com/1/032/722.htm",
              "tags": [
                "AI存储",
                "显存扩展"
              ],
              "source": "IT之家",
              "time": "11月26日"
            },
            {
              "title": "英伟达暂停向东南亚四国交付 AI 服务器",
              "summary": "11月26日消息，据英国《金融时报》报道，英伟达已告知合作伙伴停止向新加坡、马来西亚、泰国、印度尼西亚及巴西交付 AI 服务器，戴尔、超微电脑等已通知买家订单无法发货。此举与美国加强先进 AI 芯片出口管制有关，东南亚等地数据中心多将算力转租给受限实体。",
              "link": "https://news.qq.com/rain/a/20261126A0CW9Q00",
              "tags": [
                "出口管制",
                "AI芯片"
              ],
              "source": "腾讯新闻",
              "time": "11月26日消息"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "荷兰多组织诉请法院叫停 Meta 智能眼镜销售",
              "summary": "11月27日消息，荷兰消费者联盟与 Offlimits 等组织向阿姆斯特丹法院申请禁售 Meta 雷朋智能眼镜，指控其助长偷拍、违反隐私法规。Meta 否认用影像训练 AI，称管控等同召回。全球多地已出台限制，荷兰裁决预计 12 月中旬公布。",
              "link": "https://www.ithome.com/1/033/126.htm",
              "tags": [
                "智能眼镜",
                "隐私保护"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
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
              "title": "马云现身平头哥，真武 V900 芯片明年量产",
              "summary": "11月26日，阿里巴巴创始人马云现身平头哥办公区，与一线工程师交流合影。当前平头哥正处于港股 IPO 关键阶段，新一代真武 V900 芯片预计 2027 年一季度量产，千问已基于平头哥芯片训练下一代模型，并支撑数百家企业大模型推理。",
              "link": "https://www.ithome.com/1/032/924.htm",
              "tags": [
                "AI芯片",
                "IPO"
              ],
              "source": "IT之家",
              "time": "11月26日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "豆包工作独家接入剪映官方插件",
              "summary": "11月27日消息，豆包工作独家接入剪映官方插件，支持一句话剪辑与多轨编辑。用户可将视频素材交给豆包工作，用一句话描述需求并调用剪映完成剪辑，还可通过对话继续修改，或打开多轨草稿进行细调。",
              "link": "https://www.ithome.com/1/033/208.htm",
              "tags": [
                "视频剪辑",
                "AI应用"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 灰度测试消耗额度，直观展示成本",
              "summary": "11月27日消息，DeepSeek 灰度测试「消耗额度」功能，直观展示对话成本。此前 DeepSeek 已对 App/网页版长对话实施限额，此次更新让用户能更清晰了解每次对话的额度消耗，引发用户对 C 端收费模式的关注。",
              "link": "https://www.ithome.com/1/033/157.htm",
              "tags": [
                "额度调整",
                "收费"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
            },
            {
              "title": "知乎间接投资 DeepSeek 后官宣内容合作",
              "summary": "11月23日，知乎发布自愿公告，宣布其参投的基金已通过中间主体间接投资 DeepSeek，取得低个位数百分比股权，随后官宣与 DeepSeek 展开内容合作。此举被视为知乎加码 AI 内容生态布局的重要信号。",
              "link": "https://www.ithome.com/1/033/522.htm",
              "tags": [
                "投资",
                "内容生态"
              ],
              "source": "IT之家",
              "time": "11月27日消息"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯被曝全公司推广混元 HY4 模型",
              "summary": "11月26日消息，腾讯将在全公司范围内大面积推广混元 HY4 模型。自 12 月 1 日起，非技术岗员工外部模型额度降至 10%；2027 年 1 月 1 日起所有员工默认使用 HY4，使用外部模型需申请。据称调整因 HY4 能力跻身最强开源模型梯队。",
              "link": "https://www.ithome.com/1/032/781.htm",
              "tags": [
                "混元",
                "开源模型"
              ],
              "source": "IT之家",
              "time": "11月26日消息"
            },
            {
              "title": "腾讯 AI 药物研发成果登 Nature 主刊",
              "summary": "11月25日，腾讯生命科学实验室的一项 AI for Science 研究成果，正式以第一单位登上《Nature》主刊，在减重降糖、肿瘤免疫方向完成验证。该成果展示了 AI 在药物研发前沿难题上的突破，为 AI 驱动的新药研发提供新路径。",
              "link": "https://www.ithome.com/1/033/125.htm",
              "tags": [
                "AI for Science",
                "药物研发"
              ],
              "source": "IT之家",
              "time": "11月25日"
            },
            {
              "title": "腾讯混元发布 Hy3D 3.6 并开源草稿模型 DFly2",
              "summary": "11月26日，腾讯混元发布 3D 生成大模型 Hy3D 3.6，几何表面更整洁、结构更清晰，面向专业 3D 创作；同时开源草稿模型 DFly2，可在保持模型权重与输出不变的前提下，让 Hy4 Flash 吐字速度提升 4.2 倍。",
              "link": "https://www.ithome.com/1/033/282.htm",
              "tags": [
                "3D生成",
                "开源"
              ],
              "source": "IT之家",
              "time": "11月26日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米汽车世界模型 2.0 发布并落地",
              "summary": "11月27日，小米汽车正式发布 Xiaomi Auto World Model 2.0（小米汽车世界模型 2.0），已在实际业务场景中落地。该世界模型用于自动驾驶仿真与训练，进一步提升智驾系统的场景理解与决策能力。",
              "link": "https://www.ithome.com/1/033/614.htm",
              "tags": [
                "世界模型",
                "自动驾驶"
              ],
              "source": "IT之家",
              "time": "11月27日"
            }
          ]
        },
        {
          "name": "智谱AI",
          "news": [
            {
              "title": "智谱辟谣 GLM-5.5 延期：性能达 Fable 级",
              "summary": "11月26日，智谱高管杨昊翊公开辟谣，称 GLM-5.5 跳票相关爆料均为假消息。此前有外媒称 GLM-5.5 将延期至 2027 年一季度，并指海外头部厂商对蒸馏技术设限。研究报告称 GLM-5.5 参数量在 2-3 万亿之间、性能达 Fable 级，万卡昇腾 950DT 训练进展顺利。",
              "link": "https://finance.sina.com.cn/tech/roll/2026-11-26/doc-inkaapny8176881.shtml",
              "tags": [
                "大模型",
                "国产算力"
              ],
              "source": "新浪科技",
              "time": "11月26日"
            }
          ]
        },
        {
          "name": "月之暗面",
          "news": [
            {
              "title": "月之暗面开放 Kimi 科研支持计划申请",
              "summary": "11月27日，月之暗面宣布 Kimi 科研支持计划开放申请，首期面向自然科学、工程学及相关交叉学科的科研人员，入选者将获得 Kimi API 额度与团队技术支持，助力 AI 在科研领域的深度应用。",
              "link": "https://www.ithome.com/1/033/328.htm",
              "tags": [
                "科研支持",
                "API"
              ],
              "source": "IT之家",
              "time": "11月27日"
            }
          ]
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "华为发布星驰辅助驾驶，明年超 10 款车型搭载",
              "summary": "11月26日，在华为乾崑生态大会上，华为智能汽车解决方案 BU CEO 靳玉志发布辅助驾驶品牌「星驰」。星驰与乾崑智驾同源（WEWA 架构）、共享云端算力与数据，预计 2027 年超 10 款车型量产上市，首批客户包括深蓝汽车、上汽通用五菱、广汽传祺等。",
              "link": "https://www.ithome.com/1/033/066.htm",
              "tags": [
                "辅助驾驶",
                "智驾"
              ],
              "source": "IT之家",
              "time": "11月26日"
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
              "title": "蚂蚁",
              "news": [
                {
                  "title": "蚂蚁阿福披露实时多模态健康交互架构",
                  "summary": "11月26日，蚂蚁百灵团队披露实时多模态健康交互架构 LingSante-Live，将实时语音、持续感知和后台推理分开运行，用户可在 AI 回答时插话，报告解读时原文高亮当前指标。阿福已上线的音视频健康咨询、健康自检等使用了该架构的部分能力。",
                  "link": "https://stock.10jqka.com.cn/20261126/c682239651.shtml",
                  "tags": [
                    "多模态",
                    "医疗AI"
                  ],
                  "source": "同花顺财经",
                  "time": "11月26日"
                },
                {
                  "title": "蚂蚁灵波发布 LingBot-Map 2.0 三维重建模型",
                  "summary": "11月27日，蚂蚁灵波科技发布流式三维重建模型 LingBot-Map 2.0，模型可自行修正「空间记忆」，把地图画得更准。该模型面向机器人导航与空间感知场景，提升机器人在复杂环境中的建图与定位能力。",
                  "link": "https://www.qbitai.com/2026/11/513211.html",
                  "tags": [
                    "三维重建",
                    "机器人导航"
                  ],
                  "source": "量子位",
                  "time": "11月27日"
                }
              ]
            },
            {
              "title": "商汤",
              "news": [
                {
                  "title": "商汤开源机器人视觉语言模型 RoboRSI-27B",
                  "summary": "11月26日，商汤科技发布面向机器人操作的视觉语言模型 SenseNova-RoboRSI-27B 正式版，在 RoboDojo 评测中得分超过 GPT-6 Astra。该模型提升机器人在视觉理解与操作决策上的能力，推动具身智能视觉语言模型发展。",
                  "link": "https://www.ithome.com/1/032/887.htm",
                  "tags": [
                    "具身智能",
                    "视觉语言模型"
                  ],
                  "source": "IT之家",
                  "time": "11月26日"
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
                  "title": "小鹏图灵 AI 智驾将付费订阅，李斌称买小鹏趁早",
                  "summary": "在 11 月 25 日小鹏科技日上，何小鹏宣布小鹏图灵 AI 智驾将于 2027 年第二季度面向全球新购车用户提供订阅服务，服务开启前下订用户智驾权益终身不变。蔚来李斌对此表示「买小鹏就趁早」，乐见小鹏走付费订阅的商业模式。",
                  "link": "https://www.ithome.com/1/032/949.htm",
                  "tags": [
                    "智驾订阅",
                    "商业化"
                  ],
                  "source": "IT之家",
                  "time": "11月25日"
                }
              ]
            },
            {
              "title": "蔚来",
              "news": [
                {
                  "title": "蔚来发布世界模型 3.0，智驾训练提效 5 倍",
                  "summary": "11月26日，蔚来发布世界模型 3.0，智驾训练效率提升 5 倍，座舱也引入强化学习。蔚来创始人李斌坦言「不做 AI 变革可能活不下去」，凸显智能驾驶与 AI 在蔚来战略中的核心地位。",
                  "link": "https://www.qbitai.com/2026/11/512897.html",
                  "tags": [
                    "世界模型",
                    "智驾训练"
                  ],
                  "source": "量子位",
                  "time": "11月26日"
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
                  "title": "王兴兴：5-10 年内中国机器人产量或超汽车",
                  "summary": "11月26日，在 WISE 2026 大会上，宇树科技创始人王兴兴判断，5 到 10 年内中国机器人产量有望超过汽车，年产量可能超过 2000 万台。他表示机器人体积较小、生产流程跑通后同一工厂可生产更多机器人，实现概率非常大。",
                  "link": "https://www.ithome.com/1/032/790.htm",
                  "tags": [
                    "人形机器人",
                    "量产"
                  ],
                  "source": "IT之家",
                  "time": "11月26日"
                }
              ]
            },
            {
              "title": "一目科技",
              "news": [
                {
                  "title": "一目科技战略升级，构建机器人灵巧操作生态",
                  "summary": "11月26日，一目科技创始人李智强发布全员信宣布战略升级，核心为基于触觉感知构建机器人灵巧操作生态（YIMU xEco），业务从触觉感知部件延伸至机器人上肢、操作技能库及开发工具。首款全掌触觉灵巧手 YIMU xHand 计划 2027 年 1 月亮相 CES。",
                  "link": "https://news.qq.com/rain/a/20261128A03HAR00",
                  "tags": [
                    "触觉感知",
                    "灵巧手"
                  ],
                  "source": "腾讯新闻",
                  "time": "11月26日"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "何小鹏：IRON 机器人下两季度打通全身触觉",
                  "summary": "11月27日，何小鹏在广州车展透露，小鹏 IRON 已打通视觉和听觉，触觉将在未来两个季度内完善，期待交付时从当前 20-30 分提升到 60 分。IRON 计划 2027 年二季度发布，中国市场交付后一个季度进入欧洲。",
                  "link": "https://www.ithome.com/1/033/520.htm",
                  "tags": [
                    "人形机器人",
                    "触觉"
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
          "cards": [
            {
              "title": "八部门服务贸易规划",
              "news": [
                {
                  "title": "八部门发文推动大模型等 AI 服务出海",
                  "summary": "11月26日，商务部等八部门联合印发《服务贸易发展「十五五」规划》，将云计算、大模型等人工智能服务纳入出海方向。规划鼓励 AI 企业联合硬件厂商、算力供应商向海外客户提供技术与服务，支持本地化适配和共建「一带一路」国家应用合作。",
                  "link": "https://www.cnstock.com/commonDetail/833920",
                  "tags": [
                    "AI出海",
                    "政策"
                  ],
                  "source": "上海证券报",
                  "time": "11月26日"
                }
              ]
            }
          ]
        },
        {
          "name": "投资资讯",
          "cards": [
            {
              "title": "博登智能",
              "news": [
                {
                  "title": "博登智能完成数亿元 B 轮融资",
                  "summary": "近日，博登智能宣布完成数亿元 B 轮融资，由金雨茂物、甬元基金、粤科创投、招商致远资本等共同参与。资金将用于评测验证生态共建、全模态采集体系迭代和数据生产平台工程化升级，加速真实世界人工智能基础设施落地。",
                  "link": "https://news.qq.com/rain/a/20261128A04Z7D00",
                  "tags": [
                    "AI数据",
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
              "title": "AI数据规则",
              "news": [
                {
                  "title": "国家数据局就 AI 用数规则征求意见",
                  "summary": "11月26日，国家数据局公布《关于完善数据规则 赋能人工智能创新发展的若干意见》征求意见稿，拟明确企业训练、推理中使用数据的权利，鼓励为高质量数据付费，探索数据产权登记凭证，并建立人工智能企业输出的风险防控机制。",
                  "link": "https://www.ithome.com/1/033/054.htm",
                  "tags": [
                    "数据规则",
                    "政策"
                  ],
                  "source": "IT之家",
                  "time": "11月26日"
                }
              ]
            },
            {
              "title": "广东算力规划",
              "news": [
                {
                  "title": "广东算力规划提出开展词元经济、推动词元出海",
                  "summary": "11月26日，广东省印发《广东省算力发展「十五五」规划》，鼓励算力中心优先使用国产算力芯片，提升国产化替代水平；同时提出按需有序开展词元（Token）经济、积极推动词元出海，支持横琴、前海等平台探索词元跨境结算。",
                  "link": "https://www.ithome.com/1/032/927.htm",
                  "tags": [
                    "算力政策",
                    "国产化"
                  ],
                  "source": "IT之家",
                  "time": "11月26日"
                }
              ]
            },
            {
              "title": "算法协商",
              "news": [
                {
                  "title": "18 家平台完成算法协商，美团淘宝取消超时扣款",
                  "summary": "11月26日，全国总工会通报，截至 11 月 10 日，网络货运、网约车、网约配送、快递 4 个行业 18 家重点平台完成劳动规则和算法协商并签约，覆盖新就业形态劳动者超 2500 万人。美团、淘宝闪购取消超时扣款，货拉拉抽成降至约 9%，判责从自动化转向人工把关。",
                  "link": "https://view.inews.qq.com/a/20261127A03VHH00",
                  "tags": [
                    "算法治理",
                    "劳动权益"
                  ],
                  "source": "腾讯新闻",
                  "time": "11月26日"
                }
              ]
            },
            {
              "title": "AI安全",
              "news": [
                {
                  "title": "卡巴斯基 CEO 警告 AI 正成为黑客新武器",
                  "summary": "11月27日消息，卡巴斯基创始人尤金·卡巴斯基表示，AI 短期内不会像科幻电影那样毁灭或统治人类，但正成为网络攻击的重要工具，其带来的安全风险已远超此前预期，凸显 AI 在网络安全领域的双刃剑效应。",
                  "link": "https://www.ithome.com/1/033/532.htm",
                  "tags": [
                    "AI安全",
                    "网络安全"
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
