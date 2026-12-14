const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-14",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI公开12篇数学手稿，涉及黎曼猜想与abc猜想",
              "summary": "当地时间12月12日，OpenAI在GitHub公开12篇数学研究手稿，涉及扩展黎曼猜想、abc猜想、Schanuel猜想等多项难题，均出自一款尚未公开的内部模型。全库约42%的主要结果已提供Lean形式化证明，OpenAI CEO奥特曼转发相关帖子并配文「enjoy」。",
              "link": "http://news.sciencenet.cn/htmlnews/2026/12/576264.shtm",
              "tags": [
                "数学",
                "黎曼猜想"
              ],
              "source": "科学网",
              "time": "当地时间12月12日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic遭早期投资者指责将利润置于安全之上",
              "summary": "12月12日消息，Skype联合创始人、Anthropic首位主要投资者Jaan Tallinn指责这家估值达万亿的企业及其他头部AI实验室，任由市场压力凌驾于安全考量之上，呼吁暂停训练新模型。他认为Anthropic与OpenAI提出的「把控前沿节奏」方案没有留出足够时间让安全研究跟上模型迭代。",
              "link": "https://www.jiemian.com/article/15440490.html",
              "tags": [
                "AI安全",
                "观点"
              ],
              "source": "界面新闻",
              "time": "12月12日"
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
              "title": "木头姐连续减持英伟达，散户却大举抄底",
              "summary": "12月13日消息，在英伟达股价较10月高点几近腰斩之际，「木头姐」凯茜·伍德旗下方舟投资并未抄底，反而连续减持，12月8日至9日两天合计卖出5.25万股、套现近700万美元。与之相反，散户投资者大举买入，今年11月合计买入英伟达超40亿美元。",
              "link": "https://cj.sina.com.cn/articles/view/8309294354/1ef45c51207202mdt9",
              "tags": [
                "股价",
                "减持"
              ],
              "source": "新浪财经",
              "time": "12月13日"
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
          "news": []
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
              "title": "DeepSeek、Kimi、MiniMax等多家大模型厂商与华为昇腾达成合作",
              "summary": "12月13日消息，在2026昇腾开源软件大会上，DeepSeek、Kimi、MiniMax等多家大模型厂商与华为昇腾达成合作，围绕算子、推理、训练适配及超节点等层面开展协同。华为称CANN社区已开源超3500万行代码、外部贡献过半，昇腾将支撑下一代10T级模型的预训练需求。",
              "link": "https://www.163.com/dy/article/LE1AK26D0511B8LM.html",
              "tags": [
                "国产算力",
                "昇腾"
              ],
              "source": "网易",
              "time": "12月13日"
            },
            {
              "title": "徐直军：明后年华为终端或遇暂时困难",
              "summary": "12月13日消息，华为轮值董事长徐直军表示，由于存储大幅涨价及全球消费低迷，华为终端明后年可能遇到暂时困难。他提到华为的应对策略是把AI与终端结合起来打造精品，让鸿蒙终端的智能化竞争力、智能化体验领先。",
              "link": "https://t.cj.sina.com.cn/articles/view/1887344341/707e96d504001ywdi",
              "tags": [
                "终端",
                "AI策略"
              ],
              "source": "新浪财经",
              "time": "12月13日"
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
                  "title": "苹果2027年AI新品曝光：首款智能眼镜与机器人版HomeView",
                  "summary": "12月14日消息，彭博社记者古尔曼披露苹果2027年完整硬件规划，将采取「先稳后炸」双周期策略。除四曲面iPhone 20周年旗舰外，苹果将首发Apple Glasses智能眼镜、带摄像头AirPods、带屏智能家居中枢，以及搭载M7系列芯片的Mac新品。",
                  "link": "https://finance.sina.com.cn/tech/digi/2026-12-14/doc-inkczkyz3320871.shtml",
                  "tags": [
                    "AI硬件",
                    "智能眼镜"
                  ],
                  "source": "新浪财经",
                  "time": "12月14日"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax M Plan订阅上线DeepSeek Flash模型",
                  "summary": "12月13日消息，MiniMax宣布M Plan订阅套餐除自有模型外，正式支持自部署的DeepSeek Flash模型，用户可在MiniMax Code及任何Agent工具中直接使用。API价格与DeepSeek官方刊例价完全一致，比M4单独运行节省约72%至77%。",
                  "link": "https://tech.ifeng.com/c/8ylTwZf2uYb",
                  "tags": [
                    "订阅",
                    "DeepSeek Flash"
                  ],
                  "source": "凤凰网",
                  "time": "12月13日"
                }
              ]
            },
            {
              "title": "ACE Music",
              "news": [
                {
                  "title": "ACE Music开源本地音乐生成模型，8GB显存即可运行",
                  "summary": "12月12日消息，ACE Music发布面向本地推理的ACE Music v1 Flash，可凭文字描述和歌词生成最长10分钟的48kHz立体声歌曲，支持30种语言演唱。团队将Qwen3.5 2B改造成循环Transformer，让首段音频在整首歌完成前即可播放，代码和权重已在GitHub与Hugging Face开放。",
                  "link": "https://www.163.com/dy/article/LDVDIAVL0511B8LM.html",
                  "tags": [
                    "音乐生成",
                    "开源"
                  ],
                  "source": "网易",
                  "time": "12月12日"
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
              "title": "LG Display",
              "news": [
                {
                  "title": "LG Display发布人形机器人面部屏幕，目光能跟随人",
                  "summary": "12月13日消息，LG Display将在CES 2027展示专为人形机器人设计的Real-Face Display屏幕，机器人可通过软件调整面部表情，无需加装机械部件。屏幕集成眼动追踪技术，与人交谈者移动时机器人会调整视线保持眼神交流，也可切换到高清显示模式展示文字或数据。",
                  "link": "https://finance.sina.com.cn/tech/digi/2026-12-13/doc-inkcyuci3507393.shtml",
                  "tags": [
                    "人形机器人",
                    "显示"
                  ],
                  "source": "新浪财经",
                  "time": "12月13日"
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
          "cards": [
            {
              "title": "国家发改委",
              "news": [
                {
                  "title": "国家发改委将应对AI就业影响列入2027年工作部署",
                  "summary": "12月12日消息，国家发展改革委在全国发展和改革工作会议上提出，要综合应对人工智能对就业的影响。会议将这项工作放在稳就业部署中，重点支持高校毕业生、农民工和退役军人等群体就业，同时提出深入推进「人工智能+」行动，加快传统产业数智化转型。",
                  "link": "http://field.10jqka.com.cn/20261212/c682820578.shtml",
                  "tags": [
                    "AI就业",
                    "政策"
                  ],
                  "source": "同花顺",
                  "time": "12月12日"
                }
              ]
            },
            {
              "title": "冯骥（游戏科学CEO）",
              "news": [
                {
                  "title": "冯骥：靠前沿AI获得长期竞争力基本属于幻觉",
                  "summary": "12月13日消息，游戏科学创始人冯骥在体验GPT-6.3 Astra后发文称，脑子里第一个蹦出的词是「惨绝人寰」。他表示任何人指望靠SOTA AI获得长期的、自己原本没有的市场竞争力都是小概率事件，基本属于幻觉，真正稀缺的是前沿模型及其背后的算力。",
                  "link": "https://video.sina.com.cn/p/finance/2026-12-13/detail-inkcypvp5130004.d.html",
                  "tags": [
                    "观点",
                    "AI竞争力"
                  ],
                  "source": "新浪",
                  "time": "12月13日"
                }
              ]
            },
            {
              "title": "比尔·盖茨",
              "news": [
                {
                  "title": "比尔·盖茨警告：明年AI驱动的网络攻击或每周发生",
                  "summary": "12月13日消息，比尔·盖茨在CNBC采访中表示，随着攻击者用上能力更强的AI模型，发动网络攻击的门槛正在降低，预计明年「每周都会有事发生」。他认为要用AI工具把数字系统彻底重写一遍可能需要五年时间，一味放任不管的做法已难以为继。",
                  "link": "https://k.sina.com.cn/article_5952915705_162d248f906703uv1w.html",
                  "tags": [
                    "AI安全",
                    "网络攻击"
                  ],
                  "source": "新浪新闻",
                  "time": "12月13日"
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
          "date": "2026-12-12",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "79.3T tokens",
              "change": "↓19%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "14.4T tokens",
              "change": "↑17%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "12.6T tokens",
              "change": "↓6%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "11.8T tokens",
              "change": "↑37%"
            },
            {
              "model": "Muse Ember 1.1 (free) (meta)",
              "score": "11T tokens",
              "change": "—"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "8.43T tokens",
              "change": "↑74%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.13T tokens",
              "change": "↑10%"
            },
            {
              "model": "Hy4 flash (tencent)",
              "score": "7.32T tokens",
              "change": "↓40%"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.43T tokens",
              "change": "↓6%"
            },
            {
              "model": "Amazon Ergo (amazon)",
              "score": "3.96T tokens",
              "change": "↑116%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.95T tokens",
              "change": "↓15%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "3.53T tokens",
              "change": "↑8%"
            },
            {
              "model": "Gemini 4 Neon (google)",
              "score": "3.36T tokens",
              "change": "↓16%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "3.25T tokens",
              "change": "↑5%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.25T tokens",
              "change": "↓4%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.99T tokens",
              "change": "↑2%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.96T tokens",
              "change": "↑7%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "2.83T tokens",
              "change": "↓30%"
            },
            {
              "model": "GPT-6.2 Sol (openai)",
              "score": "2.77T tokens",
              "change": "↑19%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.46T tokens",
              "change": "↓14%"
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
