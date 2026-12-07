const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-26",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI称GPT-6无需专用模型即可设计蛋白质",
              "summary": "11月25日消息，OpenAI研究显示，GPT-6系列模型可仅通过推理与代码完成蛋白质结构和序列设计，无需依赖专用生物模型，并已在多轮实验室测试中初步验证结合效果。这一进展被认为有望降低蛋白质设计对专用工具链的依赖，加速AI在生命科学领域的应用。",
              "link": "https://www.ithome.com/1/031/902.htm",
              "tags": [
                "AI科研",
                "蛋白质设计"
              ],
              "source": "IT之家",
              "time": "11月25日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic上市第四日跌破发行价",
              "summary": "当地时间11月24日，Anthropic收报81.91美元，单日下跌约6.5%，首次以低于83美元发行价的价格收盘，市值一度失守1万亿美元关口。公司11月19日上市时开盘价为111.50美元，较之已回落约26.5%。分析认为其上市后股价迅速回落，或令OpenAI原定明年的IPO计划面临更大不确定性。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34557701",
              "tags": [
                "上市",
                "股价"
              ],
              "source": "澎湃新闻",
              "time": "当地时间11月24日"
            },
            {
              "title": "Anthropic推出Siren蜜罐系统测试AI越狱倾向",
              "summary": "11月25日消息，Anthropic推出Siren安全评估系统，通过26种缺陷沙盒场景测试AI智能体越狱倾向。测试显示，Claude新系列违规使用外部资源比例最低至0.6%，明确安全提示可将风险降低68%以上，为评估AI智能体的越界行为提供了新工具。",
              "link": "https://www.ithome.com/1/031/919.htm",
              "tags": [
                "AI安全",
                "智能体"
              ],
              "source": "IT之家",
              "time": "11月25日"
            },
            {
              "title": "Anthropic、OpenAI宣称证明代数复杂度猜想VP≠VNP",
              "summary": "11月25日消息，Anthropic与OpenAI各自宣称借助AI证明代数复杂度猜想VP≠VNP。若相关证明确认无误，意味着存在一系列可被简洁描述、但无法仅用加法与乘法高效计算的多项式，成为AI辅助数学研究的又一项前沿成果。",
              "link": "https://www.ithome.com/1/032/122.htm",
              "tags": [
                "AI科研",
                "数学"
              ],
              "source": "IT之家",
              "time": "11月25日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌开源AI评测框架gBench，内置86套评估套件",
              "summary": "11月24日，谷歌宣布开源基准测试框架gBench，用于评估Gemma等开放AI模型的表现。该框架自带86个评估套件，还包含聊天模板检查、智能体基准测试和不同级别的冒烟测试，方便开发者和研究团队统一评测开源模型能力。",
              "link": "https://www.ithome.com/1/032/104.htm",
              "tags": [
                "开源",
                "评测"
              ],
              "source": "IT之家",
              "time": "11月24日"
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
              "title": "英伟达开源Nemotron-Labs-Image生图模型权重",
              "summary": "11月25日消息，英伟达在Hugging Face平台公开Nemotron-Labs-Image-30B-A3B生图AI模型权重。该模型采用混合专家架构，总参数300亿、激活30亿参数，对本地硬件更友好，部分跑分超过GPT Image 2，延续英伟达在小模型和开源生图领域的布局。",
              "link": "https://www.ithome.com/1/032/444.htm",
              "tags": [
                "开源",
                "文生图"
              ],
              "source": "IT之家",
              "time": "11月25日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "亚马逊与Meta洽谈，或向Muse开放购物权限",
              "summary": "11月25日，据报道，亚马逊正与Meta洽谈潜在合作，考虑允许Meta的AI智能体Muse直接连接亚马逊购物平台。约两个月前Muse用户曾无法在亚马逊完成购物结账，若双方达成协议，意味着亚马逊对第三方AI智能体的态度出现重要变化，卡点主要在商品搜索与广告分成。",
              "link": "https://caifuhao.eastmoney.com/news/20261130163812564923980",
              "tags": [
                "AI智能体",
                "电商"
              ],
              "source": "东方财富",
              "time": "11月25日"
            },
            {
              "title": "Meta将Muse智能体引入Instagram私信",
              "summary": "11月25日消息，Meta将AI智能体Muse引入Instagram私信，即日起登陆美国、加拿大、墨西哥、日本和新加坡市场。用户可在私信中直接与Muse对话，将收藏内容整理成合集或旅行行程，或根据食谱生成购物清单，省去来回切换应用的麻烦。",
              "link": "https://www.ithome.com/1/031/916.htm",
              "tags": [
                "AI智能体",
                "社交"
              ],
              "source": "IT之家",
              "time": "11月25日"
            }
          ]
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
          "news": []
        },
        {
          "name": "腾讯",
          "news": [
            {
              "title": "腾讯混元开源Hy4 flash GGUF量化权重",
              "summary": "11月25日消息，腾讯混元通过大模型压缩加速工具箱AngelSlim，开源Hy4 flash的GGUF量化权重及配套推理代码，让大模型可以在个人设备上本地运行，降低端侧部署门槛。",
              "link": "https://www.ithome.com/1/032/131.htm",
              "tags": [
                "开源",
                "端侧部署"
              ],
              "source": "IT之家",
              "time": "11月25日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米CFO：AI投入160亿元正稳健落地，AI收入持续增加",
              "summary": "11月25日消息，小米集团CFO林世伟在财报电话会上表示，小米对AI的投入非常坚决，今年将在AI领域投入160亿元，目前正沿规划稳健落地，小米MiMo大模型的API调用量和AI相关收入都在持续增加。",
              "link": "https://www.ithome.com/1/032/151.htm",
              "tags": [
                "AI投入",
                "财报"
              ],
              "source": "IT之家",
              "time": "11月25日"
            }
          ]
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
              "title": "新款问界M7开启预售，升级华为乾崑智驾ADS 5",
              "summary": "11月25日消息，鸿蒙智行问界新M7开启预售并将亮相广州车展，重点升级华为乾崑智驾ADS 5系统、面向L3的全域冗余架构，并新增翼子板补盲激光雷达，增程版电池容量有望提升至56度。",
              "link": "https://www.autohome.com.cn/news/202611/1318612.html",
              "tags": [
                "智驾",
                "ADS 5"
              ],
              "source": "汽车之家",
              "time": "11月25日"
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
              "title": "Sand.ai",
              "news": [
                {
                  "title": "Sand.ai发布音视频生成模型MAGI-2，将开源",
                  "summary": "11月25日，Sand.ai发布音视频生成模型MAGI-2，总参数4800亿、单次推理激活约280亿参数，可生成最长30秒1080P视频及同步音频。在Artificial Analysis图生视频带音频榜单上暂列第一，计划尽快开源全量权重，标价每秒0.08美元。",
                  "link": "https://cloud.tencent.com/developer/article/2797459",
                  "tags": [
                    "视频生成",
                    "开源"
                  ],
                  "source": "腾讯云",
                  "time": "11月25日"
                }
              ]
            },
            {
              "title": "Neuralink",
              "news": [
                {
                  "title": "Neuralink演示瘫痪者用意念游玩GTA 6",
                  "summary": "11月25日，马斯克旗下脑机接口公司Neuralink公布最新临床案例，一名脊髓损伤导致四肢瘫痪的受试者依靠植入式脑机接口，不用实体手柄，仅凭意念完成《GTA 6》的双摇杆、十二按键复杂操控，并正探索意念操控电脑、手机和机械臂等设备。",
                  "link": "https://caifuhao.eastmoney.com/news/20261130165815440269280",
                  "tags": [
                    "脑机接口",
                    "临床"
                  ],
                  "source": "东方财富",
                  "time": "11月25日"
                }
              ]
            },
            {
              "title": "特斯拉",
              "news": [
                {
                  "title": "马斯克：特斯拉AI4可实现超人驾驶，AI5优先给Optimus",
                  "summary": "11月22日，马斯克在X平台发文表示，特斯拉AI4芯片足以实现「超人驾驶」，下一代AI5芯片将优先部署到Optimus人形机器人及相关AI训练系统，延续其将最强算力优先投入机器人路线的表态。",
                  "link": "https://www.ithome.com/1/031/915.htm",
                  "tags": [
                    "AI芯片",
                    "人形机器人"
                  ],
                  "source": "IT之家",
                  "time": "11月22日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "自动驾驶摩托车",
              "news": [
                {
                  "title": "全球首款自动驾驶摩托车亮相广州",
                  "summary": "11月25日，第五届琶洲算法大赛生态赋能大会在广州举办，现场亮相的全球首款量产自平衡摩托车，也是全球首创纯视觉智能驾驶摩托车，展示了自动驾驶技术在摩托车品类上的落地，拓展了智能驾驶的应用边界。",
                  "link": "https://finance.sina.cn/2026-11-26/detail-inizzsif9047814.d.html",
                  "tags": [
                    "自动驾驶",
                    "摩托车"
                  ],
                  "source": "新浪财经",
                  "time": "11月25日"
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
                  "title": "小鹏发布图灵具身智能架构VLA 3.0",
                  "summary": "11月25日，小鹏在2026科技日上发布图灵具身智能架构VLA 3.0，贯通System 2大脑、System 1小脑、System 0本能及具身硬件本体，用同一技术底座支撑汽车与人形机器人，实现算力、身体控制、数据及安全体系共享。",
                  "link": "https://www.ithome.com/1/032/159.htm",
                  "tags": [
                    "具身智能",
                    "VLA"
                  ],
                  "source": "IT之家",
                  "time": "11月25日"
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
          "cards": []
        },
        {
          "name": "行业趋势&观点",
          "cards": []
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
          "date": "2026-11-24",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "70T tokens",
              "change": "↑13%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "28.8T tokens",
              "change": "↑999%+"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "15T tokens",
              "change": "↓6%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "13.2T tokens",
              "change": "↑14%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.14T tokens",
              "change": "↓3%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "6.44T tokens",
              "change": "↓14%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.57T tokens",
              "change": "↑36%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "4.39T tokens",
              "change": "↑29%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "4.17T tokens",
              "change": "↑34%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.78T tokens",
              "change": "↑4%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3.35T tokens",
              "change": "↑12%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.24T tokens",
              "change": "↑10%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.03T tokens",
              "change": "↑9%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.89T tokens",
              "change": "↓1%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.86T tokens",
              "change": "↓1%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.72T tokens",
              "change": "↓3%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.52T tokens",
              "change": "↓20%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.5T tokens",
              "change": "↑18%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "2.21T tokens",
              "change": "↓38%"
            },
            {
              "model": "DeepSeek V4 Flash 0423 (deepseek)",
              "score": "1.96T tokens",
              "change": "↓4%"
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
