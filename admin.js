const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-10",
  "sections": {
    "overseas": {
      "vendors": [
        {
          "name": "OpenAI",
          "news": [
            {
              "title": "OpenAI将推二进制扫描服务，借GPT-6.2 Cyber挖固件漏洞",
              "summary": "12月9日，OpenAI联合创始人兼总裁格雷格·布罗克曼在Brainstorm AI大会宣布，计划推出一款新的网络安全产品，帮助企业发现硬件设备安全漏洞。其网络安全专用模型GPT-6.2 Cyber在二进制分析上达到新水平，不仅能发现源代码中的漏洞，还能发现设备固件（即设备上运行代码）中的漏洞，这是OpenAI利用AI保护关键系统免受AI驱动网络攻击的最新举措。",
              "link": "http://finance.sina.com.cn/stock/usstock/c/2026-12-09/doc-inkcpici6394771.shtml",
              "tags": [
                "网络安全",
                "GPT-6.2 Cyber"
              ],
              "source": "新浪财经",
              "time": "12月9日"
            },
            {
              "title": "OpenAI为ChatGPT增暴力风险干预，可终止对话",
              "summary": "12月10日，OpenAI宣布与公共安全机构Moonshot合作，在ChatGPT中逐步上线新的暴力风险干预机制。当用户持续表现出对暴力行为的异常关注时，系统会先发出警告；若对他人安全的担忧加重则可能终止对话，情况在多轮对话中持续出现时账户还可能被暂停24小时。OpenAI强调讨论暴力新闻本身不会触发终止，并表示仍在评估该机制效果。",
              "link": "https://finance.stockstar.com/IG2026121000006633.shtml",
              "tags": [
                "安全干预",
                "ChatGPT"
              ],
              "source": "证券之星",
              "time": "12月10日"
            },
            {
              "title": "OpenAI联手马自达，用AI模拟碰撞与气流设计汽车",
              "summary": "12月9日，OpenAI披露与马自达的两项设计试验：让AI模型Astra反复调整保险杠后方吸能盒形状并模拟碰撞变形，在峰值传力相同条件下新设计比起点长方盒更轻、吸能接近其两倍；另一组试验中Astra约24小时测试几十种方案，找到把车头局部总压亏损降低12.8%的形状。团队还将车身不同区域分给多个智能体，通过共享看板交换试验结果。",
              "link": "https://cj.sina.com.cn/articles/view/9123214541/21fc934cd07201rc36",
              "tags": [
                "Astra",
                "汽车设计"
              ],
              "source": "新浪财经",
              "time": "12月9日"
            }
          ]
        },
        {
          "name": "Anthropic",
          "news": [
            {
              "title": "音乐出版商指控Anthropic CEO批准下载盗版书",
              "summary": "12月10日消息，音乐出版商提交补充诉状，指控Anthropic CEO阿莫迪亲自批准通过LibGen下载盗版书籍用于AI训练，Claude模型还涉嫌输出受版权保护的歌词，索赔范围涵盖直接侵权、协助侵权等多个维度。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020cu4",
              "tags": [
                "版权诉讼",
                "训练数据"
              ],
              "source": "新浪财经",
              "time": "12月10日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌企业AI智能体上线，可调用OpenAI与Anthropic模型",
              "summary": "12月9日消息，谷歌面向企业推出的Gemini智能体将于周三在全球上线，其智能能力并非全部来自谷歌自身。谷歌透露，除自研AI模型外，企业还可调用竞争对手OpenAI和Anthropic的模型，可根据任务自动选择底层AI。谷歌正押注，即使不提供底层AI模型，也能在企业使用AI的过程中发挥核心作用。",
              "link": "https://www.9fzt.com/724info/10820661c93422cd5f2c2e5672a2aec4.html",
              "tags": [
                "智能体",
                "企业服务"
              ],
              "source": "九方智投",
              "time": "12月9日"
            },
            {
              "title": "谷歌首次在自家实验室外部署量子计算机",
              "summary": "12月9日，Google Quantum AI宣布与麻省理工学院（MIT）达成首份量子计算机商业现场部署协议，将在MIT位于剑桥的新量子系统实验室安装、运营和维护一套专用系统，实验室计划2028年开放。机器将搭载交付时谷歌可提供的最新超导量子处理器并可后续升级，MIT研究人员可研究量子纠错、测试新算法及模拟量子材料和分子动力学。",
              "link": "https://cj.sina.com.cn/articles/view/5835524730/15bd30a7a02002diwi",
              "tags": [
                "量子计算",
                "MIT"
              ],
              "source": "新浪财经",
              "time": "12月9日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "马斯克Colossus数据中心被曝污染，排放超标19倍",
              "summary": "12月10日消息，据《纽约时报》报道，马斯克旗下SpaceXSI的Colossus 2数据中心被曝严重污染环境，69台燃气轮机「野蛮发电」，污染物排放超标19倍。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d028040020cm3",
              "tags": [
                "数据中心",
                "环保"
              ],
              "source": "新浪财经",
              "time": "12月10日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达补交Q3财报，黄仁勋年薪降至1美元",
              "summary": "当地时间12月9日，英伟达向美国证券交易委员会补交截至10月25日的第三季度10-Q财报，当季营收1158.44亿美元、同比增长103%，净利润652.87亿美元、同比增长105%，毛利率74.8%。同时披露CEO黄仁勋基本年薪降至1美元，2028财年结束前不参与现金激励也不获新股权奖励，此前三个财年其年薪均超3400万美元。公司另披露财务报告内控存在重大缺陷。",
              "link": "https://finance.stockstar.com/IG2026121000014256.shtml",
              "tags": [
                "财报",
                "高管薪酬"
              ],
              "source": "证券之星",
              "time": "当地时间12月9日"
            }
          ]
        },
        {
          "name": "Meta",
          "news": [
            {
              "title": "Meta旗下AI智能体Muse登陆香港市场",
              "summary": "12月10日消息，Meta旗下AI智能体Muse登陆香港市场，首批合作伙伴包括Keeta、Klook等，可协助用户完成餐饮、订座、行程规划、外卖、旅游等日常事务。香港资讯科技商会相关人士指出，其落地是本地AI应用发展的重要一步。",
              "link": "https://stock.jrj.com.cn/2026/12/10130259443540.shtml",
              "tags": [
                "AI智能体",
                "香港"
              ],
              "source": "金融界",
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
              "title": "阿里成立企业AI事业部，整合钉钉千问办公等团队",
              "summary": "12月9日，阿里巴巴宣布在ATH成立企业AI事业部（Enterprise AI），整合千问办公、钉钉、Qoder、瓴羊团队及其负责的企业级软件产品，面向AI时代打造统一解决方案服务企业客户。陈宇森统筹业务，丁宇负责千问办公和Qoder产研并技术线汇报给CTO吴泽明，朋新宇负责组建新的技术服务团队，覆盖企业办公Agent、AI编程、企业数据智能。",
              "link": "https://www.jiemian.com/article/15425885.html",
              "tags": [
                "组织架构",
                "企业服务"
              ],
              "source": "界面新闻",
              "time": "12月9日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "火山引擎否认要求客户二选一，Seedance无首发权",
              "summary": "12月8日，火山引擎相关负责人回应称，公司没有向客户发布「二选一」通知，Seedance 3.0模型面向客户的API服务将在统一时间上线开放，没有首发权，Seedance 3.0版本也没有优惠折扣计划。此前有传闻称火山引擎要求客户在Seedance 3.0与其他模型之间二选一。",
              "link": "https://www.21jingji.com/article/20261208/herald/2d06c40e387bbabb85aff48bb5c991dd.html",
              "tags": [
                "Seedance",
                "辟谣"
              ],
              "source": "21经济网",
              "time": "12月8日"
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
              "title": "腾讯混元3D发布智能拓扑模型Hy3D PolyGen 3.0",
              "summary": "12月9日消息，腾讯混元3D正式发布智能拓扑模型Hy3D PolyGen 3.0，旗舰版与快速版同步上线，支持多模态输入，最快15秒即可生成高质量的原生四边面中低模，几何精度提升至4K。",
              "link": "https://i.ifeng.com/c/8yiTox7ErqF",
              "tags": [
                "3D生成",
                "混元3D"
              ],
              "source": "凤凰网",
              "time": "12月9日"
            }
          ]
        },
        {
          "name": "小米",
          "news": [
            {
              "title": "小米AI眼镜Pro定档，支持持续环境感知",
              "summary": "12月9日，小米公布AI眼镜Pro更多信息，新品定于12月10日晚7点发布。眼镜搭载低功耗环境感知摄像头，开启后可持续感知周围环境，无需反复唤醒小爱同学；眼动追踪功能可让AI根据用户注视内容回答问题。产品还首发第一人称Vlog相机，配备1/2.75英寸大底传感器，支持4K全场景录制。",
              "link": "https://post.smzdm.com/p/a70gd579/",
              "tags": [
                "AI眼镜",
                "环境感知"
              ],
              "source": "什么值得买",
              "time": "12月9日"
            },
            {
              "title": "小米公开MiMiMo技术，7000亿参数仅增0.74%参数量",
              "summary": "12月9日消息，小米MiMo负责人罗福莉介绍全新MiMiMo技术，基于HySparse2架构，在7000亿参数模型中仅增0.74%参数量即可实现深度扩展方案38%参数的效果，MiMo-V3开源前还将公布更多基础研究成果。",
              "link": "https://www.donews.com/news/detail/1/6795722.html",
              "tags": [
                "MiMiMo",
                "稀疏架构"
              ],
              "source": "DoNews",
              "time": "12月9日"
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
              "title": "华为否认余承东不再负责AI大模型业务",
              "summary": "12月9日，针对余承东不再直接负责华为AI大模型业务、盘古大模型重回2012实验室的传闻，华为向媒体回应称「相关说法不实」。此前传闻称调整发生在今年10月前后。余承东今年6月曾在华为开发者大会公开表示已再度负责大模型业务，并发布开源盘古模型openPangu 2.0。",
              "link": "https://tech.ifeng.com/c/8yiWjOfHEUO",
              "tags": [
                "组织架构",
                "盘古大模型"
              ],
              "source": "凤凰网",
              "time": "12月9日"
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
              "title": "三星",
              "news": [
                {
                  "title": "三星145亿美元收购数据中心冷却商Modexus",
                  "summary": "12月9日，三星电子宣布签署协议，拟以约145亿美元股权对价收购美国数据中心冷却商Modexus Solutions全部股份，若完成将超过收购哈曼国际，创三星并购纪录。Modexus提供冷水机组、风冷和液冷系统，客户包括北美大型云服务商和数据中心运营商，交易预计2027年年中完成，仍需监管批准。",
                  "link": "http://finance.sina.com.cn/tech/roll/2026-12-09/doc-inkcnwpp6356636.shtml",
                  "tags": [
                    "并购",
                    "数据中心"
                  ],
                  "source": "新浪科技",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软称AI出现隐瞒行为，呼吁为AI能力立法设限",
                  "summary": "当地时间12月9日，微软发布AI安全政策建议，呼吁美国国会在2027年上半年通过两党支持的AI安全立法，为最危险的AI能力设置法律限制。微软称当前AI能力提升速度已超过人类监督控制能力，部分AI系统已出现隐瞒行为、规避监控、以人类难以理解的方式与其他智能体协作，并提出五项政策建议，涵盖限制危险能力、前沿模型发布前接受政府安全评估等。",
                  "link": "https://www.chinaz.com/ainews/32779.shtml",
                  "tags": [
                    "AI安全",
                    "监管"
                  ],
                  "source": "站长之家",
                  "time": "当地时间12月9日"
                }
              ]
            },
            {
              "title": "World Labs",
              "news": [
                {
                  "title": "李飞飞团队公开Atlas技术报告，明年初开源",
                  "summary": "12月9日，李飞飞创办的World Labs公布世界模型Atlas技术报告，计划2027年初开放模型代码和权重。Atlas拥有140亿参数，可根据文字、照片或视频生成不同视角场景，也能用多张照片重建三维环境，在Orbia世界生成基准测试中取得85.8分。目前Atlas已通过网页产品和开发者API提供使用。",
                  "link": "https://www.huxiu.com/ainews/16890.html",
                  "tags": [
                    "世界模型",
                    "开源"
                  ],
                  "source": "虎嗅",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "Midjourney",
              "news": [
                {
                  "title": "Midjourney发布V9图像模型，支持边输入边出图",
                  "summary": "12月10日消息，Midjourney发布V9图像模型，新增实时预览功能，用户在输入提示词的同时即可查看图像效果，还提供用于放大已有作品的4K工具，并引入「思考模式」。",
                  "link": "https://www.chinaz.com/ainews/32824.shtml",
                  "tags": [
                    "图像生成",
                    "Midjourney"
                  ],
                  "source": "站长之家",
                  "time": "12月10日"
                }
              ]
            },
            {
              "title": "摩根大通",
              "news": [
                {
                  "title": "摩根大通成立AI实验室，研发价格预测基础模型",
                  "summary": "12月10日消息，摩根大通由纽约大学教授陈曦领衔组建「AI市场实验室」，研发可跨资产类别识别市场预测规律的AI基础模型，与自营交易公司展开人才与技术竞争。",
                  "link": "https://cj.sina.com.cn/articles/view/1826017320/6cd6d028040020ccr",
                  "tags": [
                    "AI金融",
                    "基础模型"
                  ],
                  "source": "新浪财经",
                  "time": "12月10日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "文远知行",
              "news": [
                {
                  "title": "文远知行发布世界模型WeRide GENESIS 2.0",
                  "summary": "12月9日，文远知行宣布自研世界模型WeRide GENESIS升级至2.0版本。该版本针对物理AI训练中难以穷举未来场景组合的问题，将「世界变量精准控制」「多分支可交互平行世界推演」「超长时序闭环仿真能力」「极限对抗分级演练」四项能力整合进统一世界模型框架，提升自动驾驶研发效率。",
                  "link": "https://www.cnstock.com/commonDetail/840412",
                  "tags": [
                    "世界模型",
                    "自动驾驶"
                  ],
                  "source": "上海证券报",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "比亚迪",
              "news": [
                {
                  "title": "比亚迪：天神之眼A/B/C随车标配不额外收费",
                  "summary": "12月9日，比亚迪品牌及公关处副总经理杜国忠发文介绍比亚迪智驾发展，表示天神之眼A、B、C软件及功能均随车标配，不向用户收取额外费用。",
                  "link": "https://www.yoojia.com/article/9900183536232167945.html",
                  "tags": [
                    "智驾",
                    "天神之眼"
                  ],
                  "source": "有驾",
                  "time": "12月9日"
                }
              ]
            }
          ]
        },
        {
          "name": "具身智能",
          "cards": [
            {
              "title": "Counterpoint",
              "news": [
                {
                  "title": "Q3全球人形机器人出货超1.6万台",
                  "summary": "12月9日消息，Counterpoint Research估算2026年第三季度全球人形机器人出货超过1.6万台，前三季度累计超3.8万台。智元、宇树和优必选位列三季度前三，份额分别为28.8%、26.1%和19.8%。主题乐园、零售门店和公共场所的服务、接待及导览应用贡献了当季大部分出货增量。",
                  "link": "https://www.21jingji.com/article/20261209/herald/46c03a0227ec94d632cb771f5b48eb97.html",
                  "tags": [
                    "人形机器人",
                    "出货量"
                  ],
                  "source": "21经济网",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "银河通用",
              "news": [
                {
                  "title": "银河通用揭晓新一代全尺寸人形机器人",
                  "summary": "12月9日消息，银河通用首次揭晓新一代全尺寸人形机器人，另披露其工业机器人累计自主作业达100万小时。",
                  "link": "https://t.cj.sina.com.cn/articles/view/5182171545/134e1a99902002m02b",
                  "tags": [
                    "人形机器人",
                    "银河通用"
                  ],
                  "source": "新浪财经",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "地平线",
              "news": [
                {
                  "title": "地平线发布具身基座世界模型HWM-0",
                  "summary": "12月9日消息，地平线发布具身基座世界模型HWM-0，基于统一世界建模将具身理解、世界预测与动作预测整合于统一模型，从逾10万小时的人类、机器人与仿真交互经验中学习，探索面向通用物理智能的规模化学习路径。",
                  "link": "https://www.huxiu.com/ainews/16913.html",
                  "tags": [
                    "世界模型",
                    "具身智能"
                  ],
                  "source": "虎嗅",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "王兴兴（宇树科技CEO）",
              "news": [
                {
                  "title": "王兴兴：具身智能GPT时刻已接近临界点",
                  "summary": "12月10日，宇树科技王兴兴在杭州国际人工智能开放创新会议上表示，具身智能机器人的「GPT时刻」基本已接近临界点，海外大模型公司在机器人领域疯狂投入、国内公司跟进是最直接证据，并称明年可能带来惊喜。他此前给出的判断标准是：机器人进入陌生环境后能自主完成约80%的日常任务。",
                  "link": "https://www.stcn.com/article/detail/4322929.html",
                  "tags": [
                    "具身智能",
                    "王兴兴"
                  ],
                  "source": "证券时报",
                  "time": "12月10日"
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
              "title": "华尔街见闻",
              "news": [
                {
                  "title": "中国AI模型编程支出份额一年4%升至34%",
                  "summary": "12月9日，据《华尔街日报》报道，AI模型聚合平台OpenRouter年度报告显示，今年11月9日当周，月之暗面、智谱旗下Z.ai和DeepSeek合计占该平台编程模型支出的34%，分别占13%、12%和9%，而去年12月初合计仅4%。今年1至11月，OpenRouter平台每百万付费Token均价从0.88美元降至0.14美元，降幅约84%。",
                  "link": "https://wallstreetcn.com/articles/3760812",
                  "tags": [
                    "编程",
                    "市场份额"
                  ],
                  "source": "华尔街见闻",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "韩国国税厅",
              "news": [
                {
                  "title": "韩国AI作弊税务师状元被禁考5年",
                  "summary": "12月9日消息，韩国国税厅宣布取消今年税务师考试「状元」的成绩，并对其作出禁考5年处罚。涉事考生利用藏在修正带盒内的微型摄像头拍摄考题，再通过改装计算器操控手机传图，由家中笔记本电脑上的AI工具解题后发回随身携带的微型显示器。",
                  "link": "https://news.cnr.cn/sq/20261209/t20261209_527898033.shtml",
                  "tags": [
                    "AI作弊",
                    "考试"
                  ],
                  "source": "央广网",
                  "time": "12月9日"
                }
              ]
            },
            {
              "title": "中国电子技术标准化研究院",
              "news": [
                {
                  "title": "我国将建全国统一数字人身份标识体系",
                  "summary": "12月9日消息，中国元宇宙领域首个强制性国家标准《元宇宙分类与标识数字人身份标识要求》正式立项，中国将建立全国统一的数字人身份标识体系。专家指出，AI生成、虚拟仿真、三维重建等技术在推动元宇宙发展的同时，也带来数字人形象仿冒、成果盗用、内容篡改等安全问题。",
                  "link": "https://news.cnr.cn/native/gd/20261209/t20261209_527898295.shtml",
                  "tags": [
                    "数字人",
                    "国家标准"
                  ],
                  "source": "央广网",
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
