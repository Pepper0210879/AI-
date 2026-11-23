const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-23",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [],
          "color": "#10A37F",
          "softBg": "#E8F7F2",
          "initial": "O"
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "黎曼猜想证明获 Lean 认证，丘成桐称数学进入新纪元",
              "summary": "11月21日，Lean FRO 与 Mathlib Initiative 表示对 Anthropic 数学家 Levent Alpöge 借助 Claude 完成的黎曼猜想证明有充分信心，确认约 1700 万行 Lean 代码通过多项独立检查。菲尔兹奖得主丘成桐称这是里程碑意义的成果，意味着数学研究进入新纪元。",
              "link": "https://k.sina.com.cn/article_1893892941_70e2834d0200258qc.html",
              "tags": [
                "数学",
                "Claude"
              ],
              "source": "新浪财经",
              "time": "11月21日"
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
              "title": "郭明錤：谷歌调整 TPU 8t/8i 系列 2027 出货比重",
              "summary": "11月20日晚，天风国际分析师郭明錤发布产业调查，谷歌下修 2027 年由博通设计的 TPU 8i 系列约 100 万颗出货（约占 20%），并预计增加由联发科设计的 TPU 8t 系列出货。这是在供应链紧张与数据中心供电受限下所做的调整。",
              "link": "https://www.cls.cn/detail/2540618",
              "tags": [
                "TPU",
                "AI芯片"
              ],
              "source": "财联社",
              "time": "11月20日"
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
              "title": "SEC 据悉对英伟达潜在会计问题展开调查",
              "summary": "当地时间11月20日，据美国媒体引述知情人士报道，美国证券交易委员会（SEC）正在对英伟达潜在会计问题展开调查，进一步加剧投资者担忧。英伟达股价当天跌超 14%，较 10 月高点跌超 48%，单周市值缩水近 9000 亿美元，最新市值 3.03 万亿美元。",
              "link": "https://finance.sina.com.cn/wm/2026-11-23/doc-inizsuwe5507852.shtml",
              "tags": [
                "SEC调查",
                "股价"
              ],
              "source": "新浪财经",
              "time": "当地时间11月20日"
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
          "news": [],
          "color": "#FF6A00",
          "softBg": "#FFF1E6",
          "initial": "阿"
        },
        {
          "name": "火山引擎",
          "news": [],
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
              "title": "腾讯姚顺雨团队：Hy4 仍有改进空间，计划训练更大模型",
              "summary": "11月21日，腾讯首席 AI 科学家姚顺雨带混元团队在海外社区做文字 AMA，回应“为何停在 700B”时表示 Hy3 和 Hy4 已证明较小模型也能超越较大模型且更便宜，但 Hy4 仍有很大改进空间，正投入大规模强化学习，并计划训练更大规模模型。",
              "link": "https://k.sina.com.cn/article_5952915705_v162d248f906703tyxk.html",
              "tags": [
                "大模型",
                "腾讯混元"
              ],
              "source": "新浪财经",
              "time": "11月21日"
            }
          ],
          "color": "#0052D9",
          "softBg": "#EAF1FC",
          "initial": "腾"
        },
        {
          "name": "小米",
          "news": [],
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
          "news": [],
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
              "title": "苹果",
              "news": [
                {
                  "title": "古尔曼：苹果 AI Agent 竞争落后，明年推多款新品",
                  "summary": "11月22日消息，彭博社记者古尔曼在 Power On 通讯中分析苹果在 AI Agent 竞争中的处境，认为传统软硬件开发模式难以适应 AI 快速迭代节奏，苹果在 AI Agent 领域落后 OpenAI 等对手。他披露苹果计划明年 2-3 月推出入门级 iPad、iPhone 18e 和全新 MacBook Neo 等新品。",
                  "link": "https://www.sohu.com/a/1105022844_114760",
                  "tags": [
                    "AI智能体",
                    "苹果"
                  ],
                  "source": "搜狐",
                  "time": "11月22日消息"
                }
              ]
            },
            {
              "title": "沐曦",
              "news": [
                {
                  "title": "沐曦曦云 C 系列 GPU 完成腾讯混元 Hy4 适配",
                  "summary": "11月22日消息，腾讯混元 Hy4 正式开源后，沐曦股份宣布旗下曦云 C 系列 GPU 完成 Hy4 的 Day 0 适配，国产 GPU 对大模型的支持进一步提速。",
                  "link": "https://www.163.com/dy/article/LC8TG4SA0534A4SC.html",
                  "tags": [
                    "国产GPU",
                    "大模型适配"
                  ],
                  "source": "网易",
                  "time": "11月22日消息"
                }
              ]
            },
            {
              "title": "蚂蚁集团",
              "news": [
                {
                  "title": "蚂蚁百灵医疗健康大模型宣布开源",
                  "summary": "11月23日，在蚂蚁阿福医疗健康生态大会上，蚂蚁百灵医疗健康大模型宣布全面开源，最轻量版一台笔记本即可部署。蚂蚁 CEO 韩歆毅表示阿福已有 1.5 亿用户，成为全球最大 AI 健康应用，AI 正在推动健康管理从“千人一方”走向“一人一方”。",
                  "link": "https://www.ithome.com/1/030/784.htm",
                  "tags": [
                    "医疗大模型",
                    "开源"
                  ],
                  "source": "IT之家",
                  "time": "11月23日"
                }
              ]
            },
            {
              "title": "甲骨文",
              "news": [
                {
                  "title": "甲骨文已筹齐履行 OpenAI 合同所需全部资金",
                  "summary": "11月22日消息，甲骨文表示已筹集履行与 OpenAI 基础设施合同所需的全部资金，成为本轮投资周期中首家完成全部资金筹措的超大规模云服务商。与 OpenAI 合作的阿比林园区已接近完工，预计 2029 财年自由现金流超 300 亿美元。",
                  "link": "https://www.ithome.com/1/030/715.htm",
                  "tags": [
                    "云计算",
                    "AI算力"
                  ],
                  "source": "IT之家",
                  "time": "11月22日消息"
                }
              ]
            },
            {
              "title": "亚马逊",
              "news": [
                {
                  "title": "消息称亚马逊接近 75 亿美元收购 AI 初创 Decart",
                  "summary": "11月23日消息，据知情人士透露，亚马逊接近以 75 亿美元收购人工智能初创企业 Decart。Decart 是亚马逊 AWS Trainium3 AI ASIC 的早期使用者之一，在优化亚马逊自研芯片表现上有实际经验。",
                  "link": "https://www.ithome.com/1/030/797.htm",
                  "tags": [
                    "收购",
                    "AI芯片"
                  ],
                  "source": "IT之家",
                  "time": "11月23日消息"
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
                  "title": "马斯克：FSD V15 下月将全面推送",
                  "summary": "11月23日消息，马斯克在 X 平台发帖称 FSD V15 下个月将全面推送，并表示该版本的模型默认行为已足够合理，是目前“地球上最高效的 AI”。特斯拉已向首批车主推送 FSD v15，带来 Tesla Reality View 实景视图。",
                  "link": "https://auto.ifeng.com/c/8yEdUTe7hkt",
                  "tags": [
                    "FSD",
                    "自动驾驶"
                  ],
                  "source": "凤凰网",
                  "time": "11月23日消息"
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
          "cards": [
            {
              "title": "软银",
              "news": [
                {
                  "title": "孙正义被曝曾考虑 1 万亿美元收购 SK 海力士",
                  "summary": "11月22日消息，据知情人士透露，软银 CEO 孙正义近期接洽华尔街机构商议融资，推进一笔规模达万亿美元的收购，目标是存储芯片巨头 SK 海力士。软银发言人表示该交易已不再纳入积极评估范围。SK 海力士的 HBM 是 AI 芯片关键。",
                  "link": "https://www.cls.cn/detail/2540756",
                  "tags": [
                    "收购",
                    "HBM"
                  ],
                  "source": "财联社",
                  "time": "11月22日消息"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "韩国高考",
              "news": [
                {
                  "title": "韩国高考 AI 作弊事件发酵，教育部长引咎辞职",
                  "summary": "当地时间11月22日，韩国教育部长官崔教振辞去职务，为 2027 年度高考期间防范高科技作弊措施不足承担责任。此次高考查处 111 名违规携带智能设备的考生，包括 AI 眼镜、微型摄像头等，总统李在明呼吁全面改革高考制度。",
                  "link": "https://news.china.com/socialgd/10000169/20261122/49895525.html",
                  "tags": [
                    "AI作弊",
                    "教育监管"
                  ],
                  "source": "中华网",
                  "time": "当地时间11月22日"
                }
              ]
            },
            {
              "title": "AI 服务器",
              "news": [
                {
                  "title": "AI 服务器供应商被曝交付前提价，涨幅最高 45%",
                  "summary": "11月22日消息，据《金融时报》报道，戴尔、慧与、联想和超微电脑等供应商在签约数月后、设备即将交付时，向部分客户提出上调搭载英伟达芯片的 AI 服务器报价，部分订单涨幅达 45%。内存成本上涨是提价主要原因之一。",
                  "link": "https://www.ithome.com/1/030/713.htm",
                  "tags": [
                    "AI服务器",
                    "涨价"
                  ],
                  "source": "IT之家",
                  "time": "11月22日消息"
                }
              ]
            },
            {
              "title": "AI 搜索",
              "news": [
                {
                  "title": "谷歌 AI 搜索变现受阻，拖累苹果服务收入增速",
                  "summary": "11月23日消息，苹果与谷歌 200 亿美元的搜索合作协议正面临挑战。用户转向 AI 搜索后，谷歌 AI 模式变现能力低于传统搜索，导致苹果服务业务增速从 12% 放缓至 10%，谷歌股价也累计下跌 18%。",
                  "link": "https://www.ithome.com/1/030/783.htm",
                  "tags": [
                    "AI搜索",
                    "广告变现"
                  ],
                  "source": "IT之家",
                  "time": "11月23日消息"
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
          "date": "2026-11-23",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "65T tokens",
              "change": "↑16%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "15.4T tokens",
              "change": "↓1%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "12.2T tokens",
              "change": "↑3%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "10.2T tokens",
              "change": "—"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.31T tokens",
              "change": "↑28%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.97T tokens",
              "change": "↑48%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.29T tokens",
              "change": "↑461%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.07T tokens",
              "change": "↑17%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.93T tokens",
              "change": "↑23%"
            },
            {
              "model": "MiMo-V2.6-Flash (xiaomi)",
              "score": "3.7T tokens",
              "change": "↑381%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3.47T tokens",
              "change": "↑78%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.45T tokens",
              "change": "↓8%"
            },
            {
              "model": "Step 5 Preview (stepfun)",
              "score": "3.23T tokens",
              "change": "↑999%+"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.12T tokens",
              "change": "↑4%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.91T tokens",
              "change": "↓3%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "2.89T tokens",
              "change": "↑5%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.86T tokens",
              "change": "↑1%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.79T tokens",
              "change": "↑9%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "2.52T tokens",
              "change": "↓32%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.51T tokens",
              "change": "↓24%"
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
