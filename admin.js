const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-11",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": []
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic CEO阿莫代伊当选《时代》年度人物",
              "summary": "12月10日，《时代》杂志公布2026年度人物，Anthropic联合创始人兼CEO达里奥·阿莫代伊当选。杂志认为阿莫代伊及其领导的Anthropic已成为全球人工智能竞赛中的关键力量，其技术发展和安全决策将对AI行业乃至社会产生重要影响。他在采访中称Anthropic已将下一轮训练推迟至少六周，腾出时间加强模型对齐研究和安保。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028020020dcn",
              "tags": [
                "年度人物",
                "AI安全"
              ],
              "source": "新浪财经",
              "time": "12月10日"
            },
            {
              "title": "Anthropic被曝研究物理人工智能，招聘后被问询撤回",
              "summary": "12月10日消息，Anthropic此前透露正在研究物理人工智能，称其模型将离开数据中心，运行在机器人及传感器、摄像头、控制器等设备上。最新招聘启事透露内部人形机器人研究信号，愿意以40万美元年薪招聘安全研究员与内部机器人团队合作，但该招聘在媒体问询后被迅速撤销。",
              "link": "https://sina.cn/news/detail/5374243433088223.html",
              "tags": [
                "物理AI",
                "人形机器人"
              ],
              "source": "新浪新闻",
              "time": "12月10日"
            },
            {
              "title": "Anthropic开放主动式AI智能体Claude Duet",
              "summary": "12月11日，Anthropic宣布主动式AI工作智能体Claude Duet结束研究预览，取消等候名单，面向全球150多个国家和地区开放，可24小时在线执行工作任务。",
              "link": "http://finance.sina.com.cn/stock/t/2026-12-11/doc-inkctemr3419195.shtml",
              "tags": [
                "智能体",
                "Claude Duet"
              ],
              "source": "新浪财经",
              "time": "12月11日"
            },
            {
              "title": "阿莫迪怒批扎克伯格黄仁勋：不懂AI系统本质",
              "summary": "12月11日消息，Anthropic CEO阿莫迪在CBS《60分钟》专访中直言黄仁勋、扎克伯格等传统科技界人士可能尚未真正理解AI的本质及其安全风险。作为硅谷积极倡导AI安全的代表人物，阿莫迪多次警告能力不断增强的AI系统可能造成灾难性后果，包括超出人类控制范围。",
              "link": "https://t.cj.sina.com.cn/articles/view/2868676035/aafc85c3020020g2y",
              "tags": [
                "AI安全",
                "观点"
              ],
              "source": "新浪财经",
              "time": "12月11日"
            }
          ]
        },
        {
          "name": "Google",
          "news": []
        },
        {
          "name": "xAI",
          "news": []
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达CFO克雷斯临时CEO11天获2025万美元",
              "summary": "12月10日消息，担任英伟达CFO长达13年的科莱特·克雷斯因短暂担任临时CEO而获得丰厚薪酬。监管文件显示，克雷斯将获得25万美元现金津贴及目标价值2000万美元的股票奖励，后者两年内按季度归属。在黄仁勋经历下台与回归风波期间，克雷斯担任了11天临时CEO。",
              "link": "https://stock.10jqka.com.cn/20261210/c682757616.shtml",
              "tags": [
                "高管薪酬",
                "临时CEO"
              ],
              "source": "同花顺",
              "time": "12月10日"
            },
            {
              "title": "英伟达拟推只租不卖模式，AI芯片转向出租算力",
              "summary": "12月10日消息，据The Information报道，英伟达计划调整商业模式，不再向「区域云服务商」直接出售芯片，改为出租算力，意味着从「卖铲子」转向「收租金」。",
              "link": "https://www.yuntoutiao.com/yuntoutiao/1267.html",
              "tags": [
                "商业模式",
                "算力租赁"
              ],
              "source": "云头条",
              "time": "12月10日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta发布大脑感知解码器，可还原画面与声音",
              "summary": "12月10日，Meta AI团队负责人让-雷米·金在X平台宣布推出大脑感知解码器，仅凭功能性磁共振成像（fMRI）数据，就能重建人观看视频时看到的画面、听到的声音及对话内容，让「读心术」照进现实。",
              "link": "https://cj.sina.com.cn/articles/view/8246239699/1eb83a1d307203z3je",
              "tags": [
                "脑机接口",
                "Meta AI"
              ],
              "source": "新浪财经",
              "time": "12月10日"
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
              "title": "通义千问发布Qwen-SVG，一份代码承载音画文",
              "summary": "12月10日，通义千问团队发布Qwen-SVG技术，将图像、视频、文字、音频整合到同一份SVG文件中，通过结构化代码实现多模态内容的可解释、可编辑生成。该技术目前仍处于初步探索阶段。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028020020d7y",
              "tags": [
                "多模态",
                "SVG"
              ],
              "source": "新浪财经",
              "time": "12月10日"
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
              "title": "DeepSeek拟2月初前提交IPO文件，估值2500亿美元",
              "summary": "12月10日消息，据路透社报道，两名知情人士称DeepSeek正筹备在上海科创板上市，计划明年2月初前递交申请，寻求约2500亿美元的IPO估值。DeepSeek今年10月完成的新一轮融资后估值已超6000亿元人民币，若达到本次目标估值将接近上一轮的三倍。",
              "link": "https://user.guancha.cn/main/content?id=1787779",
              "tags": [
                "IPO",
                "估值"
              ],
              "source": "观察者网",
              "time": "12月10日"
            }
          ]
        },
        {
          "name": "腾讯",
          "news": []
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米AI眼镜Pro发布，售价2799元支持虹膜支付",
              "summary": "12月10日，小米发布AI眼镜Pro，主打第一人称Vlog拍摄与随身AI入口，搭载1/2.75英寸大底传感器，支持4K全场景录制与眼动追踪，售价2799元，首发国补价2379.15元。雷军介绍其支持金融级虹膜支付，支付宝确认支持AI付功能。",
              "link": "https://post.smzdm.com/p/arzlqx87/",
              "tags": [
                "AI眼镜",
                "虹膜支付"
              ],
              "source": "什么值得买",
              "time": "12月10日"
            }
          ]
        },
        {
          "name": "智谱AI",
          "news": []
        },
        {
          "name": "月之暗面",
          "news": [
            {
              "title": "Kimi将发首款Flash模型，可用国产芯片推理",
              "summary": "12月10日消息，据晚点AI报道，多名独立消息人士称月之暗面近期将发布首款Flash模型，已有体验版，并支持在国产芯片上运行推理。Kimi团队希望新模型的速度和成本接近DeepSeek同类模型，同时尽可能保留K3的能力。",
              "link": "http://finance.sina.com.cn/7x24/2026-12-10/doc-inkcrwsc6056071.shtml",
              "tags": [
                "Flash模型",
                "国产芯片"
              ],
              "source": "新浪财经",
              "time": "12月10日"
            }
          ]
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
              "title": "网易",
              "news": [
                {
                  "title": "网易发布国内首个基于DSH的AI办公产品LobsterAI 3.0",
                  "summary": "12月10日消息，网易旗下AI办公产品LobsterAI更新至3.0版本，将核心引擎从OpenClaw切换为国产的DeepSeek Harness（DSH），成为国内首个基于DSH的AI办公产品，实现运行速度提升64%、任务交付率提升10.7%、任务Token消耗降低21.8%。",
                  "link": "https://zhidx.com/p/619108.html",
                  "tags": [
                    "AI办公",
                    "DSH"
                  ],
                  "source": "智东西",
                  "time": "12月10日"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax内部模型MIM开启小范围内测",
                  "summary": "12月11日，MiniMax内部模型MIM开启小范围内测，向受信任的机构、企业和研究人员开放。内测期间官方将持续迭代模型并完善防护措施。",
                  "link": "https://www.jiemian.com/article/15435217.html",
                  "tags": [
                    "MIM",
                    "内测"
                  ],
                  "source": "界面新闻",
                  "time": "12月11日"
                }
              ]
            },
            {
              "title": "三星",
              "news": [
                {
                  "title": "三星与Google合作的Gemini眼镜开始发售",
                  "summary": "12月11日消息，三星与Google合作的Gemini智能眼镜开始发售，售价395美元起，谷歌联手三星挑战Meta，将Gemini大模型生态渗入消费电子。",
                  "link": "http://beta.zhitongcaijing.com/content/detail/1536422.html",
                  "tags": [
                    "AI眼镜",
                    "Gemini"
                  ],
                  "source": "智通财经",
                  "time": "12月11日"
                }
              ]
            },
            {
              "title": "亚马逊",
              "news": [
                {
                  "title": "亚马逊确认明年发布智能体硬件，Alexa移动设备或落地",
                  "summary": "12月10日消息，亚马逊设备与Alexa部门负责人帕诺斯·帕奈透露，公司计划从2027年起推出由Alexa+驱动的新款移动设备，具备AI推理和任务执行能力，未来还可能推出新款智能眼镜。此前亚马逊FirePhone项目曾失败。",
                  "link": "https://m.ebrun.com/728315.html",
                  "tags": [
                    "Alexa",
                    "移动设备"
                  ],
                  "source": "亿邦动力",
                  "time": "12月10日"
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
          "cards": []
        },
        {
          "name": "AI出海",
          "cards": []
        },
        {
          "name": "投资资讯",
          "cards": [
            {
              "title": "Nscale",
              "news": [
                {
                  "title": "Nscale暂停建设为Anthropic提供算力的数据中心",
                  "summary": "12月10日消息，Nscale Plc正在暂停西弗吉尼亚州一个将为Anthropic PBC提供支持的关键数据中心项目。这家总部位于伦敦的公司称正有序缩减Monarch算力园项目施工，预计暂时停工以待解决融资问题，预计2027年第一季度完成融资。由于与英伟达的关键信贷支持安排迟迟未落实，该公司陷入资金紧张困境。",
                  "link": "https://www.cls.cn/detail/2558037",
                  "tags": [
                    "数据中心",
                    "融资"
                  ],
                  "source": "财联社",
                  "time": "12月10日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "中央经济工作会议",
              "news": [
                {
                  "title": "中央经济工作会议：深入推进人工智能+行动",
                  "summary": "12月9日至10日，中央经济工作会议在北京举行。会议在部署明年经济工作时提出，要因地制宜发展新质生产力，加快建设现代化产业体系，推动科技创新和产业创新深度融合，深入推进「人工智能+」行动。",
                  "link": "https://www.gov.cn/zhengce/202512/content_7052459.htm",
                  "tags": [
                    "政策",
                    "人工智能+"
                  ],
                  "source": "中国政府网",
                  "time": "12月10日"
                }
              ]
            },
            {
              "title": "王兴兴（宇树科技CEO）",
              "news": [
                {
                  "title": "王兴兴：看好太空算力，让人类变成星际文明",
                  "summary": "12月10日，宇树科技创始人王兴兴在杭州国际人工智能开放创新会议上表示，个人非常看好太空算力，它解决的问题不只是算力本身，最大意义在于能让人类文明真正变成星际文明。王兴兴相信未来几年人类真的可以发射一台纯粹用于算力的火箭飞出太阳系。",
                  "link": "https://www.nbd.com.cn/articles/2026-12-10/4674496.html",
                  "tags": [
                    "太空算力",
                    "观点"
                  ],
                  "source": "每日经济新闻",
                  "time": "12月10日"
                }
              ]
            },
            {
              "title": "澳大利亚新州教育部",
              "news": [
                {
                  "title": "澳大利亚新州公立中小学将禁用AI眼镜",
                  "summary": "12月9日消息，澳大利亚新南威尔士州教育部宣布，自2027年2月新学年起，该州公立中小学将禁止使用AI眼镜，禁用场景包含学校举办的各类活动，因医疗或残障原因需要使用的人员可获豁免，此举旨在减少学习分心并防范校内偷拍。",
                  "link": "http://www.xinhuanet.com/20261210/80ae5e1f7f0e42ba98c1d79a16389ffb/c.html",
                  "tags": [
                    "AI眼镜",
                    "教育监管"
                  ],
                  "source": "新华网",
                  "time": "12月9日"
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
          "date": "2026-12-06",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "85.9T tokens",
              "change": "↓14%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "13.3T tokens",
              "change": "↓1%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12T tokens",
              "change": "↑0%"
            },
            {
              "model": "Hy4 flash * (tencent)",
              "score": "10.7T tokens",
              "change": "↓60%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "9.21T tokens",
              "change": "↑40%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "7.42T tokens",
              "change": "↑0%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.78T tokens",
              "change": "↑2%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.76T tokens",
              "change": "↑0%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.63T tokens",
              "change": "↑7%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.99T tokens",
              "change": "↓9%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.62T tokens",
              "change": "↑15%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.39T tokens",
              "change": "↓2%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.32T tokens",
              "change": "↑7%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.08T tokens",
              "change": "↑18%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3T tokens",
              "change": "↑1%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.93T tokens",
              "change": "↓16%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.93T tokens",
              "change": "↑14%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.82T tokens",
              "change": "↑9%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.48T tokens",
              "change": "↑69%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.41T tokens",
              "change": "↓13%"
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
