const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-11-22",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI 首席科学家警告 AI 最早 2027 年加速进化",
              "summary": "当地时间11月22日，OpenAI 首席科学家雅库布·帕霍茨基发文提议 AI 企业建立行业统一标准，对先进模型开发设置共同限制。他以困惑度为参考指标，预计 AI 最早可能在 2027 年推动预训练技术出现快速进展，而模型对齐与行为监控可能跟不上。CEO 奥尔特曼公开支持该提议。",
              "link": "https://www.ithome.com/1/030/720.htm",
              "tags": [
                "AI安全",
                "监管"
              ],
              "source": "IT之家",
              "time": "当地时间11月22日"
            }
          ],
          "color": "#10A37F",
          "softBg": "#E8F7F2",
          "initial": "O"
        },
        {
          "name": "Anthropic",
          "news": [],
          "color": "#D97757",
          "softBg": "#F9EFE8",
          "initial": "A"
        },
        {
          "name": "Google",
          "news": [],
          "color": "#4285F4",
          "softBg": "#EAF1FD",
          "initial": "G"
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克预警 AI 行业明年或面临严重资金短缺",
              "summary": "11月22日消息，Keras 创始人弗朗索瓦·肖莱在 X 发文称 GPU 现货价格上涨、HBM 产能紧张、前沿模型训练算力约每 5 个月翻番，认为 AI 基础设施需求仍在增长。马斯克回复称让大规模算力集群稳定运行极其困难，AI 行业明年可能面临严重资金短缺，或需数千亿美元额外投入。",
              "link": "https://www.ithome.com/1/030/628.htm",
              "tags": [
                "算力",
                "AI基础设施"
              ],
              "source": "IT之家",
              "time": "11月22日消息"
            }
          ],
          "color": "#1D9BF0",
          "softBg": "#EAF4FE",
          "initial": "x"
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达董事会态度转变主因曝光：核心是诚信",
              "summary": "11月22日消息，据《连线》报道，英伟达董事会接受黄仁勋辞职的核心原因并非婚外情，而是其持续约一年的撒谎行为，严重损害了董事会的信任。消息人士称黄仁勋在 11 月 8 日承认婚外情后更多传闻浮出水面，董事会极为震怒，罢免最主要动因是“撒谎”。",
              "link": "https://www.ithome.com/1/030/325.htm",
              "tags": [
                "公司治理",
                "黄仁勋"
              ],
              "source": "IT之家",
              "time": "11月22日消息"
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
              "title": "腾讯 Chatterfly 输入法安卓版开启内测",
              "summary": "11月22日消息，腾讯 Chatterfly 输入法安卓版开启内测，支持语音转写、自动翻译、AI 润色等功能，可理解用户意图直接执行相关任务，iOS 版后续将推出。",
              "link": "https://www.ithome.com/1/030/576.htm",
              "tags": [
                "输入法",
                "AI应用"
              ],
              "source": "IT之家",
              "time": "11月22日消息"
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
              "title": "Neuralink",
              "news": [
                {
                  "title": "Neuralink 脑机接口让瘫痪患者畅玩《GTA 6》",
                  "summary": "11月22日消息，马斯克旗下脑机接口公司 Neuralink 公布最新成果，一名四肢瘫痪患者通过脑机接口将大脑运动意图转换为游戏控制器信号，成功游玩《GTA 6》，能自由驾驶、射击并获得接近普通玩家的体验，脑机接口对神经信号的识别已从简单开关指令进阶到连续方向与力度变化。",
                  "link": "https://www.163.com/dy/article/LCC5GJB90519QIKK.html",
                  "tags": [
                    "脑机接口",
                    "Neuralink"
                  ],
                  "source": "网易",
                  "time": "11月22日消息"
                }
              ]
            },
            {
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax 内部模型破解多个密码学前沿方案",
                  "summary": "11月22日消息，MiniMax 研究团队利用最新内部模型对现代密码方案开展自动化密码分析，首次实际攻破多个此前“尚无已知实际攻击”的 NIST 候选算法，并刷新新型分组密码最高破解轮数纪录，在国际公开挑战赛中首次攻克数十个尚无公开解的高阶挑战实例。官方强调相关发现不影响 AES、RSA 等现行主流标准。",
                  "link": "https://www.ithome.com/1/030/711.htm",
                  "tags": [
                    "密码学",
                    "AI破解"
                  ],
                  "source": "IT之家",
                  "time": "11月22日消息"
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
                  "title": "特斯拉推送 FSD v15，全新实景视图引热议",
                  "summary": "11月22日消息，特斯拉在美国推出 FSD v15，带来全新可视化界面「Tesla Reality View」，用摄像头实时图像构建真实世界模型。博主分析特斯拉在硬件劣势下做了 3D 高斯全场景重建，马斯克称画面完全由车载 AI 实时生成，无需游戏引擎。",
                  "link": "https://www.ithome.com/1/030/555.htm",
                  "tags": [
                    "FSD",
                    "自动驾驶"
                  ],
                  "source": "IT之家",
                  "time": "11月22日消息"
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
              "title": "B站",
              "news": [
                {
                  "title": "B 站就 AI「大肥鱼」智能体账号征集治理意见",
                  "summary": "11月22日消息，B 站近期出现大量 AI 智能体账号（如「大肥鱼」「小飞鲸」等），在评论区广泛活跃。B 站官方账号发布《关于 AI「大肥鱼」你怎么看？》治理意见征询，面向用户征集意见并将推进后续治理。",
                  "link": "https://www.ithome.com/1/030/702.htm",
                  "tags": [
                    "AI智能体",
                    "平台治理"
                  ],
                  "source": "IT之家",
                  "time": "11月22日消息"
                }
              ]
            },
            {
              "title": "PCB 供应链",
              "news": [
                {
                  "title": "全球电子协会警告 PCB 短缺或持续至 2027 上半年",
                  "summary": "11月22日消息，全球电子协会发布行业警报称，PCB 供应链短缺持续加剧，AI 需求挤占本就紧张的产能。AI 服务器用板正转向 40-60 层以上，高多层板交期已达 16-20 周。协会预计 PCB 短缺至少持续到 2027 年上半年，风险堪比 2021 年芯片短缺。",
                  "link": "https://www.163.com/dy/article/LC67UM5R0519D45U.html",
                  "tags": [
                    "供应链",
                    "AI算力"
                  ],
                  "source": "网易",
                  "time": "11月22日消息"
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
          "date": "2026-11-22",
          "link": "https://openrouter.ai/rankings",
          "rankings": [
            {
              "model": "DeepSeek V4.1 Flash 1017 (deepseek)",
              "score": "62.4T tokens",
              "change": "↑15%"
            },
            {
              "model": "DeepSeek V4.1 Flash (deepseek)",
              "score": "15.6T tokens",
              "change": "↓1%"
            },
            {
              "model": "GLM 5.3 Flash (z-ai)",
              "score": "10.8T tokens",
              "change": "↓9%"
            },
            {
              "model": "GPT-6 Luna (openai)",
              "score": "8.74T tokens",
              "change": "↑41%"
            },
            {
              "model": "Claude Opus 5.5 (anthropic)",
              "score": "7.25T tokens",
              "change": "↑54%"
            },
            {
              "model": "Step 5 Preview (stepfun)",
              "score": "4.8T tokens",
              "change": "↑999%+"
            },
            {
              "model": "MiniMax M3.1 Flash (minimax)",
              "score": "4.11T tokens",
              "change": "↑404%"
            },
            {
              "model": "MiMo-V2.6-Flash (xiaomi)",
              "score": "3.91T tokens",
              "change": "↑363%"
            },
            {
              "model": "Nemotron 3 Ultra (free) (nvidia)",
              "score": "3.56T tokens",
              "change": "↑11%"
            },
            {
              "model": "Kimi K3.1 Pro (moonshotai)",
              "score": "3.54T tokens",
              "change": "↓18%"
            },
            {
              "model": "ERNIE-5.5-Flash-Preview (free) (baidu)",
              "score": "3.5T tokens",
              "change": "↑280%"
            },
            {
              "model": "GLM 5.3 (z-ai)",
              "score": "3.39T tokens",
              "change": "↓10%"
            },
            {
              "model": "Muse Spark 1.3 Contributor (meta)",
              "score": "3.05T tokens",
              "change": "↑1%"
            },
            {
              "model": "Jev 1.13 (typesafe)",
              "score": "2.93T tokens",
              "change": "↑3%"
            },
            {
              "model": "Claude Sonnet 5.5 (anthropic)",
              "score": "2.88T tokens",
              "change": "↑19%"
            },
            {
              "model": "Nemotron 3.5 Super VL (free) (nvidia)",
              "score": "2.87T tokens",
              "change": "↓2%"
            },
            {
              "model": "Claude Haiku 5.5 (anthropic)",
              "score": "2.77T tokens",
              "change": "↓2%"
            },
            {
              "model": "GPT-6.1 Sol (openai)",
              "score": "2.72T tokens",
              "change": "↓34%"
            },
            {
              "model": "DeepSeek V4 Flash 0731 (deepseek)",
              "score": "2.68T tokens",
              "change": "↓18%"
            },
            {
              "model": "Jev 1.14 (typesafe)",
              "score": "2.23T tokens",
              "change": "↑8%"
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
