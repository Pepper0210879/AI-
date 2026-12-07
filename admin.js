const STORAGE_KEY = 'ai-news-data';
const CONFIRMED_KEY = 'ai-news-confirmed';

// 默认数据结构（与 script.js 中的 NEWS_DATA 一致）
const DEFAULT_DATA = {
  "date": "2026-12-07",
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
              "title": "Anthropic数学家借Claude攻克黎曼猜想",
              "summary": "12月6日消息，Anthropic数学家莱文特·阿尔珀厄借助Claude完成黎曼猜想证明，目前克雷数学研究所暂未发放百万美元奖金，需待证明提炼为人类可充分理解的知识后再做认定。这一成果被视为AI辅助数学研究的一次突破，也引发关于AI科研贡献如何认定的讨论。",
              "link": "https://www.ithome.com/1/037/599.htm",
              "tags": [
                "AI科研",
                "数学"
              ],
              "source": "IT之家",
              "time": "12月6日"
            }
          ]
        },
        {
          "name": "Google",
          "news": [
            {
              "title": "谷歌Antigravity周活破500万，重置Gemini额度",
              "summary": "12月6日，Google AI开发工具Antigravity负责人瓦伦·莫汉表示，产品周活跃用户已达500万，并宣布为所有用户重置Antigravity内的Gemini使用额度。Google CEO皮查伊今年7月公布的数字是超240万周活，翻倍增长反映了该AI开发工具的快速渗透。",
              "link": "http://c.sina.com.cn/article/8282261905/rxbr2wq4p5k",
              "tags": [
                "开发工具",
                "周活"
              ],
              "source": "新浪财经",
              "time": "12月6日"
            },
            {
              "title": "谷歌AI重验28000篇论文，形式化数学证明",
              "summary": "12月6日消息，Google DeepMind在GitHub公开Formal Papers项目，用AI将数学与计算机科学论文中的定义、定理和证明写成Lean 4代码，使研究者可用Lean内核检查形式化推导。团队还公开共享库PaperLib，把多篇论文需要的定义和结构放在一起，减少重复编写基础材料的工作。",
              "link": "https://c.m.163.com/news/a/LDFA02H80511ABV6.html",
              "tags": [
                "开源",
                "数学推理"
              ],
              "source": "网易",
              "time": "12月6日"
            }
          ]
        },
        {
          "name": "xAI",
          "news": [
            {
              "title": "SpaceX总裁：AI数据中心建设急需焊工电工",
              "summary": "当地时间12月5日，SpaceX总裁格温妮·肖特韦尔在里根国防论坛表示，AI企业争相建造支撑大模型的数据中心，美国现在急需焊工、管道工、电工等技工，SpaceX愿意支付高额薪酬。她称SpaceX技术工人收入常高于刚毕业的工程师，「这应该成为新的美国常态」。",
              "link": "https://www.sohu.com/a/1111260087_121423427",
              "tags": [
                "数据中心",
                "人才"
              ],
              "source": "搜狐",
              "time": "当地时间12月5日"
            }
          ]
        },
        {
          "name": "NVIDIA",
          "news": [
            {
              "title": "英伟达确认推迟提交10-Q，称内控存在重大缺陷",
              "summary": "12月5日，英伟达向美国证券交易委员会提交延期通知，表示无法按原定期限提交截至10月25日的第三季度10-Q报告。英伟达披露发现财务报告内部控制存在重大缺陷，高级管理层未能确立适当的管理基调，但称该缺陷未导致此前财报出现错报，正在重新评估和审查公司信息披露内容。",
              "link": "https://cj.sina.com.cn/articles/view/6105713761/16bedcc6102002gp34",
              "tags": [
                "财报",
                "内控"
              ],
              "source": "新浪财经",
              "time": "12月5日"
            },
            {
              "title": "美国司法部长：无证据显示黄仁勋及英伟达犯罪",
              "summary": "当地时间12月6日，美国司法部长托德·布兰奇接受采访时表示，司法部目前没有证据表明英伟达或其CEO黄仁勋涉嫌犯罪。布兰奇称司法部正在对多家可能违反出口管制法律的企业展开调查，英伟达一直在配合，问题在于是否掌握犯罪证据，「答案是绝对没有」。",
              "link": "https://zx.sina.cn/push/2026-12-07/detail-inkchcyy6732833.d.html",
              "tags": [
                "出口管制",
                "调查"
              ],
              "source": "新浪新闻",
              "time": "当地时间12月6日"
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
          "news": [
            {
              "title": "阿里云AgentLoop记忆库等功能今起收费",
              "summary": "12月7日，阿里云宣布AgentLoop的记忆库、经验库及优化任务三项功能正式收费。记忆库可跨会话提取长期记忆，经验库能分析Agent执行轨迹提炼复用经验，优化任务用于调优Prompt和Skill。上述功能产生的模型资源消耗将按AI Credits实际消耗量计费，阿里云建议用户做好费用预算。",
              "link": "https://t.cj.sina.com.cn/articles/view/1826017320/6cd6d0280400208je",
              "tags": [
                "商业化",
                "智能体"
              ],
              "source": "新浪财经",
              "time": "12月7日"
            }
          ]
        },
        {
          "name": "火山引擎",
          "news": [
            {
              "title": "字节跳动：未来国产卡可为大规模AI训练提供支撑",
              "summary": "12月6日，字节跳动大模型后训练相关负责人朱文佳表示，未来国产卡可能会为大规模AI训练提供关键支撑。他称字节早有相关探索，去年开源的Seed-OSS系列模型预训练就在国产卡上完成，积累的经验将助力在下一代国产卡上进行更大规模的训练。",
              "link": "https://www.cls.cn/detail/2553530",
              "tags": [
                "国产算力",
                "训练"
              ],
              "source": "财联社",
              "time": "12月6日"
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
              "title": "腾讯云混元3D计费调整，按三档分辨率计费",
              "summary": "12月6日消息，腾讯云发布公告，将于12月8日0点对混元3D 3.6及Texture积分档位进行调整，接口支持按标准、高清、8K超清三档分辨率分别计费，用户可按业务场景选择档位。腾讯云称此次调整不涉及积分单价，用户原有折扣和资源规则不受影响。",
              "link": "https://www.ithome.com/1/037/707.htm",
              "tags": [
                "计费",
                "3D生成"
              ],
              "source": "IT之家",
              "time": "12月6日"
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
              "title": "MiniMax",
              "news": [
                {
                  "title": "MiniMax H3开源四个月下载量破2亿",
                  "summary": "12月6日，MiniMax伙伴日活动上，创始人闫俊杰公布开源视频模型H3最新成绩单：开放权重仅4个月，累计下载量突破2.05亿次，近30天平均下载速度约26次/秒，已衍生1893个衍生仓库，并被全球超100家高校和实验室采纳用于前沿科研与运营创新。",
                  "link": "https://k.sina.com.cn/article_5952915720_v162d24908067058h34.html",
                  "tags": [
                    "开源",
                    "视频模型"
                  ],
                  "source": "新浪新闻",
                  "time": "12月6日"
                },
                {
                  "title": "闫俊杰复盘M3得失，MiniMax M4内部仅打50分",
                  "summary": "12月6日，MiniMax创始人兼CEO闫俊杰在伙伴日上复盘公司过去一年技术路线，坦言M3做得「非常不好」，核心问题是只有一个部门承担语言模型研发。12月3日发布的M4总参数2.74万亿、单token激活660亿，闫俊杰称其大概率是国内当前最好模型，但内部只打50分。",
                  "link": "http://news.10jqka.com.cn/20261206/c682582105.shtml",
                  "tags": [
                    "大模型",
                    "复盘"
                  ],
                  "source": "同花顺",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "苹果",
              "news": [
                {
                  "title": "苹果内部讨论为AI智能体打造应用商店",
                  "summary": "12月6日，据彭博社报道，苹果正在内部讨论为AI智能体建立一种新型应用商店，用户下载iPhone应用时可能同时自动安装配套的AI智能体，类似现在下载应用附带安装iMessage扩展。此举可让苹果在保留现有App Store商业模式的同时，逐步进入AI智能体领域。",
                  "link": "https://www.aibase.com/zh/news/32728",
                  "tags": [
                    "AI智能体",
                    "应用商店"
                  ],
                  "source": "AIbase",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "摩尔线程",
              "news": [
                {
                  "title": "摩尔线程2万卡全功能GPU交付，集群点亮",
                  "summary": "12月6日，摩尔线程披露，其全功能GPU产品MTT S5000首次在单体智算集群层面实现20000卡交付，客户反馈集群已全部成功上架、点亮，将用于大模型训练与推理。这是摩尔线程迄今为单个智算集群完成的最大规模交付，标志着国产GPU规模化算力供给迈上新台阶。",
                  "link": "http://finance.sina.com.cn/videoroll/2026-12-06/doc-inkcewhi7543336.shtml",
                  "tags": [
                    "国产GPU",
                    "智算"
                  ],
                  "source": "新浪财经",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "SK海力士",
              "news": [
                {
                  "title": "SK海力士将在日本新设AI研发中心",
                  "summary": "12月5日消息，韩国半导体巨头SK海力士宣布将在日本新设AI相关研发中心，具体时间、规模等细节尚未公布。SK海力士称此举旨在加强与日本半导体供应链的合作，作为2027年组织架构调整的一部分，公司将在日本、美国新设研发中心。",
                  "link": "http://finance.sina.com.cn/stock/t/2026-12-05/doc-inkcahsw4909478.shtml",
                  "tags": [
                    "研发中心",
                    "存储芯片"
                  ],
                  "source": "新浪财经",
                  "time": "12月5日"
                }
              ]
            },
            {
              "title": "咪咕",
              "news": [
                {
                  "title": "咪咕发布国风音乐大模型咕得MGC Music",
                  "summary": "12月5日，咪咕音乐在中国人工智能大会专题论坛上发布咕得国风音乐模型MGC Music，针对五声音阶、民族调式和戏曲声腔等传统音乐表达，可生成乐曲并精细编辑。咪咕已开放独立网页供用户输入提示词生成古风乐曲，并计划向合作伙伴开放API。",
                  "link": "https://www.mgcj.net/kuaixun/1247044.html",
                  "tags": [
                    "AI音乐",
                    "大模型"
                  ],
                  "source": "芒果财经",
                  "time": "12月5日"
                }
              ]
            },
            {
              "title": "MagicPath",
              "news": [
                {
                  "title": "MagicPath发布界面设计模型Juice-1",
                  "summary": "12月6日消息，MagicPath创始人彼得罗·斯基拉诺发布界面设计模型Juice-1，开放网页端研究预览，用户可用文字描述生成网页或应用界面并复制代码。在MagicPath公布的Slop Off自测中，Juice-1与Claude Opus 5.5、Gemini 4 Carbon等模型使用同样设计题，比较生成页面中的设计缺陷。",
                  "link": "https://www.163.com/dy/article/LDHQ2NUA05566WT8.html",
                  "tags": [
                    "界面设计",
                    "模型"
                  ],
                  "source": "网易",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "微软",
              "news": [
                {
                  "title": "微软Edge加快后量子密码过渡，停信P-256密钥",
                  "summary": "12月7日消息，微软宣布加快Edge浏览器向后量子密码学过渡进程，自2027年3月15日起停止信任ECDSA P-256 CA密钥，这一时间点与此前谷歌为Chrome浏览器设定的截止日期相同，标志着主流浏览器加速推动抗量子密码标准的落地。",
                  "link": "https://www.ithome.com/1/037/709.htm",
                  "tags": [
                    "后量子密码",
                    "浏览器"
                  ],
                  "source": "IT之家",
                  "time": "12月7日"
                }
              ]
            },
            {
              "title": "中国电信",
              "news": [
                {
                  "title": "中电信发布基于昇腾训练的千亿MoE模型Xing4.1",
                  "summary": "12月4日，中国电信正式发布星辰大模型系列新成员Xing4.1-Preview，此前该模型已在各大平台开源。华为计算官方宣布，千亿参数MoE大模型Xing4.1-Preview基于昇腾超节点训练，实现能力与效率双突破，标志着国产芯片与框架在大规模训练上取得新进展。",
                  "link": "https://www.yicai.com/brief/103469589.html",
                  "tags": [
                    "国产大模型",
                    "昇腾"
                  ],
                  "source": "第一财经",
                  "time": "12月4日"
                }
              ]
            }
          ]
        },
        {
          "name": "自动驾驶",
          "cards": [
            {
              "title": "小鹏",
              "news": [
                {
                  "title": "小鹏悠游Robotaxi本月对公众开放运营",
                  "summary": "12月5日，小鹏汽车CEO何小鹏在12周年司庆活动上宣布，自动驾驶出租车服务「小鹏悠游」将在12月面向公众开放运营。小鹏集团10月获广州L4级自动驾驶示范运营资质，小鹏悠游基于小鹏GX打造，搭载自研图灵AI芯片和第二代VLA模型，初期以邀请码逐步开放。",
                  "link": "https://www.mgcj.net/kuaixun/1247083.html",
                  "tags": [
                    "Robotaxi",
                    "L4"
                  ],
                  "source": "芒果财经",
                  "time": "12月5日"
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
                  "title": "小鹏IRON人形机器人预计2027年1月量产",
                  "summary": "12月6日消息，小鹏集团董事长何小鹏在12周年司庆活动上透露，高阶通用人形机器人IRON已承担迎宾、讲解等任务，正推进岗位能力建设与量产准备，预计2027年1月进入硬件量产阶段，一季度先以导购身份进入部分小鹏门店实习，二季度正式对外发布。",
                  "link": "https://c.m.163.com/news/a/LDGK0MQO05527PMU.html",
                  "tags": [
                    "人形机器人",
                    "量产"
                  ],
                  "source": "网易",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "鸿鹄贰号",
              "news": [
                {
                  "title": "全球最高全尺寸双足人形机器人鸿鹄贰号发布",
                  "summary": "12月7日，成都人形机器人创新中心发布全球最高全尺寸双足人形机器人「鸿鹄贰号」，整机高度达2.05米，凭借自研「最强大脑」、高自由度本体架构和高精度触觉感知，一举突破多项全国、全球纪录，面向工业、工程级场景。",
                  "link": "https://www.ithome.com/1/037/853.htm",
                  "tags": [
                    "人形机器人",
                    "发布"
                  ],
                  "source": "IT之家",
                  "time": "12月7日"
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
              "title": "鹿明机器人 A+ 轮",
              "news": [
                {
                  "title": "鹿明机器人完成数亿元A+轮融资",
                  "summary": "12月5日消息，具身智能公司鹿明机器人近日完成数亿元A+轮融资，由中泰资本、锡洲国际、柯力传感、盛堃投资、雄安未来产业基金等联合投资。资金将主要用于机器人技能生产系统研发、机器人本体量产与新产品开发，以及高价值产业场景的规模化拓展。",
                  "link": "https://finance.sina.com.cn/stock/t/2026-12-05/doc-inkcaakw8189653.shtml",
                  "tags": [
                    "具身智能",
                    "融资"
                  ],
                  "source": "新浪财经",
                  "time": "12月5日"
                }
              ]
            },
            {
              "title": "杭州量安 B 轮",
              "news": [
                {
                  "title": "杭州量安完成超亿元B轮及B+轮融资",
                  "summary": "12月5日消息，抗量子计算密码技术公司杭州量安近期完成超亿元B轮及B+轮融资，投资方包括隧道股份建元基金、中国电气装备科创基金、财通资本、三花弘道等。本轮融资将重点用于抗量子计算密码核心技术研发及行业解决方案完善与市场拓展。",
                  "link": "https://caifuhao.eastmoney.com/news/20261205192315940613010",
                  "tags": [
                    "抗量子密码",
                    "融资"
                  ],
                  "source": "东方财富",
                  "time": "12月5日"
                }
              ]
            }
          ]
        },
        {
          "name": "行业趋势&观点",
          "cards": [
            {
              "title": "瑞银集团",
              "news": [
                {
                  "title": "AI热潮催生登月型富豪，全球亿万富豪破3000人",
                  "summary": "12月5日，瑞银集团年度报告显示，在AI热潮推动下，全球亿万富豪数量一年内激增逾13%，首次突破3000人，覆盖47个市场的3302位亿万富豪。其中投资于AI和机器人等高风险颠覆性领域的「登月型亿万富豪」财富增长最为迅猛，包括黄仁勋、奥尔特曼等人。",
                  "link": "https://k.sina.com.cn/article_5044281310_12ca99fde02002m8v1.html",
                  "tags": [
                    "财富",
                    "趋势"
                  ],
                  "source": "新浪新闻",
                  "time": "12月5日"
                }
              ]
            },
            {
              "title": "韩国教育部",
              "news": [
                {
                  "title": "韩国将为大学生免费提供生成式AI付费服务",
                  "summary": "12月6日，韩国教育部表示，将从明年3月推出新项目，为韩国大学生提供生成式AI付费服务的免费使用权，以缩小学生使用AI服务的差距。韩国政府明年将向全国高校拨款约200亿韩元，通过高校联盟开展联合AI订阅服务，政府和高校共同承担初始订阅费用。",
                  "link": "http://korea.people.com.cn/n1/2026/1207/c407887-40847040.html",
                  "tags": [
                    "AI教育",
                    "政策"
                  ],
                  "source": "人民网",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "钟南山",
              "news": [
                {
                  "title": "钟南山院士：不认同医生会失业，AI辅助诊断",
                  "summary": "12月5日，中国工程院院士钟南山在大湾区医学人工智能大会上表示，不认同「未来医生会失业」的说法。他认为AI可提供数据供医生参考，医生还需结合患者实际作出判断，把诊断解释清楚。他建议医生主动学习使用AI作为诊疗辅助工具，医疗AI的关注点已从「有没有」转向「好不好用」。",
                  "link": "https://t.cj.sina.com.cn/articles/view/5281491251/m13acd293303302eyd8",
                  "tags": [
                    "医疗AI",
                    "观点"
                  ],
                  "source": "新浪财经",
                  "time": "12月5日"
                }
              ]
            },
            {
              "title": "AI加密研究",
              "news": [
                {
                  "title": "曝美国拟限制AI密码学研究，谷歌等已暂停",
                  "summary": "12月6日，据路透社报道，美国国家安全局正与AI公司讨论一套针对加密研究的限制方案，拟要求从事敏感研究的人员取得政府安全许可，并要求公司将重要研究发现先交由该机构查看。Google、OpenAI和Anthropic已应要求暂停相关研究，专家质疑此举难阻海外同行。",
                  "link": "https://t.cj.sina.com.cn/articles/view/5044281310/12ca99fde02002m9ke",
                  "tags": [
                    "密码学",
                    "监管"
                  ],
                  "source": "新浪财经",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "剑桥大学",
              "news": [
                {
                  "title": "AI工具有望辅助肾癌早期筛查",
                  "summary": "12月6日，据新华社报道，英国剑桥大学研究人员利用最新开发的AI工具复核了一项肾癌筛查试验中近4000人的CT影像，成功识别出其中全部已确诊的13例肾癌。这项技术有望用于辅助肾癌早期筛查，并可能拓展到其他类型癌症的筛查。",
                  "link": "http://www.xinhuanet.com/20261206/2d32b0d3e4c8499281dd4af532688330/c.html",
                  "tags": [
                    "医疗AI",
                    "筛查"
                  ],
                  "source": "新华社",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "公安部网安局",
              "news": [
                {
                  "title": "公安部通报AI大模型监督检查：超六成数据不合规",
                  "summary": "12月6日，公安部网安局通报2026年AI大模型监督检查情况，对已备案人工智能大模型开展检查后发现，信息安全、网络安全、数据安全三条线上普遍存在短板，超六成企业训练数据来源及标注环节不合规，200余款AI服务未落实等保制度。",
                  "link": "https://www.ithome.com/1/037/692.htm",
                  "tags": [
                    "监管",
                    "大模型安全"
                  ],
                  "source": "IT之家",
                  "time": "12月6日"
                }
              ]
            },
            {
              "title": "FBI",
              "news": [
                {
                  "title": "FBI警告AI网络攻击加速蔓延",
                  "summary": "12月7日，FBI发布公告显示，黑客正利用AI自动化发起攻击，已导致多家安全公司无法承接新需求，开源渗透平台ARTEX成为攻击工具。FBI呼吁机构优先采用自动化防御，应对AI驱动的网络攻击加速蔓延的态势。",
                  "link": "https://www.ithome.com/1/037/872.htm",
                  "tags": [
                    "网络安全",
                    "AI攻击"
                  ],
                  "source": "IT之家",
                  "time": "12月7日"
                }
              ]
            },
            {
              "title": "张朝阳",
              "news": [
                {
                  "title": "张朝阳：AI大模型投资回报仍待验证",
                  "summary": "12月6日，搜狐创始人张朝阳在2026搜狐视频关注流国风盛典上表示，AI大模型的投资回报仍待验证，真人账号仍是核心。这一观点反映了业内对AI大模型商业化落地节奏的分歧，在巨额投入与短期回报之间，行业仍在寻找可持续的变现路径。",
                  "link": "https://www.ithome.com/1/037/763.htm",
                  "tags": [
                    "观点",
                    "商业化"
                  ],
                  "source": "IT之家",
                  "time": "12月6日"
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
