---
title: "How China's Tech Giants Build Robotics Businesses: From JD Warehouses to Xiaomi's Auto Assembly Line"
date: 2026-12-07T00:00:00+08:00
categories: [market]
summary: "A comparison of how Tencent, Alibaba, JD.com, Meituan, Xiaomi, Huawei, ByteDance, and Baidu are using established businesses to develop, test, and monetize robotics."
tags:
  - Embodied AI
  - Robotics
  - Chinese Tech Companies
---

JD Logistics disclosed that the cold-storage version of its Zhilang system ran for more than 100 days at a Chengdu warehouse and automatically processed more than one million outbound orders. Around the same time, Xiaomi reported an eight-hour run by a robot on its vehicle assembly line. These figures answer different questions. JD was testing whether a warehouse system could keep up with a steady volume of orders. Xiaomi was testing whether a robot could work a full shift at an actual station. The two projects promise different savings and present different engineering problems. [JD Logistics Q3 2026 filing](https://www.hkexnews.hk/listedco/listconews/sehk/2026/1117/2026111700531_c.pdf#page=3) · [Xiaomi Q3 2026 results](https://ir.mi.com/static-files/3d372aaa-8ff8-4e33-ba01-68c8d7975a0b#page=3)

As of **December 7, 2026**, I am looking at three questions. What operational data can each company readily collect? Which established business benefits if the robots work better? Can it deploy the same system at comparable cost outside its own operations? This comparison uses public financial filings, product documentation, and technical reports for eight companies. Kilometers driven, orders handled, workstation trials, and model benchmarks answer different questions about scale.

## Official product pages and demos

- **JD.com** · [Wolf Series robot catalog and Zhilang warehouse system](https://lang.jdl.com/) · [Zhilang tote-to-person demo on JD Logistics' official channel](https://www.youtube.com/watch?v=JxZ2GFROBtE) · [JoyInside hardware interaction platform](https://joyinside.com/)
- **Meituan** · [Fourth-generation M-Drone 4L winch-delivery drone and docking station](https://www.meituan.com/news/NN260522185005269) · [Automated delivery vehicle and Bumblebee robot overview](https://www.meituan.com/technology) · [Bumblebee airport delivery case study](https://www.meituan.com/news/NN260227211002715)
- **Alibaba** · [Qwen-Robot Suite](https://qwen.ai/blog?id=qwen-robotsuite) · [Demo of Qwen controlling a quadruped robot](https://qwen.ai/blog?id=qwen3.7&locale=en) · [Cainiao GT autonomous delivery vehicle](https://www.cainiao.com/technology-unmanned-vehicles.html?from=subHeaderClick)
- **Tencent** · [Tairos platform and Unitree G1 visitor guidance pilot in Dunhuang](https://tairos.tencent.com/) · [Tairos model demo videos](https://tairos.tencent.com/models) · [Apexio embodied agent demos](https://tairos.tencent.com/apexio/index.html?lang=zh)
- **Huawei** · [CloudRobo development platform and product video](https://www.huaweicloud.com/product/cloudrobo.html) · [Industrial inspection robots developed with YOUIBOT](https://www.huaweicloud.com/partners/case/jushenzhineng/youaizhihe.html) · [WM1.2 world model launch event (sign-in required for replay)](https://www.huaweicloud.com/about/live/261116.html)
- **Xiaomi** · [CyberDog 2 quadruped robot product page](https://www.mi.com/cyberdog2) · [Robotics on Xiaomi's technology site](https://tech.mi.com/tech) · [Official Xiaomi-Robotics-1 foundation model project](https://github.com/XiaomiRobotics/Xiaomi-Robotics-1)
- **ByteDance** · [Seed GR-3 demos with the ByteMini dual-arm mobile robot](https://seed.bytedance.com/zh/gr3) · [GR-RL shoe-lacing demo on a real robot](https://seed.bytedance.com/zh/gr_rl)
- **Baidu** · [Apollo RT6 autonomous vehicle product page](https://www.apollo.auto/robotaxi/) · [Apollo Go robotaxi service](https://www.apollogo.com/) · [Baidu AI Cloud case study with the Beijing Humanoid Robot Innovation Center](https://cloud.baidu.com/customer/case/renxing.html)

## Where the eight companies are starting

| Company | Established business it can build on | Public robotics progress | Next commercial metric to track |
| --- | --- | --- | --- |
| JD.com | E-commerce, in-house warehousing and delivery, third-party supply chain services | MetaBrain 3.0 coordinates warehouses, picking, and delivery. Zhilang is operating in cold storage. | Time to replicate at customer sites, project gross margins, renewals |
| Meituan | On-demand retail, merchant network, courier and order dispatch | Publishes operating figures for drones, automated delivery vehicles, and its Bumblebee robot | Cost per delivery route, weather-related interruptions, handoff costs |
| Alibaba | Alibaba Cloud, Qwen, e-commerce, and Cainiao | Qwen-Robot is in trials with selected enterprise customers. Cainiao has warehouse automation projects. | Conversion from pilots to paid deployments, time to adapt to new hardware |
| Tencent | Hunyuan, Tencent Cloud, enterprise customers, and research teams | Tairos cloud planning is available to buy. A Unitree G1 has been piloted in a visitor guidance role. | Paid devices, repeat API usage, reuse across hardware platforms |
| Xiaomi | Smartphones and AIoT, vehicle manufacturing, and its own factories | Assembly-line trials, an in-house dexterous hand, and an open-source multi-view generation model | Multi-station operating time, intervention rate, costs relative to dedicated equipment |
| Huawei | Ascend, Huawei Cloud, networking, and industry integration | CloudRobo and an open-source world model, plus an industrial inspection system developed with a partner | Partner deployment lead times, cloud and edge compute usage |
| ByteDance | Multimodal research, video understanding and generation, and Volcano Engine | Manipulation research with Seed GR-3, ByteMini, and GR-RL | Cost to adapt to new tasks and hardware, external deployments |
| Baidu | Apollo autonomous driving, ERNIE, Qianfan, and AI cloud | Driverless passenger transport, plus task planning and training infrastructure for robotics partners | Operating density for rides, paid usage of cloud services for robots |

## JD and Meituan test robots in their own operations first

### JD connects warehousing, sorting, and delivery

JD Logistics uses **MetaBrain 3.0** to make supply chain decisions and schedule equipment. Its Q3 2026 filing describes a fleet spanning warehousing, sorting, and delivery, including **11 robot models developed in-house**. The million outbound orders for its cold-storage Zhilang system came from a single operating site in Chengdu. JD Logistics also disclosed Zhilang deployments at several warehouses in the UK and Germany and external contracts for its automation equipment in automotive and semiconductor industries. For its own warehouses, throughput, storage utilization, and on-time orders matter. For external customers, the relevant measures are integration time, service costs, and repeat purchases. [JD Logistics filing](https://www.hkexnews.hk/listedco/listconews/sehk/2026/1117/2026111700531_c.pdf)

JD.com's **JoyInside** is a separate product line. It adds JoyAI-powered interaction to robots, toys, and appliances, and JD can offer access to its retail channel. Consumer devices can deliver value through conversation and service features. Warehouse scheduling and physical manipulation require their own control systems, so consumer device integrations say little about warehouse robot capacity. [JD.com interim results](https://ir.jd.com/system/files-encrypted/nasdaq_kms/assets/2026/08/13/18-03-57/JD.com%20Announces%20Second%20Quarter%20and%20Interim%202026%20Results.pdf#page=2)

### Meituan splits delivery into air, road, and indoor segments

Meituan already has merchants and orders. As of **November 2026**, it reported more than **1.1 million drone deliveries**, more than **6 million outdoor deliveries by automated logistics vehicles**, and **70,000 deliveries by its Bumblebee indoor-outdoor robot**. Drones and vehicles cover air and road routes, while Bumblebee handles the segment closer to customers in places such as campuses and buildings. In Dubai, Meituan demonstrated a fourth-generation drone that can lower parcels from the air, reducing dependence on landing sites. Each vehicle type serves different routes and delivery conditions, so its numbers are best compared separately. [Meituan operating figures](https://www.meituan.com/technology) · [Meituan Q3 business update](https://www.meituan.com/zh-HK/news/NN261127296001055)

Whether to automate a route depends on order density over time, shutdowns due to weather, and the cost of human handoffs and maintenance. Concentrated demand helps spread fixed costs across more orders. Couriers or other flexible capacity may work better where demand is dispersed. I would track changes in cost for comparable orders on the same route before drawing conclusions from cumulative mileage.

## Alibaba, Tencent, and Huawei compete to supply the development workflow

### Alibaba has models, cloud infrastructure, and warehouses

In June 2026, Alibaba Cloud announced the **Qwen-Robot Suite**, comprising RobotManip for manipulation, RobotNav for navigation, and RobotWorld for predicting and generating future visual states. Alibaba Cloud says selected enterprise robotics customers are piloting the models. Separately, its group company Cainiao offers warehouse control software, automated guided vehicles, robotic arms, and driverless logistics vehicles. It has also announced plans for an overseas network of robot-enabled warehouses. The model trials and Cainiao deployments establish different things. To see whether they reinforce one another, look for the model used at a specific Cainiao or customer workstation and the commissioning time it saves. [Qwen-Robot Suite](https://www.alibabacloud.com/blog/entering-the-physical-ai-era-introducing-the-qwen-robot-suite_603261) · [Cainiao warehouse automation](https://www.cainiao.com/technology-automation.html) · [Cainiao overseas warehouse plans](https://www.cainiao.com/en/6745.html)

### Tencent starts with planning APIs and partner hardware

**Apexio**, released by Tencent Robotics X, Futian Lab, and the Hunyuan team, separates continuous perception and action from less frequent task reasoning. Tencent's **Tairos** platform showcases a visitor guidance pilot with Unitree's G1 at the Mogao Grottoes Digital Exhibition Center in Dunhuang. Tencent Cloud also offers a planning model package licensed for a single robot, giving potential customers a documented purchasing route beyond the research demonstration. Visitor guidance can validate perception, question answering, and planning relatively early. For industrial use, the next test is whether the same tools can be deployed on different robots and recover from failures in operation. [Tairos and the Dunhuang pilot](https://tairos.tencent.com/) · [Apexio technical report](https://tairos.tencent.com/apexio/index.html?lang=zh) · [Tencent Cloud package documentation](https://cloud.tencent.com/document/product/1721/137287)

### Huawei puts compute, data, simulation, and deployment in one toolchain

**CloudRobo** provides data preparation, model development, simulation assets, and deployment services. In November 2026, Huawei Cloud released and open-sourced **CloudRobo-WM1.2**, an Ascend-native world model for predicting world states and generating actions. Its field projects include an industrial inspection solution developed with YOUIBOT. The public case materials describe partners delivering hardware and site integration, with Huawei Cloud providing model, training, and runtime infrastructure. Huawei's commercial opportunity is to bring more of a partner's development and deployment workflow onto the platform. Benchmark rankings and recurring cloud usage each need to be tracked on their own terms. [CloudRobo product documentation](https://support.huaweicloud.com/productdesc-cloudrobo/cloudrobo_01_0002.html) · [WM1.2 release](https://www.huaweicloud.com/news/2026/20261116171910882.html) · [YOUIBOT partnership](https://www.huaweicloud.com/partners/case/jushenzhineng/youaizhihe.html)

## Xiaomi and ByteDance iterate on real hardware

### Xiaomi tests dexterous manipulation in its car factory

In its third-quarter results, Xiaomi reported collecting and analyzing data from **1,827 actual factory processes** and using the findings to develop a dexterous hand with **21 degrees of freedom** and **1,500 tactile sensing points**. It reported that a robot sorting center-console side panels operated reliably for about **eight hours**, recharging autonomously twice during the run. An operating factory gives Xiaomi access to failure cases and lets it compare cycle times before and after automation. A household product would need validation under different constraints on safety, noise, and maintenance. [Xiaomi Q3 results](https://ir.mi.com/static-files/3d372aaa-8ff8-4e33-ba01-68c8d7975a0b#page=3) · [Earnings presentation](https://ir.mi.com/static-files/c5e93e1b-97ce-4412-947b-6a8b988ce8b1#page=10)

In December 2026, Xiaomi's robotics team released the weights and code for **Xiaomi-Robotics-U1**. U1 generates and edits observations from the head camera and both wrist cameras, supplying training material alongside real robot data. Image generation supports development. Deployment still requires measuring grasp failures, contact forces, and performance over extended runs. [Xiaomi-Robotics-U1 project and technical report](https://github.com/XiaomiRobotics/Xiaomi-Robotics-U1)

### ByteDance uses a research robot to connect models and data

ByteDance Seed's **GR-3** draws on web image-text data, human trajectories, and robot trajectories. The team demonstrated it on **ByteMini**, a mobile robot with two arms. **GR-RL** post-trains a general-purpose policy to handle lengthy, precise manipulation tasks, and the team demonstrated shoe-lacing on real hardware. ByteDance can reuse multimodal research and engineering capabilities in model development. Physical contact, force control, and recovery from failures still require task-specific data. Public materials establish ByteMini as a platform for research and validation, leaving the scale of paid external deployment unclear. [Seed GR-3 and ByteMini](https://seed.bytedance.com/en/GR3) · [Seed GR-RL](https://seed.bytedance.com/en/gr_rl)

## Baidu's two lines of business need separate yardsticks

**Apollo Go** is Baidu's more mature physical system. Its Q3 earnings release reports a presence in **30 cities** by October 2026 and around **34 million autonomous kilometers** in the third quarter. That footprint includes markets at different stages. Dubai expanded fully driverless commercial operations, while London advanced public-road testing. To assess the ride-hailing business, compare figures per city, per vehicle, and per shift, keeping testing and commercial operations distinct. [Baidu Q3 results](https://ir.baidu.com/news-releases/news-release-details/baidu-announces-third-quarter-2026-results)

Robotic arms and humanoids have different customers and evaluation criteria. Baidu AI Cloud disclosed a partnership with the Beijing Humanoid Robot Innovation Center, using **Qianfan and ERNIE** for instruction understanding, task decomposition, and data infrastructure. The partner has its own teams and deliverables for robot hardware, training tools, and data projects. This case can show adoption of Baidu's high-level planning and cloud platform. Autonomous driving mileage tells us little about a grasping policy. [Baidu AI Cloud case study with the Beijing Humanoid Robot Innovation Center](https://cloud.baidu.com/customer/case/renxing.html)

## What to measure next

- **JD, Meituan, and Baidu** already have recurring tasks in logistics or mobility. Compare cost per task, human interventions, and the time it takes to replicate the system in a new area. Customer warehouse orders, platform delivery counts, and fleet mileage are each informative within their own operating context.
- **Alibaba, Tencent, Huawei, and ByteDance** want more robot platforms to use their models or tools. An especially strong commercial signal would be an external team using the same tools on a second robot platform and collecting less real-world data or spending fewer hours on-site commissioning it.
- **Xiaomi** has shown a concrete production workstation and hardware design. The next figures to watch are the share of tasks completed to specification across several shifts, operating and maintenance costs, and the changes needed to move the same robot to a second station.

Established businesses give large companies something startups can struggle to secure: real tasks that repeat. Warehouses provide a steady stream of orders, factories provide a regular production cycle, and cloud platforms have partners that can keep using the tools. How large these robotics businesses become depends on whether they turn those advantages into services customers buy again. Cost comparisons for the same task will tell us more than counts of robots announced.
