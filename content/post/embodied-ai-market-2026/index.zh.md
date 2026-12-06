---
title: "2026 具身智能市场：谁在卖机器人，谁在卖机器人的大脑？"
date: 2026-12-07T00:00:00+08:00
categories: [market]
summary: "以 2026 年 12 月 4 日收盘为截面，对比上市机器人公司、互联网大厂和基模公司的市值，拆解财报、融资与具身布局。"
tags:
  - 具身智能
  - 机器人
  - 行业分析
---

2026 年末，宇树科技的市值约为极智嘉的 **44 倍**，但宇树前三季度营收为 **18.17 亿元人民币**，极智嘉仅上半年就做到了 **12.84 亿元人民币**。市值和收入的差距，说明市场在给不同的东西定价：仓储自动化公司主要靠已经能交付的系统收钱，人形机器人公司还承载着对新工位、新客户和通用控制能力的预期。两家公司报告期不同，这组数字用来观察量级。 [宇树行情](https://stockanalysis.com/quote/sha/688836/market-cap/) · [宇树三季报](https://static.cninfo.com.cn/finalpage/2026-10-29/1225637442.PDF) · [极智嘉行情](https://stockanalysis.com/quote/hkg/2590/) · [极智嘉中期业绩](https://www.geekplus.com/resources/news/subscription-based-services-boom-geek-reports-2026-interim-results-orders-up-35.5-breakthroughs-across-the-business-spectrum)

另一组反差在美国。做仓储人形机器人的 Agility Robotics 已经上市，2026 年前三季度确认的净销售额只有 **36.1 万美元**。仍为私营公司的 Figure 在上一轮公开披露中获得超过 **10 亿美元的承诺资本**。前者衡量已经确认的销售，后者反映投资人愿意出资支持的研发和扩张。把这两列数字放在一起，才看得清行业离规模化交付还有多远。 [Agility 注册文件](https://investors.agilityrobotics.com/static-files/0e64b5b6-ef81-4eb9-ab52-e0c054972615#page=51) · [Figure 融资公告](https://www.figure.ai/news/series-c)

## 一、按客户付费的对象划分公司

本文把具身智能定义为能通过实体设备感知环境、做出决策并采取动作的系统。人形机器人是其中一类。本体、模型、仓储系统和数据工具都可以进入样本，传统自动化与配送设备作为相邻参照。同一家公司可以跨越多层，分类以它对客户的主要交付为准。

| 类型 | 代表公司或产品 | 客户买什么 | 最该跟踪的指标 |
| --- | --- | --- | --- |
| 通用本体与全栈人形 | 宇树、优必选、Figure、Apptronik、Agility、智元、银河通用 | 整机、落地集成、维护或机器人即服务（RaaS） | 付费在役台数、每台有效作业时长、接管频率、跨站点复购 |
| 垂直场景系统 | 极智嘉、Symbotic、Amazon Robotics、美团自动配送 | 仓储系统、履约能力或配送服务 | 上线工期、吞吐量、每单成本、运维开支 |
| 工业本体和核心部件 | 越疆、FANUC、安川电机、绿的谐波 | 协作臂、工业机器人、控制器、伺服和减速器 | 出货、良率、稼动率、客户集中度 |
| 具身模型与控制软件 | Physical Intelligence、Skild AI、Gemini Robotics、Qwen-Robot、腾讯 Tairos | 模型 API、授权、部署工具或应用层方案 | 新本体适配时间、上线后的任务成功率、推理成本、付费部署规模 |
| 数据、仿真与算力 | NVIDIA Isaac、Cosmos、Jetson，Figure Index | 仿真、合成数据、训练和边缘计算，或自用的训练数据 | 真机数据采集成本、仿真到真机迁移表现、端侧延迟和算力利用率 |

仓库里按固定路线搬箱子，和在陌生公寓里把陌生物体放进正确的柜子，都是物理任务，但客户愿意为它们付费的理由不同。前者有稳定节拍，容易和传送带或人工班组比较成本。后者要求跨物体、房间和指令泛化，出了错也更难靠固定流程恢复。这种差异比设备是否有双足更能解释商业化速度。 [极智嘉仓储部署](https://www.geekplus.com/resources/news/lpp) · [Physical Intelligence 跨本体研究](https://www.pi.website/download/pi07.pdf) · [Figure Index](https://www.figure.ai/index-app)

工业机器人有一条可用于比较的基线。国际机器人联合会（IFR）统计，2025 年全球新增工业机器人 **60.33 万台**，同比增 **11%**，其中中国约 **35.42 万台**。按 IFR 的统计口径，全球工业机器人市场金额为 **186 亿美元**。这些数据衡量了工业自动化已经形成的需求。通用人形、仓储移动机器人和具身模型各有自己的统计边界。 [IFR《World Robotics 2026》](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf#page=4)

## 二、同一天收盘，资本市场给了多大的估值？

取 **2026 年 12 月 4 日** 各市场本地收盘附近的股权总市值。港股按中国外汇交易中心当日中间价换算，1 港元约合 0.856 元人民币，1 美元约合 6.705 元人民币。下表统一为**亿美元**，按量级取整或保留一位小数。市值覆盖整个上市集团。对多股类公司只计一次，同一集团的港股、美股也只取一个报价口径。 [中国外汇交易中心](https://www.chinamoney.org.cn/english/bmkcpr/index.html?tab=2)

| 分组 | 公司 | 代码 | 原币总市值 | 约合亿美元 | 行情 |
| --- | --- | --- | ---: | ---: | --- |
| 具身整机 | 宇树科技 | 688836.SH | 2,868 亿元人民币 | 428 | [宇树](https://stockanalysis.com/quote/sha/688836/market-cap/) |
| 仓储机器人系统 | Symbotic | SYM | 238 亿美元 | 238 | [Symbotic](https://stockanalysis.com/stocks/sym/market-cap/) |
| 具身整机 | 优必选 | 9880.HK | 294 亿港元 | 37.5 | [优必选](https://stockanalysis.com/quote/hkg/9880/) |
| 仓储人形机器人 | Agility Robotics | AGLT | 20.7 亿美元 | 20.7 | [Agility](https://stockanalysis.com/stocks/aglt/) |
| 仓储机器人系统 | 极智嘉 | 2590.HK | 75.6 亿港元 | 9.7 | [极智嘉](https://stockanalysis.com/quote/hkg/2590/) |
| 协作臂与具身机器人 | 越疆 | 2432.HK | 69.6 亿港元 | 8.9 | [越疆](https://stockanalysis.com/quote/hkg/2432/market-cap/) |
| 互联网与云 | Alphabet | GOOGL | 3.51 万亿美元 | 35,100 | [Alphabet](https://stockanalysis.com/stocks/googl/) |
| 电商与云 | Amazon | AMZN | 2.75 万亿美元 | 27,500 | [Amazon](https://stockanalysis.com/stocks/amzn/) |
| 互联网与云 | 腾讯 | 0700.HK | 3.01 万亿港元 | 3,840 | [腾讯](https://stockanalysis.com/quote/hkg/0700/) |
| 电商与云 | 阿里巴巴 | 9988.HK | 1.66 万亿港元 | 2,120 | [阿里巴巴](https://stockanalysis.com/quote/hkg/9988/market-cap/) |
| 本地生活 | 美团 | 3690.HK | 3,947 亿港元 | 504 | [美团](https://stockanalysis.com/quote/hkg/3690/market-cap/) |
| 算力平台 | NVIDIA | NVDA | 3.35 万亿美元 | 33,500 | [NVIDIA](https://stockanalysis.com/stocks/nvda/) |
| 汽车与能源 | Tesla | TSLA | 1.62 万亿美元 | 16,200 | [Tesla](https://stockanalysis.com/stocks/tsla/) |
| 通用基模 | Anthropic | ANT | 1.72 万亿美元 | 17,200 | [Anthropic](https://stockanalysis.com/stocks/ant/) |
| 通用基模 | 智谱（Z.AI） | 2513.HK | 1,768 亿港元 | 226 | [智谱](https://stockanalysis.com/quote/hkg/2513/market-cap/) |
| 通用基模 | MiniMax | 0100.HK | 543 亿港元 | 69.3 | [MiniMax](https://stockanalysis.com/quote/hkg/0100/market-cap/) |

宇树达到该截面美团市值的约 **85%**，约为腾讯的 **九分之一**。在另一端，Anthropic 约为宇树的 **40 倍**，智谱则和 Symbotic 处于同一个量级。基模与具身在两个方向上都存在很大的估值跨度，取决于公司能从多少市场获得收入，以及市场对未来利润的预期。集团市值还包含广告、电商、云、芯片、整车等业务，把它们合计成「具身市场规模」会重复计算产业链，也会把无关业务算进去。

Anthropic 已于 2026 年 11 月 19 日在纳斯达克交易。OpenAI 在 2026 年 3 月公开披露 **8,520 亿美元投后估值**，同轮为 **1,220 亿美元承诺资本**。彭博社 11 月报道，OpenAI 又以 **1.25 万亿美元估值**完成新融资的一部分，金额约 **110 亿美元**。这些是不同时间、不同披露口径的私募数据。 [Anthropic 上市公告](https://www.anthropic.com/news/ipo-close) · [OpenAI 融资公告](https://openai.com/index/accelerating-the-next-phase-ai/) · [彭博社 11 月报道](https://www.bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value)

## 三、财报里的三道门槛：验收、毛利和回款

| 公司与报告期 | 营收与利润 | 如何理解 |
| --- | --- | --- |
| 宇树科技，2026 年前三季度 | 营收 **18.17 亿元人民币**，同比增 55.7%。归母净利 **3.87 亿元**，同比增 270.5%。扣非归母净利 **3.49 亿元**，同比降 18.8%。经营现金流净额 **1.94 亿元**，同比降 54.7% | 集团经营现金流为正，但只看归母利润增速会高估改善幅度。招股书还显示，2025 年人形出货 **5,511 台**、销量 **5,215 台**，差额涉及签收和验收。 [三季报](https://static.cninfo.com.cn/finalpage/2026-10-29/1225637442.PDF) · [招股书](https://static.cninfo.com.cn/finalpage/2026-08-14/1225472621.PDF#page=146) |
| 优必选，2026 年上半年 | 营收 **12.69 亿元人民币**，同比增约 104%。全尺寸具身人形产品及服务收入 **5.90 亿元**，占比 **46.5%**。综合毛利率 **44.7%**，期内净亏损 **3.39 亿元** | 人形业务已经进入收入主体。用集团数字解释经营杠杆时，还要计入其他产品和锋龙股份并表的影响。 [中期业绩公告](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0828/2026082801691.pdf) |
| 越疆，2026 年上半年 | 营收 **3.16 亿元人民币**，同比增 106.6%，毛利率 **47.4%**。具身智能机器人业务收入 **4,520 万元**，占 **14.3%**。期内净亏损 **1.08 亿元** | 协作臂和工业工位提供渠道，新具身业务还只占一部分。同期研发费用占营收 **32.1%**，规模增长尚未消化费用扩张。 [中期业绩公告](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082400904.pdf) |
| 极智嘉，2026 年上半年 | 营收 **12.84 亿元人民币**，同比增 25.3%，毛利率 **35.8%**，调整后净亏损同比收窄 32.1%。新签订单 **23.85 亿元** | 新签订单体现需求，软件部署、验收和回款决定何时兑现。公司另行剔除具身研发开支后计算的亏损，用于观察存量业务，仍属于调整口径。 [中期业绩](https://www.geekplus.com/resources/news/subscription-based-services-boom-geek-reports-2026-interim-results-orders-up-35.5-breakthroughs-across-the-business-spectrum) |
| Symbotic，2026 财年 | 营收 **28 亿美元**，同比增 25%。合并净利润 **1.33 亿美元**，期末现金及现金等价物约 **20 亿美元** | 大型仓储系统已经能贡献利润。文中引用合并净利润，若要与母公司股权市值算市盈率，需改用归属于普通股股东的利润并核对公司股权结构。 [全年业绩](https://ir.symbotic.com/static-files/1d378ad5-b290-427b-983e-86030712cad9) |
| Agility Robotics，2026 年前三季度 | 净销售额 **36.1 万美元**，上年同期 173.9 万美元。净亏损 **4.59 亿美元**，经营活动耗用现金 **1.32 亿美元** | 股份支付等因素扩大了会计亏损，经营现金流更贴近这段时间的实际资金消耗。销售额还处于早期规模，估值很难用当期收入解释。 [S-1/A](https://investors.agilityrobotics.com/static-files/0e64b5b6-ef81-4eb9-ab52-e0c054972615#page=51) |

如果一家公司卖的是整机，我会同时看**出货、验收、复购**。如果卖机器人即服务，我更关心单台机器在一个班次里能稳定完成多少次合格作业。用下面这个口径，才能把人形机器人和机械臂、移动机器人或人工放到同一张成本表里。

> 每次合格作业成本 =（设备折旧或租金 + 集成 + 维护 + 人工接管 + 停机损失）÷ 可计费的合格作业次数

这个分母很重要。机器人售价下降一半，如果高频故障让有效工作量也下降一半，每次合格作业的硬件成本就没有改善。仓储系统通常还能通过缩短上线时间和提高整站吞吐量节省成本。通用人形的优势则要在多个工位共享同一套本体和技能之后才有机会体现。

## 四、融资流向哪里？

以下只选公开金额清晰的事件。总募资、净募资、承诺资本和投资者出资属于不同口径。估值反映交易定价，各笔金额也不能相加当作行业总融资。

| 公司 | 日期与事件 | 披露金额 | 观察 |
| --- | --- | --- | --- |
| 宇树科技 | 2026 年 8 月科创板 IPO | **约 60.99 亿元人民币总募资**。发行价 150.80 元，约 4,045 万股，全部为新股 | 产业化与研发可以使用实际发行募集的资金，上市后股价上涨形成的是股权市值。 [上市公告书](https://static.cninfo.com.cn/finalpage/2026-08-18/1225478658.PDF#page=33) |
| 优必选 | 2025 年三次 H 股配售 | 三次分别净募资 **8.76 亿、24.10 亿、30.56 亿港元**，合计 **约 63.42 亿港元** | 连续配售提供研发和扩张资金，也增加了股本。评估每股回报时需要考虑稀释。 [配售与资金用途](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0828/2026082801691.pdf#page=28) |
| 极智嘉 | 2025 年 7 月香港 IPO | **约 27.12 亿港元总募资**，含发售规模调整选择权，未计后续超额配售 | 上市募资支持仓储业务扩张。订单增长对现金的贡献仍取决于交付和收款。 [全球发售结果](https://www.hkexnews.hk/listedco/listconews/sehk/2025/0708/2025070801126.pdf) |
| 越疆 | 2024 年 12 月香港 IPO | 初始净募资 **约 6.81 亿港元**，2025 年 1 月部分行使超额配售权再带来 **约 0.75 亿港元** | 这笔款项为集团层面募资，不能直接视为对全尺寸人形机器人的专项投入。 [越疆年报](https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0425/2025042504041.pdf#page=43) |
| Agility Robotics | 2026 年 11 月完成 SPAC 合并 | **约 3.65 亿美元交割总收入**，其中 **约 2.01 亿美元**来自 PIPE，即上市相关私募配售 | 6 月公告预计总收入超过 6.20 亿美元，交割数字较低。分析融资能力时，以实际交割文件更新公告时的数字。 [6 月交易公告](https://investors.agilityrobotics.com/news-releases/news-release-details/agility-robotics-go-public-through-merger-churchill-capital-corp) · [交割后 S-1](https://investors.agilityrobotics.com/static-files/00b16c4b-22e8-4b6b-86d7-87e9a7ea81c8#page=55) |
| Figure | 2025 年 9 月 C 轮 | **超 10 亿美元承诺资本**，投后估值 **390 亿美元** | 资金覆盖本体、生产、数据和 Helix。2026 年另披露的 35 亿美元初始算力承诺是合作支出规模，不能并入股权融资。 [C 轮公告](https://www.figure.ai/news/series-c) · [Nscale 合作](https://www.figure.ai/news/figure-and-nscale-sign-strategic-partnership) |
| Apptronik | 2026 年 2 月 A 轮追加融资 | **5.20 亿美元本次追加**，全 A 轮 **超过 9.35 亿美元** | Google、Mercedes-Benz 等原投资人追加，John Deere 等新投资人参与。追加已含于全 A 轮。 [Apptronik 公告](https://apptronik.com/news-collection/apptronik-closes-over-935-million-series-a) |
| Skild AI | 2026 年 1 月 C 轮 | **14 亿美元**，估值 **超过 140 亿美元**，由软银领投 | 通用控制模型也能获得与头部整机公司同一量级的单轮资本。其商业价值仍取决于不同本体上的落地效果和付费客户。 [Skild AI 公告](https://www.skild.ai/blogs/series-c) |
| 银河通用 | 2026 年 3 月公布的新一轮 | **25 亿元人民币**，投资方包括国家人工智能产业投资基金、中国石化及上汽集团金控等 | 同时有产业资本和政策性资本参与。投资关系只能说明合作机会，采购合同和回款需要另外验证。 [中国基金报转述公司公告](https://finance.eastmoney.com/a/202603023658287312.html) |

Physical Intelligence 也是通用控制模型的重要样本。CapitalG 确认于 2025 年参与 B 轮，公司于 2026 年 10 月上线训练与推理 API 测试版。媒体还报道过新一轮融资磋商，本文没有把讨论金额记为已交割融资。Figure、Apptronik、Skild AI 及上述未公开可比财报的公司，其融资额度用来比较研发与扩张所能调动的资本，无法据此推导营收、利润或现金余额。 [CapitalG 投资记录](https://capitalg.com/portfolio/physical-intelligence/) · [Pi API 公告](https://www.pi.website/blog/api-beta) · [融资磋商报道](https://finance.yahoo.com/technology/ai/articles/physical-intelligence-talks-raise-1b-202852726.html)

同一个客户也可以同时提供股权资金和开发付款。沃尔玛在 2022 年行使认股权证，以 **约 1.04 亿美元**认购 Symbotic 上市前主体的权益。双方 2025 年的商业协议另约定 **5.20 亿美元开发付款**，其中 **2.30 亿美元**已在相关收购交割时支付。协议还包含以达到性能标准为条件的 400 套系统采购承诺。股权投入分享公司长期收益，开发付款则与具体客户的验收标准和部署进度绑定。 [股权投资披露](https://ir.symbotic.com/static-files/8ba04eb9-bc1c-43f7-95f4-6607205328da#page=53) · [商业协议交割公告](https://ir.symbotic.com/news-releases/news-release-details/symbotic-completes-acquisition-walmarts-advanced-systems-and) · [Symbotic 10-K](https://ir.symbotic.com/static-files/a07466bc-96d1-484b-98fc-3efe41d3b8fb#page=17)

## 五、大厂在具身智能里各自争什么？

### 互联网大厂：场景、渠道和云服务

| 玩家 | 已公开的布局 | 能验证什么 |
| --- | --- | --- |
| **Amazon** | 自营履约中心运行超过 **100 万台**机器人，覆盖存放、拣选、分拣和转运。AWS 另提供面向外部客户的 Physical AI 工具链。 | 自有仓库能验证真实吞吐与单位履约成本，机器人总量涵盖多种专用设备。AWS 则能在无法控制客户硬件的情况下销售训练和部署服务。 [股东信摘录](https://www.aboutamazon.com/news/innovation-at-amazon/amazon-ceo-andy-jassy-robotics-rural-delivery-broadband) · [AWS 工具链](https://www.aboutamazon.com/news/aws/aws-physical-ai-toolchain-build-intelligent-machines) |
| **阿里巴巴** | 通义发布 Qwen-Robot Suite，涵盖具身感知和操控模型，并推进 Qwen 与硬件厂商集成。 | 对阿里而言，接入不同本体有利于扩大模型和云的使用量。想判断部署深度，可以看实际运行的是语音交互、任务规划，还是闭环动作控制。 [Qwen-Robot Suite](https://www.alibabacloud.com/blog/entering-the-physical-ai-era-introducing-the-qwen-robot-suite_603261) · [硬件生态](https://www.alibabacloud.com/blog/qwen-enables-rapidly-expanding-ai-hardware-ecosystem_603348) |
| **腾讯** | Robotics X、福田实验室与混元团队推进 Tairos 和 Apexio。腾讯云已有面向导览机器人的具身规划模型调用套餐。 | 研究、试点和可采购的单设备 API 已各有证据。后续看同一套接口能覆盖多少本体和重复付费场景。 [Tairos 开放平台](https://tairos.tencent.com/models) · [Apexio](https://tairos.tencent.com/apexio/index.html?lang=zh) · [腾讯云套餐](https://cloud.tencent.com/document/product/1721/137287) |
| **美团** | 自研 L4 无人车和无人机，接入即时零售与院区、园区、公开道路等配送场景。 | 场景的核心指标是每单成本、订单密度、覆盖范围和调度效率。无人配送的落地数据可以检验垂直物理智能的商业价值。 [美团科技](https://www.meituan.com/technology) · [无人机运营进展](https://www.meituan.com/news/NN260106200001758) |
| **京东** | JoyInside 基于 JoyAI，向机器人、玩具、家电等硬件提供交互能力。京东也有自营物流和机器人销售渠道。 | 硬件接入和渠道销售可以更早变现。交互能力接入的设备数量，和能自主执行物理动作的设备数量需要分别跟踪。 [京东 2026 中期财报](https://ir.jd.com/system/files-encrypted/nasdaq_kms/assets/2026/08/13/18-03-06/JD.com%20Announces%20Second%20Quarter%20and%20Interim%202026%20Results.pdf#page=2) |

### 工业、汽车和算力大厂：从工厂和工具链切入

- **NVIDIA** 通过 Isaac 做开发与仿真，通过 Cosmos 做世界建模和数据生成，通过 GR00T 2 学习和生成机器人动作，再用训练 GPU 和 Jetson 承接算力需求。若整机份额分散，仍有机会从多家厂商的开发流程获益。判断它在机器人上的收入贡献，应使用财报可识别的业务口径。 [Isaac 平台进展](https://nvidianews.nvidia.com/news/nvidia-advances-isaac-platform-for-general-purpose-robotics-with-new-reference-humanoid-frameworks-simulation-pipelines-and-data) · [GR00T 2](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries/)
- **Tesla** 在 2026 年三季度业绩材料中披露 Fremont 已开始生产 Optimus。工厂提供相对可控的初始工位，汽车业务也能复用部分制造和供应链能力。财报中的整车、能源和服务收入仍要与 Optimus 的外部付费交付分别看。 [Tesla 三季度更新](https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf#page=9) · [Tesla 10-Q](https://ir.tesla.com/_flysystem/s3/sec/000162828026066775/tsla-20260930-gen.pdf)
- **现代汽车与 Boston Dynamics** 将 Atlas 放进汽车制造培训和验证流程。2026 年 9 月启用的 RMAC 用于训练制造任务，集团还披露了年产 3 万台级别的工厂规划。产能规划、实际生产数量和工位验收进度应各自跟踪。 [Boston Dynamics RMAC 公告](https://bostondynamics.com/news/boston-dynamics-opens-robotics-metaplant-application-center-to-train-humanoid-robots-for-manufacturing-tasks)
- **小鹏** 已展示 IRON 生产线下线，并在 2026 年 11 月给出 2027 年量产计划。先在自有场景验证，可以缩短设备与工位的迭代周期。对外供货时，仍需验证交付节奏和全生命周期成本。 [小鹏 2026 AI Day](https://www.xpeng.com/pressroom/news/01a22a694384a1e838d68a02a211027c) · [产线公告](https://www.xpeng.com/pressroom/news/01a080371029a057bc8e8a02a2c6012b)

### 基模厂：从理解任务走到控制真机

具身系统经常将高层任务分解与低层动作执行分开。基模可以从视频和指令判断下一步要做什么，视觉语言动作模型（VLA）和控制器再用机器人自身的传感器与关节状态执行。要把一个通用模型接到真实机器上，还需要考虑控制频率、网络延迟、碰撞限制、失败恢复以及新硬件上的后训练。

| 玩家 | 公开做到了哪一步 | 对竞争格局的影响 |
| --- | --- | --- |
| **Google DeepMind** | Gemini Robotics 当前产品线覆盖 **2.5 VLA、ER 2 和 On-Device 2**，分别侧重动作输出、高层推理和端侧运行。与 Boston Dynamics 的公开案例涉及工业仪表巡检。 | 整机厂可以按层采用模型，Google 则能作为多个本体的共同供应商。 [Gemini Robotics](https://deepmind.google/models/gemini-robotics/) · [工业巡检案例](https://deepmind.google/blog/gemini-robotics-er-1-6/) |
| **Anthropic** | 公布 Claude 的机器人控制研究，Fable 5.2 在指定 RoboDojo 仿真设置中得到 **64.9%**，公司另有真机交互实验。 | 研究验证了通用模型向物理任务迁移的可能性。不同本体、动作接口和时限下要重新评估，仿真分数无法替代现场结果。 [Claude 机器人研究](https://www.anthropic.com/research/claude-plays-robotics) · [Fable 5.2 报告](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| **OpenAI** | 公开的美国硬件制造征询文件涵盖机器人。OpenAI Startup Fund 出现在 Physical Intelligence 的投资方记录中。 | 制造合作征询和投资记录代表两种参与途径。现有材料不足以据此估计人形整机量产或机器人业务收入。 [硬件制造征询](https://cdn.openai.com/pdf/rfp-for-us-hardware-manufacturing.pdf) · [共同投资方 Flat Capital 公告](https://storage.mfn.se/a/flatcapital/1323b5d3-ee08-4f80-bdf7-6e0ef82825a5/flat-invests-11-msek-in-ai-and-robotics-company-physical-intelligence.pdf) |
| **Meta** | V-JEPA 2 从视频学习预测物理状态，并展示用于机器人规划的研究结果。 | 世界模型可以服务于动作规划和仿真。研究结果到了量产机器人上，还要经过数据适配和安全验证。 [Meta V-JEPA 2](https://about.fb.com/news/2025/06/our-new-model-helps-ai-think-before-it-acts/) |
| **智谱、MiniMax** | 智谱已公开 GLM 与 AutoGLM 等视觉和智能体能力，MiniMax 有面向交互的语音模型。这些能力可以进入机器人上层软件。 | 本文只把它们的市值用作基模公司参照。就所引公开资料，尚无法量化其机器人闭环控制的商业收入。 [智谱发展与产品](https://z.ai/company) · [MiniMax 语音模型](https://www.minimax.io/news/minimax-speech-28) |
| **Physical Intelligence、Skild AI** | PI 开放训练与推理 API 测试版，Skild 主打同一个模型适配多种本体。 | 一旦跨本体适配能缩短现场调试时间，纯模型公司就有机会按部署设备、授权或推理量收费。眼下更直接的验证是外部客户能否独立上线并持续使用。 [Pi API](https://www.pi.website/blog/api-beta) · [Skild AI](https://www.skild.ai/blogs/series-c) |

DeepSeek 还提供了一个资本层面的例子。宇树上市公告书列出深度求索获战略配售约 **93.34 万股**，按发行价折合 **约 1.41 亿元人民币**。这表明了股权参与，联合研发、技术授权或实际部署仍分别需要证据。 [宇树上市公告书与战略配售](https://static.cninfo.com.cn/finalpage/2026-08-18/1225478658.PDF)

## 六、下一份财报，最值得看什么？

我会优先跟踪四个变化。

1. **试点能否变成同一客户的第二个站点。** 一个可展示的工位可以投入大量定制工程。第二个站点是否能沿用相同软件和配置，决定这套模式能扩展多快。
2. **毛利增长能否转化为现金。** 当收入增长时，同时比较应收款、库存、客户预付款和经营现金流，判断增长需要多少额外营运资金。
3. **同一套控制模型能否缩短新工位上线时间。** 记录换本体之后需要几小时真机数据、几次人工接管、多久完成验收。比起再录一段成功视频，这些数字更容易比较。
4. **训练和部署成本的增长速度。** 如果更多任务只能靠持续提高数据采集和算力预算完成，模型厂需要找到能承担这笔成本的客户。若跨客户复用和端侧推理能降低边际成本，收费方式才更有弹性。

具身市场已经有能赚钱的仓储自动化，也有收入快速增长的整机厂和融资规模很大的模型公司。未来哪一层能留下更多利润，取决于谁能主导客户验收，谁能将改进后的模型复用到下一台机器，以及谁能在竞争下维持交付和回款效率。用这三件事跟踪财报，比追一张不断变化的「人形机器人概念股」名单更有价值。
