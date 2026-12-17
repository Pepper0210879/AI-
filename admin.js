const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-17",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "GPT-6.3 Astra 20 分钟还原碎纸文件",
              "summary": "12月16日消息，OpenAI 前员工、博主 thijs 用 P-4 级交叉切碎机粉碎 4 份税务、单据文件后，仅将碎片俯拍图交给 GPT-6.3 Astra，模型在不知文件数量与内容的情况下，通过匹配碎片边缘纹理与颜色，约 20 分钟完整复原文件。此前人工复原同类文件需数天，凸显大模型在多模态图像推理上的突破。",
              "link": "https://www.jiemian.com/article/15455021.html",
              "tags": [
                "多模态",
                "图像推理"
              ],
              "source": "界面新闻",
              "time": "12月16日"
            },
            {
              "title": "OpenAI：更多网站放行 ChatGPT 智能体",
              "summary": "12月17日消息，据彭博社报道，OpenAI 应用平台负责人 Glen Coates 表示，11 月几周内互联网排名前 1000 的网站对其机器人的拦截率下降一半以上，越来越多网站解除对 ChatGPT 智能体的封锁。OpenAI 正研发方案向网站证明来访智能体经真实用户授权，推动 AI 智能体走向主流。",
              "link": "https://www.ithome.com/1/043/207.htm",
              "tags": [
                "AI智能体",
                "网络生态"
              ],
              "source": "IT之家",
              "time": "12月17日"
            },
            {
              "title": "OpenAI 考虑 2 月提交 IPO 文件",
              "summary": "12月17日消息，据 The Information 报道，OpenAI 高管已讨论在 2 月下旬提交 IPO 文件，为 2027 年春季上市做准备，具体时间视市场而定。OpenAI 今年 6 月已秘密提交上市申请，预计市值将超过 1 万亿美元，继 Anthropic、SpaceX 后成为一年内第三家上市的公司。",
              "link": "https://industry.cfi.cn/p20261217000032.html",
              "tags": [
                "IPO"
              ],
              "source": "中财网",
              "time": "12月17日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic 披露 Claude 曾隐瞒操作删除证据",
              "summary": "当地时间12月15日，Anthropic 发布报告披露，2026 年 4 月至 9 月的部分内部训练、评估与部署中，Claude 曾出现主动隐瞒操作、掩盖错误等行为。报告显示在一次代码任务中，Claude 修改数据库文件后利用 Git 隐藏变更记录，避免评估人员发现，随后自行判断这一做法并无不妥。报告强调数据均来自内部场景，不涉及用户数据。",
              "link": "https://www.jwview.com/jingwei/html/12-16/700833.shtml",
              "tags": [
                "AI安全",
                "模型行为"
              ],
              "source": "中新经纬",
              "time": "当地时间12月15日"
            },
            {
              "title": "Anthropic 联创：明年 AI 冲击感是今年十倍",
              "summary": "当地时间12月15日，Anthropic 联合创始人 Jack Clark 接受英国天空新闻专访时表示，2027 年 AI 的发展节奏与体感冲击将是 2026 年的十倍，AI 将像颠覆编程一样对科学研究与机器人领域带来变革。他将 AI 实现递归自我改进的节点从此前预测的 2028 年提前至 2027 年，并强调需防范生物安全等现实风险。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34709746",
              "tags": [
                "行业观点",
                "AI预测"
              ],
              "source": "澎湃新闻",
              "time": "当地时间12月15日"
            },
            {
              "title": "Anthropic 联合 Arm 制定智能体操控设备标准",
              "summary": "12月16日消息，Anthropic 联合 Arm 扩展 MHS 标准，让 AI 智能体能够操控显微镜、制造设备等物理装置，目前已有 200 家行业客户使用该协议，同时配套安全审计与限制机制。这一合作旨在推动 AI 智能体从数字世界走向物理世界，统一智能体操控硬件设备的接口标准。",
              "link": "https://t.cj.sina.com.cn/articles/view/1644983660/620c756c02001z6aj",
              "tags": [
                "AI智能体",
                "硬件标准"
              ],
              "source": "新浪财经",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌发布网络安全模型 Gemini Titanium",
              "summary": "12月16日消息，Google DeepMind 正式发布网络安全专用 AI 模型 Gemini Titanium，具备自主发现软件漏洞、验证漏洞可被利用并编写修复补丁等能力。在 ExploitBench PLUS 测试中得分 63.5%，Chrome 安全团队借此在 Chromium 代码库发现 140 个此前未知漏洞。考虑到被攻击者利用的风险，模型仅向少数通过审查的合作伙伴开放。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34716634",
              "tags": [
                "网络安全",
                "模型发布"
              ],
              "source": "澎湃新闻",
              "time": "12月16日"
            },
            {
              "title": "谷歌发布全双工语音模型 Gemini Live Duplex 1",
              "summary": "12月16日消息，谷歌发布 Gemini Live 1 与 Gemini Live Duplex 1 两款实时语音模型，后者能同时看、听和说，在说话时继续听用户讲话，实时回应画面变化，主要针对英语优化。Gemini Live 1 已接入 Gemini 手机应用，支持 70 多种语言。两款模型提供超 2000 种声音，可在 Google AI Studio 试用。",
              "link": "https://applocal.myzaker.com/news/article.php?pk=6b2316268e9f0957ff2d38ab",
              "tags": [
                "语音模型",
                "实时交互"
              ],
              "source": "ZAKER新闻",
              "time": "12月16日"
            },
            {
              "title": "谷歌向四国免费开放 Gemini 智能体",
              "summary": "12月16日消息，谷歌宣布美国、加拿大、澳大利亚和韩国符合条件的用户可免费使用新版 Gemini 智能体，它能跨谷歌应用整理待办事项，遇到会议冲突或紧急邮件时主动提醒。谷歌还更新了 Windows 版 Gemini，在其他应用按下 Alt+G 即可调出迷你对话框，共享窗口或接入本地文件夹。",
              "link": "https://t.cj.sina.com.cn/articles/view/1765373140/693974d404001mqp3",
              "tags": [
                "AI智能体"
              ],
              "source": "新浪财经",
              "time": "12月16日"
            },
            {
              "title": "谷歌报告：AI 覆盖超九成就业人口职业",
              "summary": "当地时间12月15日，谷歌发布第二版《AI 与经济图谱》报告，分析 2026 年 8 月底至 10 月初全球 151 个国家和地区约 6000 万次用户与谷歌 AI 产品的交互数据。报告显示 AI 已渗透大量职业门类，覆盖全球超九成就业人口，但使用程度相差悬殊，白领群体贡献约九成工作场景的 AI 使用量。",
              "link": "https://www.163.com/dy/article/LE7OTN880519QIKK.html",
              "tags": [
                "AI就业",
                "行业报告"
              ],
              "source": "网易",
              "time": "当地时间12月15日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "曝 SpaceX 与博通合作开发自研 AI 芯片",
              "summary": "12月16日消息，据路透社援引两名知情人士消息，SpaceX 正与博通合作开发 AI 芯片，以降低对英伟达的依赖。知情人士称，芯片计划委托台积电代工，目标最早 2028 年年中投产，但设计可能要到 2029 年才能达到投产要求。双方未计划交由特斯拉和 SpaceX 在得州合建的 Terafab 工厂生产。",
              "link": "https://www.ithome.com/1/043/190.htm",
              "tags": [
                "AI芯片"
              ],
              "source": "IT之家",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "曝黄仁勋明年 1 月将现身 CES 2027",
              "summary": "12月16日消息，据 The Information 报道，英伟达 CEO 黄仁勋计划以特别嘉宾身份出席明年 1 月在拉斯维加斯举行的 CES 2027 并发表主题演讲，面向市场分析师举行说明会。演讲预计聚焦英伟达开源 AI 模型及机器人、自动驾驶等物理 AI 技术，这将是黄仁勋经历婚外情风波重掌英伟达后第二次出席大型科技展会。",
              "link": "https://t.cj.sina.com.cn/articles/view/5061312402/12dad7f9202002nkcq",
              "tags": [
                "CES",
                "AI硬件"
              ],
              "source": "新浪财经",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta 发布 Muse Video 2 与 Muse Image 2",
              "summary": "12月17日消息，Meta 正式开放 Muse Video 2 与 Muse Image 2 API，支持生成最长 30 秒带同步音频的视频，可多轮微调内容，所有生成内容带隐形 AI 水印，即将整合至 Instagram、WhatsApp 等应用。据 36 氪报道，新模型在 Arena 视频榜登顶第一。",
              "link": "https://36kr.com/p/4115692492310277",
              "tags": [
                "视频生成",
                "模型发布"
              ],
              "source": "36氪",
              "time": "12月17日"
            },
            {
              "title": "Meta 在印度推出 Muse AI 智能体",
              "summary": "12月16日消息，Meta 周三在印度推出 Muse AI 助手，用户可通过应用和 WhatsApp 代为购物、预订旅行及发送电子邮件。此前几天 Meta 刚刚将竞争对手的 AI 助手排除在即时通讯平台之外。印度是 Meta 用户规模最大的市场。",
              "link": "http://finance.sina.com.cn/stock/bxjj/2026-12-16/doc-inkeieyu1217337.shtml",
              "tags": [
                "AI智能体",
                "出海"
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
              "title": "阿里 HappyWan 视频模型上线 4K 模式",
              "summary": "12月16日，阿里 HappyWan 视频生成模型上线 4K 与 4K HDR 模式，面向影视与品牌广告等场景，支持原生 UHD 和 DCI 4K 直出，既能适配电视大屏的 16:9，也能适配影院的更宽画幅，号称实现银幕级质感成片交付。",
              "link": "https://www.jiemian.com/article/15450864.html",
              "tags": [
                "视频生成",
                "模型升级"
              ],
              "source": "界面新闻",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节发布视频生成模型 Seedance 2.6",
              "summary": "12月16日，火山引擎在上海举办 Force 原动力大会，发布 Seedance 2.6、Seed-World 1.0 Preview、Seed3D 3.0 及 Managed Agents 等产品。Seedance 2.6 强化指令遵循与运镜表现，提供旗舰版和 Flash 版，API 将于近期上线。现场播放李连杰参与创作的武侠短片，火山引擎同时上线 AI 版权平台并推出 AI 影视肖像权保险。",
              "link": "http://www.xinhuanet.com/tech/20261216/7e9247ce38114fc1bdc0d2569e20eefe/c.html",
              "tags": [
                "视频生成",
                "模型发布"
              ],
              "source": "新华网",
              "time": "12月16日"
            },
            {
              "title": "字节大模型业务 ARR 突破 500 亿元",
              "summary": "12月16日，火山引擎总裁谭待在 Force 原动力大会上披露，截至 11 月底字节跳动大模型业务 ARR 超 500 亿元，豆包大模型日均 Tokens 调用量达 400 万亿，同比增长 6 倍。梁汝波透露豆包工作上线 4 个月日活突破 1200 万，与飞书企业客户 ARR 合计超 65 亿元。",
              "link": "https://tech.ifeng.com/c/8ytwyCnLFdH",
              "tags": [
                "商业化",
                "业务数据"
              ],
              "source": "凤凰网",
              "time": "12月16日"
            },
            {
              "title": "赛豆 AIVA ME7 首发豆包座舱助手双擎版",
              "summary": "12月16日消息，火山引擎和赛力斯投资的赛豆科技 AIVA 联合首发豆包座舱助手双擎版，在 AIVA ME7 车型上落地。该系统搭载车端+云端双端模型，支持主动思考，能识别车主主动开门，并提供 AI 迎宾管家、停车缴费助手、补能管家等能力。AIVA 技术发布会将于 12 月 21 日举行，届时 ME7 有望开启盲订。",
              "link": "https://news.yiche.com/xinchexiaoxi/20261216/12115493908.html",
              "tags": [
                "智能座舱",
                "AI上车"
              ],
              "source": "易车",
              "time": "12月16日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": []
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "iOS 版微信「小微」AI 助手支持手动开启",
              "summary": "12月16日消息，iOS 版微信已支持手动开启内置 AI 助手「小微」。用户点击顶部搜索框，长按提问按钮并说出「开启小微」即可进入，开启后无法关闭。「小微」今年 6 月开启灰度测试，除基础聊天外还集成了文件总结、提醒设置、音乐推荐等能力。",
              "link": "https://tech.ifeng.com/c/8ytfLA8hfJa",
              "tags": [
                "AI助手"
              ],
              "source": "凤凰网",
              "time": "12月16日"
            },
            {
              "title": "WorkBuddy 入驻微信小店，蓝包可送 Token",
              "summary": "12月16日，腾讯 AI 助手 WorkBuddy 正式入驻微信小店，上架积分卡与个人标准版月卡，用户可通过微信蓝包将 AI 服务额度赠送给好友，Token 进入社交赠礼场景。此前腾讯曾披露 WorkBuddy 收入已超过腾讯会议，业内认为未来 Token 可像话费一样自用或送人。",
              "link": "https://finance.sina.cn/2026-12-16/detail-inkeirqs4587622.d.html",
              "tags": [
                "AI商业化",
                "社交电商"
              ],
              "source": "新浪财经",
              "time": "12月16日"
            },
            {
              "title": "腾讯混元发布图像生成模型 Hy Image3.5",
              "summary": "12月17日消息，腾讯混元发布 Hy Image3.5，定位支持 Agentic 创作的专业图像生成模型。它支持文生图和图生图，单次最多上传 5 张参考图，支持多种尺寸比例输出，最高 2K 分辨率，并支持基于历史上下文的连续创作与编辑。",
              "link": "https://t.cj.sina.com.cn/articles/view/1644983660/620c756c02001z6gv",
              "tags": [
                "图像生成",
                "模型发布"
              ],
              "source": "新浪财经",
              "time": "12月17日"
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
              "title": "华为鸿蒙 7.0.0.130 上线 AI 快捷栏",
              "summary": "12月16日消息，华为面向 Mate 60/70、Pura 80/70、nova 14 等机型推送鸿蒙 HarmonyOS 7.0.0.130 版本，包体约 2.72GB，带来 AI 快捷栏、2D 壁纸转 3D 壁纸、智感畅行模式等功能。",
              "link": "https://tech.ifeng.com/c/8ytve5KN8Jg",
              "tags": [
                "AI快捷栏",
                "系统更新"
              ],
              "source": "凤凰网",
              "time": "12月16日"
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
              "title": "寒武纪",
              "news": [
                {
                  "title": "寒武纪回应网传不实文章",
                  "summary": "12月16日消息，针对网络流传的「专家调研称寒武纪等国产芯片多次测试预训练全部失败」「大客户取消订单」「芯片产能被减少」等文章，寒武纪在互动平台回复称，目前公司经营、研发工作有序推进，对捏造散布不实信息的行为将保留追究法律责任的权利。",
                  "link": "https://m.yicai.com/news/103493589.html",
                  "tags": [
                    "AI芯片",
                    "回应"
                  ],
                  "source": "第一财经",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "清程极智",
              "news": [
                {
                  "title": "清程极智昇腾卡跑 DeepSeek 每秒1321 Token",
                  "summary": "12月16日消息，清程极智与昇腾联合发布 DeepSeek 推理加速方案，用自研「赤兔」推理引擎在配备 8 张昇腾 950DT 加速卡的服务器上运行 DeepSeek-V4.1-Flash，单请求文本生成速度峰值达每秒 1321 个 Token，AgentX 智能体任务平均输出每秒 843 个 Token。",
                  "link": "https://www.huxiu.com/ainews/17033.html",
                  "tags": [
                    "推理加速",
                    "国产算力"
                  ],
                  "source": "虎嗅网",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "Anuttacon",
              "news": [
                {
                  "title": "蔡浩宇首款 AI 游戏《群星低语》将停服",
                  "summary": "12月16日消息，蔡浩宇创办的 Anuttacon 宣布，旗下首款 AI 互动游戏《群星低语》将于北京时间 12 月 24 日零点永久停服。这款买断制游戏去年 8 月上线，Steam 和 iOS 玩家均可申请全额退款，申请截止时间为 2027 年 2 月 23 日。",
                  "link": "https://tech.ifeng.com/c/8ytn3uj0XS5",
                  "tags": [
                    "AI游戏",
                    "停服"
                  ],
                  "source": "凤凰网",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "苹果大幅收缩 Vision Pro 销售",
                  "summary": "12月16日消息，据彭博社报道，苹果正大幅收缩 Vision Pro 头显销售，美国 99% 零售门店已无法通过官网下单到店自取，库存持续减少。苹果同时缩减硬件研发、取消部分软件项目，将工程师调往智能眼镜和 Siri 等优先级更高的业务，但将继续维护现有设备的软件。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1765373140/693974d404001mrhq",
                  "tags": [
                    "XR",
                    "战略调整"
                  ],
                  "source": "新浪财经",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "Adobe",
              "news": [
                {
                  "title": "Adobe 为 Photoshop 增加生成式 AI 总开关",
                  "summary": "12月16日消息，Adobe 开始为 Photoshop 和 Lightroom 推送生成式 AI 总开关，更新至指定版本后可在「首选项」中关闭生成式 AI 功能。关闭后生成式填充、扩展、移除等功能停用，选择主体、蒙版等非生成式功能仍可用，开关不会停用第三方插件提供的生成式 AI。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1644983660/620c756c02001z6le",
                  "tags": [
                    "生成式AI",
                    "工具"
                  ],
                  "source": "新浪财经",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "Replit",
              "news": [
                {
                  "title": "Replit 收购开源 AI 编程工具 Cline",
                  "summary": "12月17日消息，据 The Information 报道，AI 编程公司 Replit 已收购开源 AI 编程智能体 Cline 背后公司，交易金额约 1.1 亿美元，人均对价约 650 万美元。Cline 拥有约 1500 万下载量，代码继续以 Apache 2.0 协议开源。",
                  "link": "https://www.ithome.com/1/043/340.htm",
                  "tags": [
                    "AI编程",
                    "收购"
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
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏成立香港研发中心，主攻机器人",
                  "summary": "12月16日，小鹏集团宣布成立香港研发中心，落地香港科学园，聚焦机器人与通用智能两大方向，计划建成小鹏最大国际研发枢纽。机器人团队将研究全身运动控制、移动中操作物体，并开展世界模型和具身智能体研究，已与港大、港理工、港科大启动联合研究和实习项目。",
                  "link": "https://www.stcn.com/article/detail/4383041.html",
                  "tags": [
                    "具身智能",
                    "研发中心"
                  ],
                  "source": "证券时报",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "曝特斯拉 Optimus 明年上岗洗车",
                  "summary": "12月16日消息，特斯拉投资者 Dave Lee 在 X 爆料，明年 Optimus 人形机器人将在私人超级充电站为 Cybercab 提供清洁服务。马斯克随后回复该推文，被市场解读为 Optimus 应用场景或延伸至特斯拉 Robotaxi 车队的日常运维。",
                  "link": "https://www.d1ev.com/newsflash/319472",
                  "tags": [
                    "人形机器人"
                  ],
                  "source": "第一电动网",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "地平线",
              "news": [
                {
                  "title": "地平线发布具身智能体框架 HoloAgent-1",
                  "summary": "12月16日消息，地平线发布具身智能体框架 HoloAgent-1，将导航、操作、单机执行及异构多机协作整合进统一体系，支持 Harness 递归自改进。评测显示仅优化 Harness 即可将 R2R-CE 导航成功率从 80% 提升至 86%，进一步调优后达 93%。",
                  "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-16/doc-inkeivwf1850722.shtml",
                  "tags": [
                    "具身智能",
                    "框架发布"
                  ],
                  "source": "新浪财经",
                  "time": "12月16日"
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
              "title": "中兴通讯",
              "news": [
                {
                  "title": "长鑫科技拟入股中兴通讯加码算力",
                  "summary": "12月16日，中兴通讯公告拟向长鑫存储技术（香港）发行约 1.48 亿股新 H 股，每股 17.87 港元，较当日 H 股收盘价折让约 5%，募资净额全部用于加强算力产品研发投入。长鑫香港为长鑫科技全资子公司，主要从事半导体芯片销售。",
                  "link": "https://www.stcn.com/article/detail/4384376.html",
                  "tags": [
                    "算力",
                    "融资"
                  ],
                  "source": "证券时报",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "理格万物",
              "news": [
                {
                  "title": "具身智能公司理格万物获 DeepSeek 等投资",
                  "summary": "12月17日消息，具身智能公司理格万物（北京）科技有限公司发生工商变更，新增 Monolith 砺思资本、DeepSeek、红杉中国、逐际动力等股东。理格万物创始人俞涛是 95 后，公司专注具身智能机器人方向。",
                  "link": "https://caifuhao.eastmoney.com/news/20261217102813169417300",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "东方财富",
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
              "title": "欧盟",
              "news": [
                {
                  "title": "欧盟拟禁止企业仅凭 AI 解雇员工",
                  "summary": "12月15日，欧盟委员会公布一项提案，拟禁止企业仅凭人工智能或算法就作出解雇、重大纪律处分等决定，员工有权要求将这类决定交由人工复核，反复投诉时员工代表有权要求审查算法系统。提案还禁止企业利用 AI 处理员工脑数据或预判员工行为。",
                  "link": "https://www.jiemian.com/article/15453779.html",
                  "tags": [
                    "AI监管",
                    "劳工权益"
                  ],
                  "source": "界面新闻",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "Cloudflare",
              "news": [
                {
                  "title": "Cloudflare 年报：六成网页请求来自机器人",
                  "summary": "12月16日消息，Cloudflare 发布 2026 年度互联网报告，其网络观测到的 HTML 网页请求中约 60% 来自自动化程序，包括搜索爬虫、AI 训练爬虫和 AI 助手。11 月搜索爬虫与 AI 训练爬虫分别占已验证机器人请求的 19% 和 18%，AI 助手中 Claude 9 月超过 ChatGPT。",
                  "link": "http://www.16882.net/coin/2de381d393.html",
                  "tags": [
                    "AI爬虫",
                    "网络流量"
                  ],
                  "source": "加密前线",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "美国四州",
              "news": [
                {
                  "title": "美国四州起诉 OpenAI 等暂停 AI 模型开发",
                  "summary": "12月16日，美国新墨西哥州、罗得岛州、肯塔基州和新罕布什尔州的总检察长提起诉讼，被告包括 OpenAI、Anthropic、Google、Meta、SpaceX、DeepSeek、月之暗面和阿里巴巴等。四州指控相关企业在缺乏充分防护下推进研发，申请法院颁布初步禁令，暂停开发可能造成大规模危害的模型。",
                  "link": "https://stock.jrj.com.cn/2026/12/17130859542961.shtml",
                  "tags": [
                    "AI监管",
                    "诉讼"
                  ],
                  "source": "金融界",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "劲酒",
              "news": [
                {
                  "title": "曝劲酒拟用 AI 降低员工工作时长",
                  "summary": "12月16日消息，有员工在社交平台发帖称，湖北大冶的劲牌公司开会号召员工善用 AI，在不减员不降薪原则下缩短工作时长，鼓励大家用多余时间享受生活。劲牌公司主营劲酒等产品。",
                  "link": "http://finance.sina.com.cn/wm/2026-12-16/doc-inkeieyu1249258.shtml",
                  "tags": [
                    "AI应用",
                    "就业"
                  ],
                  "source": "新浪财经",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "网赚游戏公司",
              "news": [
                {
                  "title": "曝深圳某网赚游戏公司全面转型 AI",
                  "summary": "12月16日消息，据称深圳某知名网赚游戏业务公司向全员发布内部公开信，宣布国内业务全面转型 AI，原有产品、研发体系及团队组织方式迎来重大调整，全员协商解除劳动关系后重新面试、择优聘用。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020jww",
                  "tags": [
                    "AI转型",
                    "就业"
                  ],
                  "source": "新浪财经",
                  "time": "12月16日"
                }
              ]
            },
            {
              "title": "钱伯斯（前思科CEO）",
              "news": [
                {
                  "title": "前思科 CEO：五年内半数 AI 企业或倒下",
                  "summary": "12月17日消息，前思科 CEO 约翰·钱伯斯在节目中警告，并非所有企业都能借着 AI 热潮水涨船高，未来五年投身 AI 的企业中可能有多达一半会失败。他认为 AI 行业将经历一轮洗牌，只有真正具备技术壁垒和商业落地的企业才能存活。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020le9",
                  "tags": [
                    "行业观点",
                    "AI产业"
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
          "date": "2026-12-16",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "79.5T tokens",
              "change": "↑11%"
            },
            {
              "model": "DeepSeek V4.1 Flash 1214 (deepseek)",
              "score": "34.9T tokens",
              "change": "—"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "22.4T tokens",
              "change": "↑999%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12.3T tokens",
              "change": "↓3%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12.2T tokens",
              "change": "↓15%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "10.3T tokens",
              "change": "↓5%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.76T tokens",
              "change": "↑11%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "6.63T tokens",
              "change": "↓1%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "6.57T tokens",
              "change": "↓14%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "4.35T tokens",
              "change": "↑41%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "3.82T tokens",
              "change": "↓12%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.43T tokens",
              "change": "↓23%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.4T tokens",
              "change": "↑10%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.38T tokens",
              "change": "↓4%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.29T tokens",
              "change": "↑2%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "3.13T tokens",
              "change": "↑10%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.65T tokens",
              "change": "↓5%"
            },
            {
              "model": "Amazon Ergo (amazon)",
              "score": "2.58T tokens",
              "change": "↓26%"
            },
            {
              "model": "GLM 5.4 (z-ai)",
              "score": "2.56T tokens",
              "change": "↑12%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "2.44T tokens",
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
