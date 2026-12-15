const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-15",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 推出 Skydive：语音操控 ChatGPT 操作 Mac",
              "summary": "OpenAI 在 Mac 版 ChatGPT 推出新功能 Skydive，用户可说或打字下达指令，让它打开应用、点击、输入，也能随时接手操作。Skydive 持续接收桌面实时视频，操作途中可见屏幕变化。据 OpenAI 测试，同样使用 GPT-6.1 Terra，在 OSWorld 2.1 中完成任务用时从约 11 分钟缩短至约 2 分钟。首批向全球 Business Premium 用户及欧洲经济区、英国和瑞士以外的 Pro 用户开放。",
              "link": "https://tech.ifeng.com/c/8yrorHhJkXK",
              "tags": [
                "桌面操作",
                "Agent"
              ],
              "source": "凤凰网",
              "time": "12月15日"
            },
            {
              "title": "OpenAI 整合 ChatGPT 聊天与 Work 工作模式",
              "summary": "OpenAI 将 ChatGPT 原有的聊天与 Work 工作模式整合到统一界面，自动适配推理等级，Plus、Pro 等套餐用户将率先体验。整合后 ChatGPT 与 Codex 共享使用额度，纯文字即时聊天仍保持不限量。",
              "link": "https://finance.sina.cn/stock/jdts/2026-12-15/detail-inkeermr4345561.d.html",
              "tags": [
                "产品更新"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "曝 ChatGPT 负责人离职 OpenAI 转投 Anthropic",
              "summary": "据量子位等媒体报道，OpenAI ChatGPT 产品负责人（产品「一号位」）离职，被曝转投竞争对手 Anthropic。作为 OpenAI 核心产品线的负责人，其去留引发外界对 OpenAI 与 Anthropic 之间人才竞争格局的关注。",
              "link": "https://iot.ofweek.com/2026-12/ART-132214-12005-30716466.html",
              "tags": [
                "人事变动"
              ],
              "source": "OFweek",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "阿莫代伊：Anthropic 尚无危险到不能发布的模型",
              "summary": "当地时间12月13日，Anthropic CEO 达里奥·阿莫代伊在接受 CBS《60分钟》采访时表示，公司目前没有认为危险性或不可预测性高到无法发布的模型。他不赞成用单一百分比衡量 AI 风险，认为开发者和行业应一步步评估模型能力与行为。采访播出 24 小时后，Anthropic 发布了未公开 Model 7 的评估报告。",
              "link": "http://finance.sina.com.cn/stock/hkstock/ggscyd/2026-12-14/doc-inkeannk4031969.shtml",
              "tags": [
                "AI安全"
              ],
              "source": "新浪财经",
              "time": "当地时间12月13日"
            },
            {
              "title": "Claude 新增个性化桌面小组件生成功能",
              "summary": "Anthropic 旗下 Claude 新增个性化小组件生成功能，可根据用户自然语言指令，为手机或平板主屏幕创建定期更新内容的小组件，安卓和苹果设备均可用。小组件每隔 15 至 60 分钟刷新一次，面向 Pro、Max 和 Ultra 用户开放测试。",
              "link": "https://www.ithome.com/1/041/875.htm",
              "tags": [
                "桌面小组件"
              ],
              "source": "IT之家",
              "time": "12月15日"
            },
            {
              "title": "Anthropic 调查近 50 万用户：安全与可及性为主要诉求",
              "summary": "Anthropic 公布一项覆盖 490074 名 Claude 及 Claude Code 用户的调查，询问 AI 对生活的影响及用户希望公司作出的改变。32% 受访者希望更安全地推进 AI 开发，27% 希望提高 AI 的可及性，成为最集中的两类诉求。调查也显示软件及信息技术从业者自述获益比例相对较低。",
              "link": "https://www.pingwest.com/w/320597",
              "tags": [
                "用户调研"
              ],
              "source": "品玩",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌 Gemini Live 挂断后仍可继续处理任务",
              "summary": "Google 宣布升级移动端 Gemini Live，用户可举起手机拍摄物品让 Gemini 整理清单到 Google 表格，即使挂断通话或锁屏，Gemini 也能继续处理并在完成后发通知。新版面向已提供服务地区的 Android 和 iOS 用户免费推送，覆盖 70 多种语言。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d02804001fnbe",
              "tags": [
                "语音助手"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "谷歌发布 Gemini Agent：能打电话买东西",
              "summary": "谷歌发布全新 AI 智能体 Gemini Agent，驻留专属标签页，打通 Gmail、日历、云端硬盘，可调研商品、下单、致电商家，还能锁屏后台干活。目前面向美国、加拿大、澳大利亚和韩国符合条件的用户免费开放，计划明年登陆更多市场。",
              "link": "https://www.ithome.com/1/041/827.htm",
              "tags": [
                "智能体"
              ],
              "source": "IT之家",
              "time": "12月15日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX Starbase 超算园区场地清理完成",
              "summary": "SpaceX 宣布 Starbase 超算园区场地清理完成，该园区规划投资超 240 亿美元，自建燃气发电、不依赖公共电网。这块曾被非法倾倒数十年的土地已清出约 817 吨废弃物，建成后预计提供 500 多个长期岗位。",
              "link": "https://www.donews.com/news/detail/8/6799978.html",
              "tags": [
                "算力基础设施"
              ],
              "source": "DoNews",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": []
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "英国 CMA 要求 Meta 向第三方 AI 开放 WhatsApp",
              "summary": "英国竞争与市场管理局（CMA）发布临时措施，要求 Meta 向第三方 AI 智能体开放 WhatsApp，理由是其可能滥用支配地位、阻止第三方人工智能助手通过 WhatsApp 与用户互动。此举被视为监管机构推动大平台 AI 开放互操作的最新动作。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020ico",
              "tags": [
                "监管"
              ],
              "source": "新浪财经",
              "time": "12月15日"
            },
            {
              "title": "曝 Meta 拟扫描 2000 万册图书训练 AI",
              "summary": "据美媒 Politico 当地时间14日报道，针对 Meta 的版权诉讼披露的内部文件显示，Meta 一度计划在数月内购入并扫描多达 2000 万册图书，用于训练 AI，该行动名为「Vellum 项目」。相关披露再度引发业界对训练数据版权来源的争议。",
              "link": "https://tech.ifeng.com/c/8yrr8Jt6Q07",
              "tags": [
                "版权",
                "AI训练"
              ],
              "source": "凤凰网",
              "time": "当地时间12月14日"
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
              "title": "阿里云百炼扩大 DeepSeek 模型闲时优惠",
              "summary": "阿里云宣布自北京时间12月18日零时起，调整百炼平台上四款 DeepSeek 模型的计费时段，忙时与闲时单价保持不变。调整后仅工作日 9-12 时、14-18 时按忙时计费，午间两小时、整个周末和法定节假日均按闲时计费，涉及 deepseek-v4.1-flash 等四款模型。",
              "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-14/doc-inkeawzz1692735.shtml",
              "tags": [
                "计费调整"
              ],
              "source": "新浪财经",
              "time": "12月14日"
            },
            {
              "title": "千问办公「应用」上线，首批上架 20 余款 SaaS",
              "summary": "千问办公客户端上线「应用」功能，首批接入美图设计室、得理法律 AI 等 20 余款软件，用户可在千问办公内直接操作这些软件的表单和看板。同日上线的千问办公生态开放平台还提供 Agent SDK，企业可将千问办公的对话和任务执行能力接入自有软件。",
              "link": "https://www.tmtpost.com/nictation/8239620.html",
              "tags": [
                "办公应用"
              ],
              "source": "钛媒体",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节发布 3D 生成大模型 Seed3D 3.0",
              "summary": "字节跳动发布新一代 3D 生成大模型 Seed3D 3.0，相比上一代在几何与纹理材质表现上更精细，支持最高 4K 几何分辨率和 8K 纹理分辨率。新模型针对实际工作流增强生成可控性，新增多视图参考生成和部件级精修能力，可单独调整模型中某个零件的形状与表面细节。",
              "link": "https://www.ithome.com/1/041/766.htm",
              "tags": [
                "3D生成"
              ],
              "source": "IT之家",
              "time": "12月14日"
            },
            {
              "title": "豆包手机助手下线系统级智能体服务",
              "summary": "豆包手机助手团队发布公告，因功能调整，于12月14日22时正式下线系统级智能体服务，包括图形界面智能体等功能，涉及努比亚 M153 和 NaviX Ultra 两款机型。两款手机上的豆包 App、语音助手仍可正常使用，已购用户可按机型申请随身 WiFi、会员等补偿。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34696133",
              "tags": [
                "智能体"
              ],
              "source": "澎湃新闻",
              "time": "12月14日"
            },
            {
              "title": "豆包工作上线 Seed 2.2 Preview 模型",
              "summary": "豆包工作宣布上线全新模型 Seed 2.2 Preview，新增音频输入能力，多模态理解能力进一步增强。新模型可更全面处理文本、图像与音频等多模态信息，面向豆包工作用户开放。",
              "link": "https://finance.sina.cn/7x24/2026-12-14/detail-inkeawzz1755669.d.html",
              "tags": [
                "多模态"
              ],
              "source": "新浪财经",
              "time": "12月14日"
            },
            {
              "title": "豆包海外版 Dola 接入 Lark 上线企业办公",
              "summary": "豆包工作宣布海外版 Dola 上线企业办公功能，面向中国大陆和美国以外的 200 多个国家和地区。企业用户可直接在 Lark 中使用，也可用 Lark 账号登录 Dola 独立应用，开会时可将发言实时转文字并同步翻译，首批支持中、英、日、韩等十余种语言。",
              "link": "https://m.nbd.com.cn/articles/2026-12-14/4677772.html",
              "tags": [
                "海外办公"
              ],
              "source": "每日经济新闻",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "DeepSeek",
          "news": [
            {
              "title": "DeepSeek 发布 V4.1 Flash-1214，昇腾参与联合训练",
              "summary": "12月14日，DeepSeek 发布 V4.1 Flash-1214 版本，由英伟达 GPU 和华为昇腾 950DT 联合训练，网页端、App 和 API 已同步切换到新版，API 调用方式和价格不变。新模型重点强化 Agent 能力，接入 DeepSeek Harness、Codex 等框架后，可读取屏幕、操作电脑、并行调用工具完成多步骤复杂任务。",
              "link": "https://www.yicai.com/news/103481871.html",
              "tags": [
                "模型发布",
                "Agent"
              ],
              "source": "第一财经",
              "time": "12月14日"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "微信上线方言转文字，覆盖 171 个城市",
              "summary": "微信推出「可方言转文字」新能力，长辈用最熟悉的方言发语音，也可一键转成文字。目前支持西南官话、闽方言、湘方言、粤方言、客家官话等 14 类方言，覆盖浙江、安徽、福建等 24 个省级行政区内的 171 个城市或地区，并仍在持续迭代。",
              "link": "https://m.thepaper.cn/newsDetail_forward_34695344",
              "tags": [
                "语音识别"
              ],
              "source": "澎湃新闻",
              "time": "12月14日"
            },
            {
              "title": "腾讯混元发布语音识别模型 Hy ASR 3.0",
              "summary": "腾讯混元发布语音识别模型 Hy ASR 3.0，支持官话、粤语、闽语、吴语等 9 大汉语方言区的方言识别。新模型可根据上下文语境辨词，如结合后文解释区分「白鹿」与「白鹭」，并灰度开放两档热词增强选项，减少人名、产品型号等特定词汇的漏识别。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020hrg",
              "tags": [
                "语音识别"
              ],
              "source": "新浪财经",
              "time": "12月14日"
            },
            {
              "title": "腾讯 CodeBuddy 更名 WorkBuddy Code 并推 5.0",
              "summary": "腾讯云宣布旗下 AI 编程工具 CodeBuddy 于12月15日更名为 WorkBuddy Code，并同步推出 5.0 版。新版升级 AI 研发工作台，改进长任务执行的稳定性、人机协作和自动化验证功能，产品团队将于 15 日 19 时直播演示用新版从零搭建小应用。",
              "link": "https://www.techweb.com.cn/it/2026-12-14/2981321.shtml",
              "tags": [
                "AI编程"
              ],
              "source": "TechWeb",
              "time": "12月14日"
            },
            {
              "title": "腾讯 WorkBuddy 开放平台上线应用分享能力",
              "summary": "腾讯 WorkBuddy 开放平台上线第三方应用分享能力，支持 Windows、macOS、iOS、Android 和鸿蒙系统。用户可将第三方应用的内容分享进 AI 会话，让文件和网页直接进入对话，进一步丰富 WorkBuddy 的应用生态。",
              "link": "http://www.xinhuanet.com/tech/20261214/b0c3fcff58784b048b84b7a231314271/c.html",
              "tags": [
                "开放平台"
              ],
              "source": "新华网",
              "time": "12月14日"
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
              "title": "DeepSeek 携手华为开发评测集，昇腾效率暴涨 3.57 倍",
              "summary": "据深度求索（DeepSeek）12月14日公告，公司首次明确在英伟达和华为加速卡上联合训练 DeepSeek-V4.1-Flash-1214 模型，并携手华为开发评测集。相关测试显示，昇腾平台在评测集上的效率暴涨 3.57 倍，进一步验证国产算力在大模型训练中的可用性。",
              "link": "https://www.ithome.com/1/041/933.htm",
              "tags": [
                "昇腾",
                "算力"
              ],
              "source": "IT之家",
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
                  "title": "苹果 Apple 智能正式登陆中国，Siri 接入阿里千问",
                  "summary": "12月15日，苹果正式推送 iOS 27.3、iPadOS 27.3 和 macOS 27.3 系统更新，面向中国用户开放首批 Apple 智能功能，包括实时翻译、写作工具、视觉智能、照片消除等。苹果同时宣布与阿里巴巴达成合作，在 Siri、写作工具及视觉智能中集成千问，用户可通过千问账户或 Apple 登录使用。本次更新暂不包含 Siri AI 等下一代功能。",
                  "link": "https://www.ithome.com/1/041/820.htm",
                  "tags": [
                    "端侧AI"
                  ],
                  "source": "IT之家",
                  "time": "12月15日"
                },
                {
                  "title": "苹果 CEO 特努斯：否认苹果在 AI 领域被动",
                  "summary": "苹果 CEO 特努斯在柏林受访时透露，自己每天多次用 Siri AI 查找手机内容，还靠它解决了酒店咖啡机操作难题。他强调苹果并非 AI 被动者，作为产品公司更聚焦 AI 应用与体验，同时坦言 AI 可被用于查找软件漏洞，因此高度重视用户隐私安全。",
                  "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020hw9",
                  "tags": [
                    "AI战略"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "快手",
              "news": [
                {
                  "title": "可灵发布 Kling 4.5 Preview，单次可生成 45 秒视频",
                  "summary": "快手旗下可灵 AI 发布新一代视频生成模型 Kling 4.5 Preview，面向会员开放体验并向部分企业客户及开发者开放 API。新模型单次最长可生成 45 秒视频，支持输入长达 16000 Token 提示词，新增「样片模式」可先生成 480p 验证创意再生成 1080p 正片，并支持法语、泰语等 18 种语言及多种方言口音。",
                  "link": "https://www.ithome.com/1/041/808.htm",
                  "tags": [
                    "视频生成"
                  ],
                  "source": "IT之家",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "商汤",
              "news": [
                {
                  "title": "商汤发布 SenseNova 6.9 Flash 多模态模型",
                  "summary": "商汤推出多模态模型日日新 SenseNova 6.9 Flash，其 Code2Video 功能可让用户仅描述故事，模型即安排脚本与运镜、用代码生成动画画面，并支持逐镜头修改。商汤视频创作平台 Seko 已接入该模型，内测中的 3D 导演台可把剧本动作描述转为三维白模动画。",
                  "link": "https://post.smzdm.com/p/ae6oo87k/",
                  "tags": [
                    "多模态",
                    "视频生成"
                  ],
                  "source": "什么值得买",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "美团",
              "news": [
                {
                  "title": "美团 Tabbit 浏览器定名「页问」接入 Codex CLI",
                  "summary": "美团旗下 Tabbit 浏览器发布 2.0 版，正式启用中文名「页问」。新版加入基于 Codex CLI 的本地任务模式，用户可指定电脑里的一个文件夹作为工作目录，让 AI 处理本地文件，例如把直播回放按商品编号剪辑成视频。文件修改限定在用户授权目录内，先向专业版会员开放。",
                  "link": "https://finance.sina.cn/stock/jdts/2026-12-15/detail-inkeermr4428272.d.html",
                  "tags": [
                    "浏览器",
                    "Agent"
                  ],
                  "source": "新浪财经",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软医疗 AI 语音模型成本暴降 83%",
                  "summary": "微软宣布医疗领域调优版 MAI Transcribe 已在全球 Dragon Copilot 中承担 100% 医患对话转录任务，每月处理超 1000 万次临床就诊场景，支持 59 种语言。相比此前方案，其成本暴降 83%、术语准确度飙升 20%，在多项公开医疗语音基准测试中取得领先。",
                  "link": "https://stock.10jqka.com.cn/usstock/20261215/c682874976.shtml",
                  "tags": [
                    "医疗AI",
                    "语音"
                  ],
                  "source": "同花顺",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "海光",
              "news": [
                {
                  "title": "海光发布新一代 DCU 深算四号，已送样",
                  "summary": "海光信息发布自主研发的新一代深度计算处理器（DCU）产品「深算四号（DCU-4G）」，目前处于客户送样及生态适配阶段。该产品面向大规模参数的模型训练及高并发云端推理场景，是国产 AI 算力芯片的重要进展。",
                  "link": "https://wap.cj.sina.cn/7x24/5278638",
                  "tags": [
                    "AI芯片"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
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
                  "title": "特斯拉 FSD 订阅地区名单新增中国",
                  "summary": "12月14日，特斯拉官网显示，特斯拉 FSD（完全自动驾驶）监督版已开放订阅的地区名单中已包含中国。不过目前特斯拉中国官网尚未出现相关订阅页面，特斯拉中国官方客服回应称国内暂未收到相关通知，若有新政策发布会另行通知。",
                  "link": "https://www.ithome.com/1/041/548.htm",
                  "tags": [
                    "自动驾驶"
                  ],
                  "source": "IT之家",
                  "time": "12月14日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "法拉第未来",
              "news": [
                {
                  "title": "法拉第未来退出整车制造，转向机器人 AI",
                  "summary": "法拉第未来宣布董事会已批准整体出售汽车业务及相关资产的计划，退出整车制造，拟出售 FF 91、FX Super One 相关技术平台、生产设施及 600 多项知识产权。创始人贾跃亭在投资者周报中称辜负了投资人信任，公司接下来将聚焦机器人产业链的 AI 技术、AI 视舱应用和物理 AI 投资。",
                  "link": "https://auto.gasgoo.com/news/202612/14I70480974C601.shtml",
                  "tags": [
                    "具身智能"
                  ],
                  "source": "盖世汽车",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "北京亦庄",
              "news": [
                {
                  "title": "北京亦庄人形机器人半马启动报名",
                  "summary": "2027 北京亦庄人形机器人半程马拉松于 12月14日启动报名，比赛定于明年 4月18日举行。竞速组要求机器人自己完成感知、决策和执行，赛队不能遥控、不能中途更换备用机器人，须由同一台机器人跑完 21.0975 公里。赛事还增设风采展示组，供尚不能自主完赛的机器人参加。",
                  "link": "https://www.beijing.gov.cn/fuwu/lqfw/gggs/202612/t20261215_4992755.html",
                  "tags": [
                    "人形机器人"
                  ],
                  "source": "首都之窗",
                  "time": "12月14日"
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
              "title": "戴盟机器人",
              "news": [
                {
                  "title": "戴盟机器人再获数亿元战略融资，半年累计 10 亿",
                  "summary": "戴盟机器人宣布完成数亿元战略轮融资，投资方包括某光模块龙头、鲲鹏资本、湖南能源集团等产业资本，以及国信资本、天启资本等财务机构，老股东国中资本超额追投。包括本轮在内，戴盟机器人在 6 个月内累计融资达 10 亿元，刷新 2026 年机器人触觉赛道融资速度纪录。",
                  "link": "https://www.stcn.com/article/detail/4380158.html",
                  "tags": [
                    "触觉",
                    "融资"
                  ],
                  "source": "证券时报",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "微面科技",
              "news": [
                {
                  "title": "微面科技完成超亿元天使轮融资",
                  "summary": "微面科技完成超亿元天使轮融资，由蚂蚁集团、英诺天使基金领投，老股东顺为资本超额跟投。微面科技全栈自研面部基座模型 FacePhys VLM，可从普通摄像头视频中实时提取超过 120 项指标，覆盖心率、心率变异性、呼吸率、情绪维度及语音特征等。",
                  "link": "https://36kr.com/newsflashes/4111445181499139",
                  "tags": [
                    "面部识别",
                    "融资"
                  ],
                  "source": "36氪",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "百曜科技",
              "news": [
                {
                  "title": "百曜科技完成连续两轮融资",
                  "summary": "百曜科技宣布完成连续两轮融资，股东方包括华控基金、康君资本、零一创投、凯泰资本、齐济投资，公司半年内已相继完成四轮融资交割。资金将重点用于虚拟细胞底层算法创新、高通量数据产线建设，以及肿瘤、再生医学和抗衰老领域商业化落地。",
                  "link": "https://www.cnstock.com/commonDetail/842369",
                  "tags": [
                    "AI制药",
                    "融资"
                  ],
                  "source": "上海证券报",
                  "time": "12月14日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "韩国全民AI",
              "news": [
                {
                  "title": "韩国「全民 AI」上线，电话短信也能用",
                  "summary": "韩国科学技术信息通信部宣布推出「全民 AI」（大家的 AI），当地时间12月15日上午 10 时起，用户可通过 SK 电讯、韩国电信和 Kakao 三家公司的平台使用，搜索信息、预约或申请公共服务。除网页和手机应用外，用户还可通过电话、短信、电视和 KakaoTalk 使用，被视为韩国挑战 ChatGPT 等海外服务的本土替代方案。",
                  "link": "https://www.ithome.com/1/041/841.htm",
                  "tags": [
                    "全民AI"
                  ],
                  "source": "IT之家",
                  "time": "12月15日"
                }
              ]
            },
            {
              "title": "OpenRouter 周榜",
              "news": [
                {
                  "title": "OpenRouter：中国模型调用量连续 33 周领先",
                  "summary": "OpenRouter 更新模型周调用量数据，12月7日至13日平台总调用量回升至 250 万亿 Token，环比增长约 6.4%。调用量前十的模型中，中国模型占据六席，合计 130.85 万亿 Token，连续第 33 周超过上榜美国模型。不过领先优势正在收窄，中国模型与美国模型调用量比例从约 6.4 倍降至约 3.4 倍。",
                  "link": "http://finance.sina.com.cn/stock/estate/integration/2026-12-14/doc-inkeahen4119879.shtml",
                  "tags": [
                    "榜单"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "千问修复旧手机",
              "news": [
                {
                  "title": "网友用千问修复 12 年前旧手机",
                  "summary": "据 cnBeta 报道，网友 motsanity 近日借助千问大模型，让自己 12 年前购买的 HTC One M8 恢复正常使用。他把升级系统、解决 Wi-Fi 故障的任务交给 AI，使用千问模型搭配 Hermes Agent，约 95% 的操作由 AI 完成，最终手机和 Wi-Fi 均恢复正常。",
                  "link": "https://www.21ic.com/a/1018870.html",
                  "tags": [
                    "Agent",
                    "应用案例"
                  ],
                  "source": "21ic",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "辛顿",
              "news": [
                {
                  "title": "辛顿：大型银行很可能被 AI 攻陷",
                  "summary": "「AI 教父」杰弗里·辛顿再次发出警告，称大型银行很有可能被 AI 攻陷，AI 驱动的攻击可能对金融体系构成威胁。他还透露已将个人存款分散至三家银行以降低风险，相关表态引发业界对 AI 安全与金融基础设施防护能力的关注。",
                  "link": "https://m.jrj.com.cn/madapter/24h/2026/12/14112159488760.shtml",
                  "tags": [
                    "AI安全"
                  ],
                  "source": "金融界",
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
          "date": "2026-12-14",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "86.1T tokens",
              "change": "↑11%"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "18.2T tokens",
              "change": "—"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "14.3T tokens",
              "change": "↑13%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12.4T tokens",
              "change": "↓4%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "11.2T tokens",
              "change": "↑14%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.63T tokens",
              "change": "↑16%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "8.31T tokens",
              "change": "↑67%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "7.1T tokens",
              "change": "↓17%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.14T tokens",
              "change": "↓11%"
            },
            {
              "model": "Amazon Ergo (amazon)",
              "score": "3.66T tokens",
              "change": "↑46%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.55T tokens",
              "change": "↓22%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.48T tokens",
              "change": "↑3%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.38T tokens",
              "change": "↓4%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.33T tokens",
              "change": "↑8%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.08T tokens",
              "change": "↓9%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "3.06T tokens",
              "change": "↑8%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "3.03T tokens",
              "change": "↑1%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.66T tokens",
              "change": "↑6%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "2.64T tokens",
              "change": "↓29%"
            },
            {
              "model": "Claude Fable 5.2 (anthropic)",
              "score": "2.2T tokens",
              "change": "↑82%"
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
