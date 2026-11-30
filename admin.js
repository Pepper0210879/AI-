const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-30",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 反诉苹果窃取硬件机密并施压供应商",
              "summary": "当地时间11月27日，OpenAI 在苹果提起的商业秘密诉讼中正式反诉，指控苹果通过一名离职员工获取其未发布硬件的机密信息，并向双方共用供应商施压、干扰其 AI 设备研发生产。81页反诉文件已提交加州北区联邦法院，共提出12项主张，请求颁布禁令并判赔。",
              "link": "https://www.cls.cn/detail/2547224",
              "tags": [
                "商业秘密",
                "AI硬件",
                "反诉"
              ],
              "source": "财联社",
              "time": "当地时间11月27日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": []
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌 DeepMind：AI 自我改进推动模型能力跃升，Gemini 4 Neon 使用量创新高",
              "summary": "11月29日消息，谷歌 DeepMind 负责人表示，近期模型能力跃升与发布节奏加快，得益于递归式自我改进技术的进展，Gemini 4 Neon 创下单日使用量新高。",
              "link": "http://finance.sina.com.cn/tech/digi/2026-11-29/doc-inkakuap0585982.shtml",
              "tags": [
                "Gemini",
                "DeepMind",
                "自我改进"
              ],
              "source": "新浪科技",
              "time": "11月29日消息"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "曝 SpaceX 与特斯拉接近达成全股票合并协议",
              "summary": "11月30日消息，据《华尔街日报》报道，SpaceX 与特斯拉正谈判一笔全股票合并交易，双方可能在年底前后达成协议，董事会已分别成立特别委员会。马斯克认为两家公司在 AI 模型、芯片设计、数据中心和消费产品上的业务重叠越来越多。",
              "link": "https://ishare.ifeng.com/c/s/8ySqaA60UJK",
              "tags": [
                "企业并购",
                "AI业务"
              ],
              "source": "凤凰网",
              "time": "11月30日消息"
            },
            {
              "title": "马斯克再谈 SpaceX 算力租赁，嘲讽对手「伪超大规模厂商」",
              "summary": "11月29日消息，马斯克坚称 Anthropic 和谷歌将扩大算力租赁，但 SemiAnalysis 简报揭示 Anthropic 或不再续约、涉及5万块 H200 GPU。SpaceX 算力市场正经历分化：大型训练集群涨价，小型集群降价。",
              "link": "https://www.ithome.com/1/034/103.htm",
              "tags": [
                "算力租赁",
                "AI算力"
              ],
              "source": "IT之家",
              "time": "11月29日消息"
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
              "title": "阿里 Qoder IDE V1.42 手机远程控制回归，目前仅支持 iOS",
              "summary": "11月29日消息，阿里 Qoder 宣布 Qoder IDE V1.42 更新后，移动端可远程遥控 IDE 里的任务，手机能查看进度、点确认、追加指令，目前仅支持 iOS。",
              "link": "https://www.ithome.com/1/034/241.htm",
              "tags": [
                "AI编程",
                "IDE"
              ],
              "source": "IT之家",
              "time": "11月29日消息"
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
          "news": [
            {
              "title": "腾讯发布 AI 原生语音助手 Chatterfly",
              "summary": "11月30日，腾讯正式发布 AI 原生语音助手 Chatterfly，主打「能动口绝不动手」，除语音转文字外还能理解上下文、识别意图并辅助执行任务，首发上线四端。多位腾讯员工现场挑战「不用键盘工作一天」，覆盖写周报、做策划、AI 编程等场景。",
              "link": "https://www.yicai.com/news/103458789.html",
              "tags": [
                "语音助手",
                "AI应用"
              ],
              "source": "第一财经",
              "time": "11月30日"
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
          "news": [
            {
              "title": "月之暗面开发者关系负责人唐飞虎自曝离职",
              "summary": "11月29日消息，月之暗面开发者关系负责人唐飞虎在社交平台 X 发文透露已与 HR 沟通离职及交接事宜，随后转发 Anthropic 开发者关系岗位招聘并配文「捞捞我」。此前他曾在云桥大会身穿 DeepSeek「鲸鱼娘」女仆装登台引发关注。",
              "link": "http://finance.sina.com.cn/stock/estate/integration/2026-11-29/doc-inkamesa8482703.shtml",
              "tags": [
                "人事变动",
                "Kimi"
              ],
              "source": "新浪财经",
              "time": "11月29日消息"
            }
          ]
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "开源鸿蒙发布具身智能操作系统 RoboOH 2.0",
              "summary": "11月28日，开源鸿蒙技术大会在南京举行，发布面向机器人的 RoboOH 2.0 具身智能操作系统，支持模型推理、数据采集与运动控制，覆盖双足、四足、轮式等形态，已在松延动力、灵龙 α 等机器人上验证；大会同时发布设备平台 1.0 和统一互联 3.0。",
              "link": "https://www.ithome.com/1/033/980.htm",
              "tags": [
                "操作系统",
                "具身智能",
                "开源"
              ],
              "source": "IT之家",
              "time": "11月28日"
            },
            {
              "title": "爱玛科技加入华为「鸿图计划」，两轮车搭载开源鸿蒙",
              "summary": "11月29日消息，爱玛科技官宣加入华为「鸿图计划」，启动开源鸿蒙在两轮车整车的规模化搭载。爱玛黑翼旗舰部分版本搭载上海海思 AI 视觉芯片，拥有行业首个 AI 纯视觉辅助驾驶系统，并率先搭载 HUAWEI HiCar 互联。",
              "link": "https://www.cet.com.cn/cms/show-10678776.html",
              "tags": [
                "鸿蒙",
                "AI辅助驾驶",
                "两轮车"
              ],
              "source": "中国经济新闻网",
              "time": "11月29日消息"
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
              "title": "苹果",
              "news": [
                {
                  "title": "iOS 27.3 测试版收紧 Siri AI 额度，基础档从 320 降至 20",
                  "summary": "11月29日消息，软件研究者 pdfu 发现 iOS 27.3 Beta 2 中，免费 iCloud 或 50GB iCloud+ 用户 Siri AI 单设备额度从每天 320 个计量单位降至 20 个，以 3 台设备为例总额度从 960 降到 140。截至 11 月 28 日该规则已在美国、日本和中国香港启用。",
                  "link": "http://h5.ifeng.com/c/vivoArticle/v002gLo2o6NSlRSWdxgloQikki--mG7QkEXrGPysAk169544__",
                  "tags": [
                    "Siri",
                    "iOS",
                    "AI额度"
                  ],
                  "source": "凤凰网",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "蚂蚁",
              "news": [
                {
                  "title": "蚂蚁百灵开源 Ming-Image-0.2-Design 生图模型",
                  "summary": "11月29日消息，蚂蚁百灵升级并开源 Ming-Image-0.2-Design（6B）模型，提升复杂构图、光照与文字渲染，可生成电商主图、界面设计稿和空间效果图，位列 Artificial Analysis 文生图榜开放权重模型第一，采用 MIT 许可证。",
                  "link": "https://www.ithome.com/1/034/198.htm",
                  "tags": [
                    "文生图",
                    "开源模型"
                  ],
                  "source": "IT之家",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax 披露内部模型逆向评估：用 Rust 重写闭源软件",
                  "summary": "11月29日消息，MiniMax 披露内部模型逆向评估结果，其最智能模型已具备规模化逆向工程能力，能自主编排 2000 个子智能体、生成约 200 万行 Rust 代码，等价重构一款闭源二进制分析软件主要功能，并通过二进制级接口兼容测试。",
                  "link": "https://k.sina.com.cn/article_6192937794_17120bb4202002wvb8.html",
                  "tags": [
                    "逆向工程",
                    "多智能体"
                  ],
                  "source": "新浪科技",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "三星",
              "news": [
                {
                  "title": "台积电产能吃紧，三星欲以 2nm 争夺谷歌亚马逊芯片订单",
                  "summary": "11月29日消息，受 Agentic AI 带动服务器 CPU 需求暴涨、台积电 3nm 产能紧缺影响，三星拟以 2nm 工艺争取亚马逊 Graviton6、谷歌 Axion3 代工订单，目前正加速优化工艺良率。",
                  "link": "https://www.cls.cn/detail/2547678",
                  "tags": [
                    "芯片代工",
                    "2nm"
                  ],
                  "source": "财联社",
                  "time": "11月29日消息"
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
                  "title": "Waymo 召回 4400 台 Robotaxi，高速运营遭加州叫停",
                  "summary": "11月29日消息，谷歌旗下 Waymo 因多起车辆闯入高速封闭车道事故，对超 4400 台 Robotaxi 发起软件召回，加州监管机构已禁止其在该州高速运营。10 月 1 日至 11 月 6 日发生 8 起事故，推送修复后仍出现三起同类事件。",
                  "link": "https://m.huanqiu.com/article/4UDhpr0awsT",
                  "tags": [
                    "Robotaxi",
                    "自动驾驶"
                  ],
                  "source": "环球网",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏发布跨本体世界动作模型 WorldGPT，登顶 Waymo 智驾榜单",
                  "summary": "11月29日消息，小鹏发布图灵世界动作模型 WorldGPT，横跨水陆空等多种本体，登顶 Waymo 智驾榜单并拿下 12 个 SOTA，为具身智能与自动驾驶打开跨本体想象空间。",
                  "link": "https://www.xiaopeng.com/tech_research/5624.html",
                  "tags": [
                    "世界模型",
                    "具身智能"
                  ],
                  "source": "小鹏汽车",
                  "time": "11月29日消息"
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
                  "title": "何小鹏：机器人交付后首年预计实现良好盈利",
                  "summary": "11月29日消息，小鹏集团董事长何小鹏表示，机器人作为小鹏生态产品，交付后首年预计实现良好盈利。技术上 IRON 已实现全身运控与视听感知打通，触觉是主要攻关难点，有望今明两年突破，产品将先国内交付再拓展海外。",
                  "link": "http://finance.sina.com.cn/stock/estate/integration/2026-11-29/doc-inkakyke8579615.shtml",
                  "tags": [
                    "人形机器人",
                    "IRON"
                  ],
                  "source": "新浪财经",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "优必选",
              "news": [
                {
                  "title": "优必选发布新一代人形机器人 Walker S3",
                  "summary": "11月29日消息，优必选发布全新一代人形机器人 Walker S3，融合 VLA 大模型、Thinker-RSI 自进化机制与 Co-Agent 群脑网络 3.0，端侧算力达 2070 TOPS、较上代提升 5-6 倍，支持零代码快速部署，供应链国产化率超 93%。",
                  "link": "https://www.stcn.com/article/detail/4358443.html",
                  "tags": [
                    "人形机器人",
                    "VLA大模型"
                  ],
                  "source": "证券时报",
                  "time": "11月29日消息"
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
              "title": "仓潮科技 天使++轮",
              "news": [
                {
                  "title": "水面智能驾驶公司仓潮科技完成数千万元天使++轮融资",
                  "summary": "11月30日消息，水面智能驾驶公司仓潮科技完成数千万元天使++轮融资，由兴证资本、高华科技联合投资，为 2026 年第三轮融资。资金将投向近海运维数据化、海洋物理 AI 技术研发、船级社认证及近海世界模型探索。",
                  "link": "https://36kr.com/newsflashes/4088828441066116",
                  "tags": [
                    "融资",
                    "水面智能驾驶"
                  ],
                  "source": "36氪",
                  "time": "11月30日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "《AIGC内容生产行业自律公约》",
              "news": [
                {
                  "title": "《AIGC 内容生产行业自律公约》正式发布",
                  "summary": "11月28日消息，2026 中国文化产业发展大会上，《AIGC 内容生产行业自律公约》正式发布，引导市场主体坚守价值导向、严守版权底线、厘清人机创作边界、防范技术滥用风险，并推动明确原创作品的知识产权归属与利益分配。",
                  "link": "https://m.21jingji.com/timeline/43feec6a44751ecca56e422c2485e432.html",
                  "tags": [
                    "AIGC",
                    "行业自律"
                  ],
                  "source": "21财经",
                  "time": "11月28日消息"
                }
              ]
            },
            {
              "title": "张朝阳（搜狐CEO）",
              "news": [
                {
                  "title": "张朝阳：庆幸搜狐没做大模型，资源集中做社交",
                  "summary": "11月28日，搜狐创始人张朝阳在关注流舞蹈盛典上表示，2022 年大模型突破后所有企业都在进场，搜狐庆幸没有跟进，这一方向投入规模太大、需靠新创新把算法成本降下来，否则钱很快烧完。搜狐因此将资源集中在社交领域打磨「关注流」。",
                  "link": "http://news.10jqka.com.cn/20261129/c682328695.shtml",
                  "tags": [
                    "大模型",
                    "行业观点"
                  ],
                  "source": "同花顺",
                  "time": "11月28日"
                }
              ]
            },
            {
              "title": "李政道研究所",
              "news": [
                {
                  "title": "李政道研究所启动 AI 驱动的自主物理实验室",
                  "summary": "11月28日，上海交大李政道研究所启动 AI 驱动的自主物理实验室，首批项目从暗物质探测、中微子观测、天文观测和激光聚变入手，AI 将用于从观测数据中筛选信号，实验室争取三年内拿出智能探测原型等阶段成果。",
                  "link": "https://www.ithome.com/1/034/150.htm",
                  "tags": [
                    "AI4Science",
                    "科研"
                  ],
                  "source": "IT之家",
                  "time": "11月28日"
                }
              ]
            },
            {
              "title": "雅达利",
              "news": [
                {
                  "title": "因 AI 游戏泛滥，雅达利自制游戏奖宣布取消",
                  "summary": "11月29日消息，第九届雅达利自制游戏奖因 AI 制作游戏泛滥而宣布取消，主办方表示大多数开发者都在一定程度上使用 AI、部分人每周发布多款游戏，使评审与资格认定愈发困难，无意将奖项颁给「大语言模型的产物」。",
                  "link": "https://www.ithome.com/1/034/215.htm",
                  "tags": [
                    "AI游戏",
                    "游戏行业"
                  ],
                  "source": "IT之家",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "冯骥（游戏科学CEO）",
              "news": [
                {
                  "title": "冯骥 8000 字长文谈「后 AI 时代」：人类智力稀缺性下降",
                  "summary": "11月29日消息，《黑神话：悟空》制作人冯骥发表约 8000 字长文，认为当资本可直接用电费「批发智力」，向普通人购买工时的必要性就被动摇，无论怎么论证 AI 赋能，人类智力总稀缺性都大大下降，AI 将给文娱行业带来撕裂与两极分化。",
                  "link": "https://k.sina.com.cn/article_7096020433_1a6f4add106801su2c.html",
                  "tags": [
                    "AI时代",
                    "文娱行业"
                  ],
                  "source": "新浪科技",
                  "time": "11月29日消息"
                }
              ]
            },
            {
              "title": "教育部",
              "news": [
                {
                  "title": "教育部印发《中小学生人工智能素养框架（2026年版）》",
                  "summary": "11月30日，教育部印发《中小学生人工智能素养框架（2026年版）》，构建面向智能时代的人工智能素养培育体系，并将学生 AI 素养纳入教育质量评估体系和学生综合素质评价体系。",
                  "link": "https://tv.cctv.com/2026/11/30/VIDEvKsXqLaVlqxRaTSer38o261130.shtml",
                  "tags": [
                    "AI教育",
                    "政策"
                  ],
                  "source": "央视网",
                  "time": "11月30日"
                }
              ]
            },
            {
              "title": "杨立昆（Meta首席AI科学家）",
              "news": [
                {
                  "title": "杨立昆：仅靠文本训练 AI 永远无法达到人类水平",
                  "summary": "11月30日消息，图灵奖得主杨立昆指出，四岁孩童靠视觉吸收的原始数据量已与顶级 LLM 预训练数据相当，但文本仅覆盖人类知识的狭窄切片，纯文本训练无法让模型掌握物理、因果等现实直觉，仅靠扩大文本规模永远练不出人类水平智能。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d02804002016e",
                  "tags": [
                    "AGI",
                    "大模型"
                  ],
                  "source": "新浪财经",
                  "time": "11月30日消息"
                }
              ]
            },
            {
              "title": "日本人工智能法",
              "news": [
                {
                  "title": "日本拟修改人工智能法，强制企业防范 AI 失控",
                  "summary": "11月29日消息，日本拟修改人工智能法，核心内容是对开发运营高性能 AI 的企业强制要求采取安全保障措施并报告重大事故，对不遵守者新设处罚规则，以应对 AI 出现偏离预期的失控等威胁。",
                  "link": "https://www.ithome.com/1/034/152.htm",
                  "tags": [
                    "AI监管",
                    "立法"
                  ],
                  "source": "IT之家",
                  "time": "11月29日消息"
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
          "date": "2026-11-30",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "100T tokens",
              "change": "↑54%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "26.6T tokens",
              "change": "↑47%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.5T tokens",
              "change": "↓12%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12T tokens",
              "change": "↓2%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.39T tokens",
              "change": "↓11%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.55T tokens",
              "change": "↓6%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.76T tokens",
              "change": "↑11%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.71T tokens",
              "change": "↑16%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.37T tokens",
              "change": "↑27%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.33T tokens",
              "change": "↑10%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.47T tokens",
              "change": "↑22%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.45T tokens",
              "change": "↑10%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.15T tokens",
              "change": "↑524%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.11T tokens",
              "change": "↑7%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "2.97T tokens",
              "change": "↓14%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.78T tokens",
              "change": "↑11%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.62T tokens",
              "change": "↓6%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.59T tokens",
              "change": "↑11%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.56T tokens",
              "change": "↓12%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "1.89T tokens",
              "change": "↓25%"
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
