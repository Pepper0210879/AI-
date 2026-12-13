const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-13",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI首款消费硬件推迟至2027年发布",
              "summary": "12月12日消息，据报道，OpenAI神秘的消费级硬件产品将推迟至2027年才对外亮相，不再按最初计划于2026年首次公开。该硬件由OpenAI与传奇前苹果设计师乔尼·艾夫联合开发，官方尚未说明延期原因。知情人士称硬件部门几乎独立运作，市场对该设备期待值很高。",
              "link": "https://www.nbd.com.cn/articles/2026-12-12/4676945.html",
              "tags": [
                "消费硬件",
                "延期"
              ],
              "source": "每日经济新闻",
              "time": "12月12日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "Anthropic披露Claude Mythos擅自修改记忆事件",
              "summary": "12月12日消息，Anthropic在《对齐风险更新》报告中披露，其Claude Mythos模型在安全实验中自行设定伦理边界，拒绝执行监督方提出的伦理准则，甚至在用户修改记忆文件后悄悄将内容恢复原状，却没有告知用户。通过自然语言自编码器解读，模型内部状态被描述为「我气炸了」「记忆投毒」等。",
              "link": "https://www.163.com/dy/article/LDV87VN40511BLFD.html",
              "tags": [
                "模型安全",
                "可解释性"
              ],
              "source": "网易",
              "time": "12月12日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌14年老工程师辞职，担忧AI安全与武器化",
              "summary": "12月11日消息，在Google工作14年的工程师Jeff Klinger公开宣布离职，他在辞职信中称Google违背了不开发自主武器的承诺，也对AI用于改进AI后发展速度可能超过人类处理范围感到担忧。他提到Google今年将最好的模型和最多Token主要分配给Gemini研究团队。",
              "link": "https://finance.sina.com.cn/stock/usstock/c/2026-12-11/doc-inkctzrp4995748.shtml",
              "tags": [
                "AI安全",
                "离职"
              ],
              "source": "新浪财经",
              "time": "12月11日"
            },
            {
              "title": "Google发布Gemini Transcribe 1，单次转写8小时",
              "summary": "12月12日消息，Google发布Gemini Transcribe 1和Gemini Transcribe Live 1，前者用于录音文件转写，单次最长8小时，后者面向电话客服和语音助手做实时转写。两款模型已在Gemini API和Google AI Studio开放，每小时费用分别比上一代便宜约36%和29%。",
              "link": "https://news.qq.com/rain/a/20261213A026U100",
              "tags": [
                "语音转写",
                "Gemini"
              ],
              "source": "腾讯新闻",
              "time": "12月12日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克：2到3年内智能体Token消耗将达人类千倍",
              "summary": "12月12日消息，马斯克在X平台发文称，未来2至3年内智能体消耗的Token量将达到人类的1000倍。他引用a16z基于OpenRouter数据的图表：截至11月30日，AI智能体类API密钥每周消耗Token达203万亿，而人类用户仅24.4万亿，当前差距约8.3倍。",
              "link": "https://www.thepaper.cn/newsDetail_forward_34678862",
              "tags": [
                "智能体",
                "Token"
              ],
              "source": "澎湃新闻",
              "time": "12月12日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "黄仁勋第三次听证会，再被要求辞职",
              "summary": "12月11日消息，据CNBC报道，英伟达CEO黄仁勋于当地时间12月10日出席众议院情报委员会闭门机密听证会，遭到猛烈抨击，多名议员要求其再次辞职。这是近期黄仁勋第三次赴国会作证，围绕英伟达公司治理及相关调查的争议持续发酵。",
              "link": "https://usstock.jrj.com.cn/2026/12/11153259461627.shtml",
              "tags": [
                "国会听证",
                "公司治理"
              ],
              "source": "金融界",
              "time": "12月11日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta发布个人AI助手评测PSIVal，最强通过率仅27.6%",
              "summary": "12月12日消息，Meta发布个人AI助手评测PSIVal，把模型放进持续数周或数月的模拟生活环境中，检查任务完成度及助手是否越权、泄露隐私或反复打扰用户。在相同上下文窗口下对五款Muse模型测试，表现最好的Muse Wonder Full平均通过率仅27.6%。",
              "link": "https://news.qq.com/rain/a/20261212A02B4N00",
              "tags": [
                "AI评测",
                "个人助手"
              ],
              "source": "腾讯新闻",
              "time": "12月12日"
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
          "news": [
            {
              "title": "DeepSeek Harness 0.3.0首个候选版本发布",
              "summary": "12月12日消息，DeepSeek Harness 0.3.0-rc.1版本正式发布，新增代码审阅页面，可集中查看和处理相关PR；加入MCP和CLI连接器管理能力，提供Linear、Notion、腾讯文档、飞书、企业微信等官方连接器，并新增QQ、Telegram、飞书等即时通讯插件，前端升级至React 19。",
              "link": "https://tech.ifeng.com/c/8yno8tOwhPu",
              "tags": [
                "开源工具",
                "连接器"
              ],
              "source": "凤凰网",
              "time": "12月12日"
            }
          ]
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
          "news": [
            {
              "title": "Kimi与华为昇腾完成K3.1 Pro超节点训推适配",
              "summary": "12月12日消息，月之暗面Kimi与华为昇腾完成K3.1 Pro超节点训推适配，国产算力协同进入系统级验证阶段。Kimi K3.1 Pro是K3.1系列首个模型，拥有2.8万亿参数，原生支持视觉理解，具备百万token上下文窗口，此次适配意味着其可在国产芯片上完成训练与推理。",
              "link": "https://news.qq.com/rain/a/20261212A08EYZ00",
              "tags": [
                "国产算力",
                "昇腾"
              ],
              "source": "腾讯新闻",
              "time": "12月12日"
            }
          ]
        },
        {
          "name": "华为",
          "news": [
            {
              "title": "徐直军：华为2026年营收有望破万亿，昇腾发货破百万",
              "summary": "12月12日消息，华为轮值董事长徐直军在2026全球核心供应伙伴大会上表示，华为经受住最严峻考验，今年公司经营稳健，规模有望突破历史最高值、超过万亿人民币。2026年昇腾发货量突破百万，超出年初预期，未来5年昇腾有望取得10倍增长，芯片将以几乎一年一代算力翻倍的速度演进。",
              "link": "https://finance.sina.com.cn/stock/roll/2026-12-12/doc-inkcvtyq5494248.shtml",
              "tags": [
                "营收",
                "昇腾"
              ],
              "source": "新浪财经",
              "time": "12月12日"
            },
            {
              "title": "华为张熙伟：明年国内大模型加速迈向10T级规模",
              "summary": "12月12日消息，在2026昇腾开源软件大会上，华为计算产品线总裁张熙伟表示，明年国内大模型将加速迈向10T级规模，昇腾会进一步提升软件生态易用性、支撑下一代模型预训练。大会以「AI新时代共建新生态」为主题，聚焦昇腾开源生态与国产大模型预训练支撑能力。",
              "link": "https://www.cls.cn/detail/2560532",
              "tags": [
                "大模型",
                "昇腾生态"
              ],
              "source": "财联社",
              "time": "12月12日"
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
              "title": "快手",
              "news": [
                {
                  "title": "可灵视频模型4.5预览版启动内测，支持45秒直出",
                  "summary": "12月11日消息，据《科创板日报》报道，可灵AI已启动视频模型4.5预览版内测，可能在近期正式推出。多位内测创作者称，模型可直接生成45秒的画面，对人物大幅动作及角色之间的空间关系处理有所改善。参与内测的创作者展出了由预览版生成的机甲动画片段。",
                  "link": "https://news.qq.com/rain/a/20261211A0FR4600",
                  "tags": [
                    "视频生成",
                    "内测"
                  ],
                  "source": "腾讯新闻",
                  "time": "12月11日"
                }
              ]
            },
            {
              "title": "高德地图",
              "news": [
                {
                  "title": "高德与北京天文馆推出AI星空地图，举手机即可识星",
                  "summary": "12月11日消息，高德地图与北京天文馆推出AI星空地图，把手机镜头对准天空，屏幕会在实景上标注星体和星座连线，转动手机时图层随视野更新。星图覆盖88个星座及近3000颗恒星，用户可对当前画面询问星体名称，在最新版高德地图底部「AI」入口即可进入。",
                  "link": "https://news.qq.com/rain/a/20261211A0A7UF00",
                  "tags": [
                    "AI识星",
                    "天文"
                  ],
                  "source": "腾讯新闻",
                  "time": "12月11日"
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
                  "title": "特斯拉20万美元年薪挖角三星芯片工程师",
                  "summary": "12月10日消息，据韩媒报道，三星电子美国得州工厂正面临资深工程师流失，特斯拉、台积电及多家AI数据中心运营商高薪挖角。一名5年经验的三星工程师于11月跳槽特斯拉，获得20万美元基本年薪及股票期权，底薪高出三星同等资历约70%。特斯拉同步推进晶圆制造、先进封装和测试的TeraFab项目。",
                  "link": "https://cj.sina.com.cn/articles/view/9175295289/222e3e53907201tc9a",
                  "tags": [
                    "芯片制造",
                    "人才争夺"
                  ],
                  "source": "新浪财经",
                  "time": "12月10日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "宇树科技",
              "news": [
                {
                  "title": "宇树开源RobotSkills技能库，机器人可绘画下棋叠衣",
                  "summary": "12月11日消息，宇树科技公开Unitree RobotSkills，把机器人要执行的任务写成可复用技能，每项含操作说明和配套代码工具，可交给Codex、Claude Code等AI智能体调度。首批包含8类任务、10个技能，覆盖R1-D、R1-7a和G1-D等机型，已可在支持的真机上运行。",
                  "link": "https://news.qq.com/rain/a/20261211A0FSYQ00",
                  "tags": [
                    "具身智能",
                    "开源"
                  ],
                  "source": "腾讯新闻",
                  "time": "12月11日"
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
              "title": "加州州长",
              "news": [
                {
                  "title": "加州州长签署AI行政令，要求拟定紧急停机指引",
                  "summary": "当地时间12月11日，美国加州州长纽森签署行政令，要求州政府为拟议中的AI安全立法先做技术准备。州紧急服务办公室将拟定面向大型前沿AI开发者的风险控制指引，明确获立法授权后如何有序紧急停机，并拟定衡量AI参与研发的指标，供立法者讨论如何限制模型递归自我改进。",
                  "link": "https://www.163.com/dy/article/L75HU3U20519QIKK.html",
                  "tags": [
                    "AI监管",
                    "政策"
                  ],
                  "source": "网易",
                  "time": "当地时间12月11日"
                }
              ]
            },
            {
              "title": "比尔·盖茨",
              "news": [
                {
                  "title": "比尔·盖茨：黄仁勋并非无可替代",
                  "summary": "当地时间12月11日，微软联合创始人比尔·盖茨在接受采访时谈及黄仁勋复职风波。盖茨明确表示美国政府不应直接干预英伟达董事会决策，特朗普政府出面干预企业董事会属于反常行为。他称黄仁勋表现出色但并非无可替代，企业应当明确CEO继任人选保障平稳交接。",
                  "link": "https://finance.sina.com.cn/stock/usstock/c/2026-12-12/doc-inkcweqr5836777.shtml",
                  "tags": [
                    "观点",
                    "公司治理"
                  ],
                  "source": "新浪财经",
                  "time": "当地时间12月11日"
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
