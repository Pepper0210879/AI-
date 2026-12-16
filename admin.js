const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-16",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 提议设立美国联邦及国际 AI 监管机构",
              "summary": "12月15日，OpenAI 首席执行官奥特曼与总裁布罗克曼将赴华盛顿，向美国国会及特朗普政府提议设立专门的联邦人工智能监管机构，并推动成立配套国际机构。OpenAI 称联邦机构将负责制定先进 AI 系统能力限制、安全审查标准，并监督企业研发活动，要求未达标企业先化解风险。",
              "link": "https://m.huanqiu.com/article/4URrvJG73CC",
              "tags": [
                "AI监管"
              ],
              "source": "环球网",
              "time": "12月15日"
            },
            {
              "title": "郭明錤：OpenAI 首款 AI 硬件明年出货 600-700 万台",
              "summary": "12月15日，天风国际分析师郭明錤透露，OpenAI 首款消费级 AI 硬件量产时间预计推迟至 2027 年第二季度，全年出货量预计 600 万至 700 万台，目标在正式发售后一年累计出货 1000 万台。他认为这款硬件有望成为 OpenAI IPO 叙事中区别于 Anthropic 和 SpaceX 的差异化因素。",
              "link": "https://www.onlinedown.net/article/10050990.htm",
              "tags": [
                "AI硬件"
              ],
              "source": "华军软件园",
              "time": "12月15日"
            },
            {
              "title": "OpenAI：智能体贡献企业用户 76% 输出量",
              "summary": "OpenAI 12月15日发布的企业使用报告显示，按模型输出 token 计算，Codex、ChatGPT Work 和 Dots 等智能体产品在企业客户中的用量占比，从今年 5 月的 38% 升至 11 月的 76%，半年翻倍。企业间使用差距也在扩大，头部 10% 企业人均输出量已是中位企业的 8.1 倍。",
              "link": "https://t.cj.sina.com.cn/articles/view/5182171545/134e1a99902002m3i0",
              "tags": [
                "智能体"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "OpenAI 首款自研芯片 Jalapeño 能效达英伟达 17 倍",
              "summary": "据 SemiAnalysis 12月16日披露，OpenAI 已提交自研 AI 推理芯片 Jalapeño 的 AgentX 基准测试成绩，每瓦性能是英伟达 Vera Rubin NVL72 的 17 倍。这款芯片由 OpenAI 用自家 AI 参与研发，标志着 OpenAI 在自研算力上迈出关键一步。",
              "link": "https://www.51cto.com/article/864031.html",
              "tags": [
                "AI芯片",
                "推理"
              ],
              "source": "51CTO",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 拒绝向英国议会提交完整 AI 安全报告",
              "summary": "Anthropic 拒绝向英国议会商业与贸易委员会提交未经删节的第三方 AI 安全评估报告，连续第二次未能在规定期限内提交相关文件。该委员会正讨论采取进一步行动，若 Anthropic 继续拒绝，可能要求英国政府部长介入。",
              "link": "https://36kr.com/newsflashes/4113106175247874",
              "tags": [
                "AI安全"
              ],
              "source": "36氪",
              "time": "12月15日"
            },
            {
              "title": "Anthropic 为 Claude Code 推出语音对话功能",
              "summary": "12月16日，Anthropic 向付费订阅用户开放 AI 编程工具 Claude Code 的语音对话 Beta 测试，Pro、Max、Ultra 和 Team 计划用户可在桌面端和网页端使用。用户选择「与 Claude 对话」即可语音提问并获得语音回复，执行敏感命令前仍需人工确认，本次暂不覆盖移动端。",
              "link": "https://www.jiemian.com/article/15451492.html",
              "tags": [
                "AI编程",
                "语音"
              ],
              "source": "界面新闻",
              "time": "12月16日"
            },
            {
              "title": "Anthropic 内部 4.3 万 AI 智能体同时工作",
              "summary": "Anthropic 12月15日公布内部 AI 智能体研究：今年 10 月，公司最常用内部平台上约有 4.3 万个智能体同时运行，是约 5300 名员工规模的 8 倍。按输出 token 计算，约三分之一用于检查自己或其他智能体的工作，参与 10 个以上智能体协作项目的比例从 3 月的 1% 升至 72%。",
              "link": "https://video.sina.com.cn/p/finance/2026-12-16/detail-inkehuky1272709.d.html",
              "tags": [
                "智能体"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "Anthropic 呼吁立法强制先进 AI 驻场安全评估",
              "summary": "Anthropic 呼吁各国明年立法，强制先进 AI 模型接受独立机构驻场安全评估。其提出的框架将评估重点放在 AI 系统失控、AI 研发自动化、生物武器、进攻性网络行动和模型权重安全等明确界定的风险上。",
              "link": "https://www.jiemian.com/article/15451587.html",
              "tags": [
                "AI安全",
                "监管"
              ],
              "source": "界面新闻",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌发布音乐生成模型 Lyria 4",
              "summary": "谷歌 DeepMind 12月15日发布音乐生成模型 Lyria 4，用户可录下哼唱让它扩写成最长 5 分钟、48kHz 的歌曲。生成前会先列出带时间标记的歌曲结构，标明各段乐器、速度、歌词与过渡，用户可单独替换一条乐器音轨或重写某一段副歌。已向 Google AI Ultra 订户开放。",
              "link": "https://t.cj.sina.com.cn/articles/view/1649608047/6253056f02003e1kr",
              "tags": [
                "音乐生成"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "谷歌发布决策模型 Gemini Decision 2",
              "summary": "谷歌 DeepMind 发布前沿决策模型 Gemini Decision 2，端到端 API 延迟降至 120-170 毫秒，输出 token 完全免费。该模型跳过逐字生成，直接输出概率，已在 Google AI Studio 及 Gemini for business 中开放使用，定价不变。",
              "link": "https://www.aibase.com/zh/news/32925",
              "tags": [
                "决策模型"
              ],
              "source": "AIBase",
              "time": "12月16日"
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
              "title": "英伟达推出首款开源决策模型 Nemotron 3.5 Decision",
              "summary": "英伟达加入发布决策模型的科技巨头行列，推出 80 亿参数、权重开放的开源决策模型 Nemotron 3.5 Decision。该模型专为简单重复任务设计，可低成本替代传统大语言模型，支持免费下载和自有数据后训练，并针对英伟达硬件做了性能调优。",
              "link": "https://news.17173.com/content/12162026/073118985.shtml",
              "tags": [
                "决策模型",
                "开源"
              ],
              "source": "17173",
              "time": "12月16日"
            },
            {
              "title": "英伟达为甲骨文 AI 基建提供 157 亿美元融资",
              "summary": "甲骨文本周披露一笔 157 亿美元的融资安排，背后提供者是英伟达。该笔借款固定利率 5.5%、还款期五年，以所融资设备作担保。这笔交易加深了英伟达在其供货的 AI 基建扩张中的资金支持角色，也引发业界对 AI 基建「闭环融资」的担忧。",
              "link": "https://tech.huanqiu.com/article/4URroCBAVsm",
              "tags": [
                "算力",
                "融资"
              ],
              "source": "环球网",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta AI 智能体 Muse 登陆 Windows",
              "summary": "Meta 已开始推出 AI 智能体 Muse 的 Windows 客户端，用户可从微软应用商店下载，支持 x64 和 ARM64 两种架构，是完整原生应用而非 PWA。用户可选择授予 PC 操作权限但非强制，此前 Muse 已推出 Mac 版，超 1000 万人创建了 Muse 智能体。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020jnr",
              "tags": [
                "智能体"
              ],
              "source": "新浪财经",
              "time": "12月16日"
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
              "title": "阿里发布世界模型 HappyOyster 1.5",
              "summary": "阿里巴巴发布实时视频生成世界模型 HappyOyster 1.5（快乐生蚝 1.5），支持文字、图像和语音输入，可连续实时生成超过 3 分钟的 720p 视频，声音画面同步生成。新版新增文本指令实时控制能力，用户可边看生成边输入文字改变角色、动作或剧情，指令响应最快 1 秒。",
              "link": "https://stcn.com/article/detail/4382148.html",
              "tags": [
                "世界模型",
                "视频生成"
              ],
              "source": "证券时报",
              "time": "12月15日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "梁汝波：字节视频生成 Token 消耗仅占 1.4%",
              "summary": "字节跳动 CEO 梁汝波谈视频生成模型算力时表示，视频生成的 Token 效率更高，因为视频是一次生成、多次消费，无需重复生成，相关推理 Token 消耗仅占字节总量的 1.4%，并复用旧芯片。这一表态回应了外界对 AI 视频生成高算力消耗的担忧。",
              "link": "https://ishare.ifeng.com/c/s/8ytlsQcvkaM",
              "tags": [
                "算力",
                "视频生成"
              ],
              "source": "凤凰网",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 一天两次服务中断，12 月已现 6 次异常",
              "summary": "据界面新闻，DeepSeek 自 12 月以来已出现 6 次服务异常，其中两次发生在 12月15日。当天下午网页服务部分中断约 15 分钟，晚间 DeepSeek V4 Pro 的 API 服务也出现约 8 分钟的部分中断。频繁服务波动引发外界对其服务稳定性的关注。",
              "link": "https://news.china.com/socialgd/10000169/20261216/50047689.html",
              "tags": [
                "服务稳定性"
              ],
              "source": "中华网",
              "time": "12月15日"
            },
            {
              "title": "Unsloth 量化 DeepSeek V4.1 Flash-1214",
              "summary": "开源社区 Unsloth 成功量化 DeepSeek V4.1-Flash-1214 模型，64GB 内存以上的配置即可部署。这一量化成果进一步降低了大模型在本地消费级硬件上的运行门槛，延续了 DeepSeek 模型在开源社区的生态热度。",
              "link": "https://www.ithome.com/1/042/195.htm",
              "tags": [
                "模型量化",
                "开源"
              ],
              "source": "IT之家",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯混元上线 Hy3D 3.6 flash，20 秒生成 3D 模型",
              "summary": "腾讯混元上线 Hy3D 3.6 flash，按腾讯公布数据，新模型生成 3D 几何模型仅需 20 秒、生成纹理需 60 秒，生成耗时不到原版三分之一。与 Hy3D 3.6 相比，用单张或多张图片生成几何模型时调用成本可节省 60%，开发者可在腾讯云 TokenHub 等平台使用。",
              "link": "https://news.mydrivers.com/1/1173/1173538.htm",
              "tags": [
                "3D生成"
              ],
              "source": "快科技",
              "time": "12月15日"
            },
            {
              "title": "近 50 款 AI 创作工具接入腾讯 WorkBuddy",
              "summary": "腾讯 WorkBuddy 已接入近 50 款 AI 创作工具，号称一个工作台走完创作全链路。此前 WorkBuddy 由 CodeBuddy 更名而来，5.0 版同步开放体验，进一步向「AI 研发工作台 + 创作工具生态」方向扩展。",
              "link": "https://36kr.com/newsflashes/4112983795287811",
              "tags": [
                "AI编程",
                "生态"
              ],
              "source": "36氪",
              "time": "12月15日"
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
              "title": "问界新 M7 上市，全系标配华为乾崑智驾 ADS 5",
              "summary": "问界新 M7 于 12月15日正式上市，定位家庭出行旗舰，提供五座和六座布局，增程版 28.98 万元起、纯电版 30.98 万元起。新车全系标配华为乾崑智驾 ADS 5 系统，Ultra 版配备 4 颗激光雷达，面向更高等级自动驾驶做好准备。",
              "link": "https://auto.ifeng.com/c/8ysXADg94MR",
              "tags": [
                "自动驾驶"
              ],
              "source": "凤凰网",
              "time": "12月15日"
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
                  "title": "苹果推送 iOS 27.4 Beta，Safari 支持以图搜图",
                  "summary": "苹果向开发者推送 iOS 27.4 Beta 1，Safari 新增图片搜索功能，用户可拍照或上传图片调用默认搜索引擎获取结果；Siri AI 扩大语音自定义支持范围，iPhone Duo 的「沙丘」壁纸新增动态显示。苹果还在为 Apple Music 和 App Store 测试对话式 AI 搜索。",
                  "link": "https://tech.ifeng.com/c/8yte1oLCzHW",
                  "tags": [
                    "系统更新",
                    "AI搜索"
                  ],
                  "source": "凤凰网",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软 Copilot 周活用户突破 8000 万",
                  "summary": "据彭博社报道，微软 AI 助手 Copilot 的每周活跃商业用户已超过 8000 万，是去年同期的两倍多。这一数据反映企业客户对 AI 助手的采用持续加速，Copilot 在办公与生产力场景的渗透率进一步提升。",
                  "link": "https://www.jiemian.com/article/15451733.html",
                  "tags": [
                    "AI助手"
                  ],
                  "source": "界面新闻",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "爱诗科技",
              "news": [
                {
                  "title": "爱诗科技推出 PixVerse V7，单次生成 60 秒有声视频",
                  "summary": "爱诗科技发布视频生成模型 PixVerse V7，已在 API 开放平台上线。新开放的长镜头测试模式支持一次生成最长 60 秒的连续音视频，创作者可按 0.1 秒精度安排切镜、人物动作、对白和音乐节奏，生成一段 30 秒 480p 视频约需 100 秒。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1644983660/620c756c02001z3nz",
                  "tags": [
                    "视频生成"
                  ],
                  "source": "新浪财经",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "阿卡夏",
              "news": [
                {
                  "title": "阿卡夏推出叽哩 AI 与白泽 AI 两款视频工具",
                  "summary": "阿卡夏科技展示两款视频创作工具：网页版和 PC 端的叽哩 AI 用来剪辑已有素材，手机端的白泽 AI 从选题写稿开始帮创作者拍口播视频。用户把直播回放交给叽哩 AI，可用自然语言让它挑出重点片段并重组成多条短视频，还能模拟评论区反馈。",
                  "link": "https://www.tmtpost.com/nictation/8241413.html",
                  "tags": [
                    "视频创作"
                  ],
                  "source": "钛媒体",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "元力星星",
              "news": [
                {
                  "title": "Soul、华为云、元汐联合发布 AI 陪伴设备「元力星星」",
                  "summary": "Soul、华为云和元汐联合发布一套 AI 硬件解决方案，首款产品「元力星星」是带 1.73 英寸圆形 AMOLED 屏的 AI 陪伴设备，可吸在手机背面或放底座当桌宠。用户可自定义角色外形、性格与声音，语音交互由 Soul 的 Loxinity 模型提供，华为云负责云端基础设施。",
                  "link": "https://www.huaweicloud.com/news/2026/20261215104146222.html",
                  "tags": [
                    "AI硬件"
                  ],
                  "source": "华为云",
                  "time": "12月15日"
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
              "title": "至简动力",
              "news": [
                {
                  "title": "至简动力发布轮式双臂机器人 iX",
                  "summary": "至简动力发布轮式双臂机器人 iX，与杭叉集团已建成一条超市前置仓分拣线，机器人能从混装商品中抓取、扫码并按订单分拣，无需为每种商品单独建模。单台机器人每小时最多分拣 450 件商品、准确率超 98%，全身 24 个主动自由度，两块电池可热插拔。",
                  "link": "https://www.vrtuoluo.cn/546739.html",
                  "tags": [
                    "人形机器人",
                    "分拣"
                  ],
                  "source": "VR陀螺",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "正行创新",
              "news": [
                {
                  "title": "正行创新开源具身模型 Lento 1.0",
                  "summary": "正行创新开源具身模型 Lento 1.0，实现真机端到端闭环决策，时延降至 0.89 秒，比 GPT-6 Astra 快 12.5 倍。该模型主打亚秒级闭环决策能力，为机器人真机部署提供了国产开源方案。",
                  "link": "http://finance.sina.com.cn/stock/t/2026-12-15/doc-inkeermt2135640.shtml",
                  "tags": [
                    "具身智能",
                    "开源"
                  ],
                  "source": "新浪财经",
                  "time": "12月15日"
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
              "title": "悉智科技",
              "news": [
                {
                  "title": "悉智科技完成近 1.5 亿元 A+ 轮融资",
                  "summary": "宽禁带电力电子零部件供应商悉智科技完成近 1.5 亿元 A+ 轮融资，由中微公司旗下智微基金领投，和利资本、广汽资本、老股东芯禾资本跟投。本轮资金将主要用于发展算力电源业务，氮化镓功率模块向 AI 场景迁移。",
                  "link": "https://www.donews.com/news/detail/8/6800276.html",
                  "tags": [
                    "算力电源",
                    "融资"
                  ],
                  "source": "DoNews",
                  "time": "12月15日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "Epic COO",
              "news": [
                {
                  "title": "Epic COO：AI 几个月内就能做出类 GTA 6 游戏",
                  "summary": "Epic Games 首席运营官丹尼尔·沃格尔表示，AI 只需几个月就能打造出类似《GTA 6》的游戏，并认为《GTA》由诸多可拆解的功能构成，没有一项功能是 AI 遥不可及的。他强调游戏开发中偏机械性的工作将变得简单高效，这一言论引发玩家群体热议。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028020020jhh",
                  "tags": [
                    "AI游戏"
                  ],
                  "source": "新浪财经",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "Cloudflare CEO",
              "news": [
                {
                  "title": "Cloudflare CEO：AI 找出老漏洞，银行每天都像应对千年虫",
                  "summary": "Cloudflare 联合创始人兼 CEO 马修·普林斯表示，AI 不断发现软件中的老漏洞，银行几乎每天都要处理新发现的安全问题，处境「每天都像在应对千年虫」。他预计接下来两年互联网还会频繁出现状况，准备不足的企业可能遭遇严重数据泄露。",
                  "link": "https://sina.cn/news/detail/5376407708109329.html",
                  "tags": [
                    "AI安全",
                    "网络安全"
                  ],
                  "source": "新浪",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "韦氏词典",
              "news": [
                {
                  "title": "韦氏词典年度词汇 agency，折射 AI 焦虑",
                  "summary": "美国韦氏词典宣布「agency」（能动性、自主权）当选 2026 年度词汇。词典方表示，这个词既表达了人类对将能动性让渡给 AI 的恐惧，也体现夺回控制权的决心——如今自主能动性已不再是人类独有，机器同样具备。",
                  "link": "http://www.xinhuanet.com/20261215/3d690d07230244f28c4ef2a8e739dc65/c.html",
                  "tags": [
                    "AI与社会"
                  ],
                  "source": "新华网",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "AI版权",
              "news": [
                {
                  "title": "《我爱我家》AI 续集被指侵权，已下架",
                  "summary": "B 站 UP 主「吐嚎影院」用生成式 AI 续写的《我爱我家》第 121 至 123 集及衍生视频，被著作权方中国国际文化艺术中心指称侵犯改编权、信息网络传播权并构成不正当竞争。12月14日版权方发布维权声明要求下架，作者随后致歉并删除相关内容。",
                  "link": "http://finance.sina.com.cn/tech/digi/2026-12-15/doc-inkefsxn1515763.shtml",
                  "tags": [
                    "AI版权"
                  ],
                  "source": "新浪科技",
                  "time": "12月14日"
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
          "date": "2026-12-15",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "84.6T tokens",
              "change": "↑17%"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "22.6T tokens",
              "change": "↑999%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "13.5T tokens",
              "change": "—"
            },
            {
              "model": "DeepSeek V4.1 Flash 1214 (deepseek)",
              "score": "12.4T tokens",
              "change": "—"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12.4T tokens",
              "change": "↓3%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "10.9T tokens",
              "change": "↑7%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.62T tokens",
              "change": "↑11%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "7.53T tokens",
              "change": "↑27%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "6.89T tokens",
              "change": "↓14%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.01T tokens",
              "change": "↓9%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.71T tokens",
              "change": "↑22%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.45T tokens",
              "change": "↓25%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.43T tokens",
              "change": "—"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.4T tokens",
              "change": "↑10%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.36T tokens",
              "change": "↓5%"
            },
            {
              "model": "Amazon Ergo (amazon)",
              "score": "3.15T tokens",
              "change": "—"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "3.13T tokens",
              "change": "↑11%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "2.81T tokens",
              "change": "↓17%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.65T tokens",
              "change": "↑1%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "2.55T tokens",
              "change": "↓27%"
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
