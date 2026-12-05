const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-05",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI上市前优先营收，ChatGPT付费用户突破1亿",
              "summary": "12月4日，据彭博社报道，OpenAI总裁格雷格·布罗克曼在员工备忘录中表示，公司上市准备将以「按时间折现的收入」为核心指标，优先推进能较快带来收入的项目。OpenAI同时宣布ChatGPT付费用户突破1亿，周活用户超12亿，并扩大常驻助手Dots开放范围。知情人士称OpenAI 11月底年化收入约500亿美元，低于内部预期近20%。",
              "link": "https://www.163.com/dy/article/LD81D9LR05198CJN.html",
              "tags": [
                "商业化",
                "智能体"
              ],
              "source": "网易",
              "time": "12月4日"
            },
            {
              "title": "OpenAI基金会成美国资产规模最大慈善机构，资产约1670亿美元",
              "summary": "12月4日，OpenAI披露税务申报文件显示，截至2025年底OpenAI基金会所持股权及认股权证等资产总估值约1670亿美元，超过哈佛大学等大型慈善机构及盖茨基金会，成为美国资产规模最大的慈善机构。基金会2025年向200多个组织提供约4100万美元资助，过去8个月已批准总额达10亿美元的资助承诺。",
              "link": "https://www.ithome.com/1/036/969.htm",
              "tags": [
                "慈善"
              ],
              "source": "IT之家",
              "time": "12月4日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic高管回应AI监管：多数Claude模型训练算力低于10²⁶ FLOPs",
              "summary": "当地时间12月4日，Anthropic联合创始人卡普兰公布Claude历代预训练损失曲线，回应OpenAI首席科学家帕乔茨基将预训练损失作为行业速度上限的倡议。卡普兰认为预训练损失不足以遏制前沿AI风险，大规模强化学习可在不改变预训练损失的情况下提升模型能力。他披露2026年发布的大多数Claude模型训练计算量不到1e26 FLOPs，并建议将监管门槛下调至10²⁵ FLOPs。",
              "link": "https://www.ithome.com/1/037/338.htm",
              "tags": [
                "监管",
                "算力"
              ],
              "source": "IT之家",
              "time": "当地时间12月4日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "Google搜索AI模式加入Gemini 4 Neon，付费用户可切换",
              "summary": "12月4日，Google开始向AI Pro和Ultra用户提供Gemini 4 Neon，用户可在搜索框点「+」选择模型，搜索随即转入AI模式。搜索AI模式仍默认使用Gemini 4 Hydrogen，付费用户也可切换到Gemini 4 Carbon。Google搜索副总裁罗比·斯坦表示，Neon面向需要分多步处理的搜索问题，回答会带上网页链接。",
              "link": "https://k.sina.com.cn/article_7879996043_1d5af328b06802m34o.html",
              "tags": [
                "搜索",
                "模型"
              ],
              "source": "新浪",
              "time": "12月4日"
            },
            {
              "title": "谷歌Antigravity上线终端、Git集成等80多个新插件",
              "summary": "12月5日，Google Antigravity宣布推出一批新功能，涉及终端、源代码管理与Git集成、环境初始化脚本、80多个新插件、自定义凭证、内置浏览器、定时自动化以及/swarm多智能体协作等。新增终端功能允许开发者直接进入云端沙箱执行命令，Git集成提供文件级差异审查和推送GitHub功能，/swarm命令可协调多个并行云端智能体。",
              "link": "https://www.ithome.com/1/037/434.htm",
              "tags": [
                "开发工具",
                "智能体"
              ],
              "source": "IT之家",
              "time": "12月5日"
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
              "title": "黄仁勋出席参议院听证会承认与英伟达高管有婚外情",
              "summary": "12月4日，英伟达CEO黄仁勋出席美国参议院银行委员会听证会，公开承认曾与公司一名高级员工发生婚外情，并证实该员工黄乐曾向英伟达求职但未获录用。黄仁勋开场白打印稿末尾手写「严重错误」「吸取深刻而痛苦的教训」「更加谨慎」等字样。听证会上他还遭共和党参议员离谱提问，频现无语表情包。",
              "link": "https://www.ithome.com/1/036/716.htm",
              "tags": [
                "公司治理"
              ],
              "source": "IT之家",
              "time": "12月4日"
            },
            {
              "title": "黄仁勋披露英伟达交易决策机制：每年评估50至100家公司",
              "summary": "12月5日，据彭博社报道，黄仁勋在接受美国众议院两个委员会闭门问询时披露，英伟达每年评估约50至100家公司，他本人经常亲自参与。围绕Groq的交易，黄仁勋曾建议取得技术授权，交易价值200亿美元。过去几年英伟达向OpenAI、Anthropic、CoreWeave等公司投入超过1000亿美元，资金主要用于股权投资及其他形式的支持。",
              "link": "https://www.ithome.com/1/037/369.htm",
              "tags": [
                "投资"
              ],
              "source": "IT之家",
              "time": "12月5日"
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
          "news": [
            {
              "title": "阿里巴巴向全球科研人员开放「百慕大」科研系统",
              "summary": "12月4日，阿里巴巴宣布向全球科研人员开放「百慕大」。这套基于千问的科研系统允许研究人员补充实验数据、提出猜想，并根据中间结果调整探索方向，系统会记录推理步骤和候选答案供复核。阿里称过去两个月已有不同领域学者参加测试，在MIPLIB开放难题集中为105道题找到了优于既有纪录的解。",
              "link": "https://www.ithome.com/1/037/190.htm",
              "tags": [
                "科研",
                "推理"
              ],
              "source": "IT之家",
              "time": "12月4日"
            },
            {
              "title": "浙江省司法厅联合阿里云发布「法问」法律服务智能体",
              "summary": "12月4日，由浙江省司法厅转化落地的「法问」法律服务智能体在杭州正式上线运行。该智能体依托省级法治知识中心与千问办公和千问大模型技术底座打造，采用「一底座支撑、四端口赋能、全场景覆盖」架构，面向公众、企业、法律服务人员及政府部门提供AI法律服务。到12月底前企业端、法律服务人员端、政府部门端将陆续上线。",
              "link": "https://www.ithome.com/1/037/444.htm",
              "tags": [
                "法律",
                "智能体"
              ],
              "source": "IT之家",
              "time": "12月4日"
            },
            {
              "title": "高德地图发布杭州全空间无人体系空间智能底座",
              "summary": "12月5日，高德地图在浙江国际智慧交通产业博览会上发布「杭州全空间无人体系空间智能底座」，将围绕无人快递、交通治堵、城市出行三大方向推进示范场景应用。该底座以一张全空间底图为基础，实现多类装备统一接入、语义统一和智能体调度，可面向低空、地面、水域开展任务编排与冲突协同，信号灯可根据车流量动态调整。",
              "link": "https://www.ithome.com/1/037/400.htm",
              "tags": [
                "智慧交通",
                "智能体"
              ],
              "source": "IT之家",
              "time": "12月5日"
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
              "title": "腾讯叫停员工AI额度试点，取消外部模型比例上限",
              "summary": "12月4日，腾讯在内部平台「乐问」通知员工，暂停此前的Token额度试点，从12月7日起取消对外部模型额度比例的限制。此前公司曾计划让员工自明年1月起默认使用自研混元模型，调用外部模型需额外申请额度。主导试点的人力资源项目组向员工致歉，称前期调研论证不充分。",
              "link": "https://www.ithome.com/1/037/284.htm",
              "tags": [
                "组织调整"
              ],
              "source": "IT之家",
              "time": "12月4日"
            },
            {
              "title": "腾讯混元公开Hy4解答52道数学开放问题的推理轨迹",
              "summary": "12月4日，腾讯混元发布Hy4在52道数学开放问题上的原始推理记录，同一道题里成功和失败的尝试均可查阅。团队从论文中选出140道尚无已知答案的问题，用模型评分并辅以专家复核。Hy4在一道几何断层学问题上找到了反例，团队还开放了数学证明系统HyProver，接入Hy4后额外解出13道题。",
              "link": "https://tech.ifeng.com/c/8ya12Um8MkK",
              "tags": [
                "数学推理",
                "开源"
              ],
              "source": "凤凰网",
              "time": "12月4日"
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
              "title": "群核科技",
              "news": [
                {
                  "title": "群核科技升级Aholo3D，3D打印与游戏开发一站完成",
                  "summary": "12月4日，群核科技将3D生成工具Aholo Lux3D升级并更名为Aholo3D，加入面向3D打印的工作台，模型生成后可检查修补破洞、按结构拆成零件、生成连接件，工作台也能对部件分别上色并写入3MF文件。对游戏开发者，Aholo3D开放了重拓扑、贴图、修模和绑骨等工具，AI智能体可直接调用这些步骤。",
                  "link": "https://www.163.com/dy/article/LDAFS8270519D45U.html",
                  "tags": [
                    "3D生成"
                  ],
                  "source": "网易",
                  "time": "12月4日"
                }
              ]
            },
            {
              "title": "面壁智能",
              "news": [
                {
                  "title": "面壁智能开源MiniCPM5-15B-A2.5B，主打端侧部署",
                  "summary": "12月4日，面壁智能公开MiniCPM5-15B-A2.5B模型权重，采用混合专家架构，总参数量约150亿，每次处理一个Token时激活约25亿个非嵌入参数。OpenBMB同时提供GGUF、MLX等量化版本，供用户在手机和电脑等本地设备上运行，项目还提供离线移动端演示应用。该模型在AA-Index中位列20B以下模型第一。",
                  "link": "https://www.ithome.com/1/036/912.htm",
                  "tags": [
                    "端侧",
                    "开源"
                  ],
                  "source": "IT之家",
                  "time": "12月4日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "特斯拉FSD辅助驾驶入华，套件售价6.4万元",
                  "summary": "12月4日，特斯拉中国更新辅助驾驶支持页面，公布首批可开通「特斯拉辅助驾驶套件」的车型，官网选配价6.4万元，符合条件的车辆完成交付并购买后预计2至6周完成开通准备。套件可在住宅区和城市街道辅助驾驶，包括辅助变道和避让车辆、行人等。该套件仅支持搭载HW4.0硬件的车型，最终落地仍需监管审批。",
                  "link": "https://finance.sina.com.cn/wm/2026-12-04/doc-inkayqiq8682162.shtml",
                  "tags": [
                    "辅助驾驶"
                  ],
                  "source": "新浪财经",
                  "time": "12月4日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": []
        },
        {
          "name": "AI出海",
          "cards": []
        },
        {
          "name": "投资资讯",
          "cards": []
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "工信部",
              "news": [
                {
                  "title": "工信部规范Token和算力计费，账单须列明用量",
                  "summary": "12月4日，工信部公开互联网数据中心业务计费管理通知，要求云服务和算力服务企业提高计费准确性，针对云上智能体、多轮对话等容易产生争议的场景，提供包含服务规格、用量明细和费用构成的账单。通知列出云主机、云存储、智能算力等需重点核准的计费项，要求对计费系统不准确或实际收费与公示不符的情况可约谈、通报或责令限期改正。",
                  "link": "https://finance.sina.com.cn/wm/2026-12-04/doc-inkayurq5379777.shtml",
                  "tags": [
                    "监管"
                  ],
                  "source": "新浪财经",
                  "time": "12月4日"
                }
              ]
            },
            {
              "title": "YouTube",
              "news": [
                {
                  "title": "YouTube将全AI歌曲移出订阅分成，歌手可要求移除声音仿冒",
                  "summary": "12月4日，YouTube宣布开始把完全由AI生成的歌曲排除在订阅分成之外，同时调整推荐减少低质量AI歌曲曝光，对制作过程中大量使用AI的歌曲加上标签。YouTube同时推出歌声检测工具，参与的艺人及其代理人可发现平台上用AI模仿本人歌声的内容，并决定是否申请移除。完全由AI生成的内容仍有可能获得广告收入。",
                  "link": "http://finance.sina.com.cn/7x24/2026-12-05/doc-inkcaakt4798887.shtml",
                  "tags": [
                    "版权",
                    "内容治理"
                  ],
                  "source": "新浪财经",
                  "time": "12月4日"
                }
              ]
            },
            {
              "title": "AI破解抗量子",
              "news": [
                {
                  "title": "央视谈AI破解「抗量子密码」：现行密码系统仍然安全",
                  "summary": "12月4日，央视谈AI破解「抗量子密码」称现行密码系统仍然安全，公众不必因为这一理论发现而恐慌。近期一家美国人工智能公司公布密码学研究论文，称团队通过一个尚未公开的模型发现全新算法，有可能破解部分「抗量子密码」。美国国家安全局12月2日警告称多家AI企业研究结果可能对部分广泛使用的加密技术构成「重大威胁」。",
                  "link": "http://k.sina.com.cn/article_1651428902_626ece2602001m8vc.html",
                  "tags": [
                    "安全"
                  ],
                  "source": "新浪",
                  "time": "12月4日"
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
          "date": "2026-12-04",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "107T tokens",
              "change": "↑29%"
            },
            {
              "model": "Hy4 flash * (tencent)",
              "score": "13.7T tokens",
              "change": "↓65%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.4T tokens",
              "change": "↓4%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12.2T tokens",
              "change": "↓8%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "8.18T tokens",
              "change": "↑29%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.29T tokens",
              "change": "↓2%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.8T tokens",
              "change": "↑1%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.76T tokens",
              "change": "↓2%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "4.61T tokens",
              "change": "↑158%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.56T tokens",
              "change": "↑7%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "4.11T tokens",
              "change": "↓1%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.38T tokens",
              "change": "↓1%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.3T tokens",
              "change": "↑7%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.06T tokens",
              "change": "↑18%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "2.98T tokens",
              "change": "↓5%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.83T tokens",
              "change": "↓19%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.8T tokens",
              "change": "↑3%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.76T tokens",
              "change": "↑7%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.48T tokens",
              "change": "↓9%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.17T tokens",
              "change": "↑62%"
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
