// Reviewed after the 12-group consolidation on 2026-10-16.
// Each active article has three distinct canonical related posts.
export const curatedRelatedPosts = {
  '3-axis-vs-5-axis-cnc-machining': [
    ['3-axis-cnc-machining-design-guide', 'Review tool access and datum references before choosing a route.'],
    ['parts-suitable-for-3-axis-cnc-machining', 'See plates, brackets, fixtures and open frame examples.'],
    ['cnc-machining-costs', 'Compare the costs of machining, finishing and inspection.'],
  ],
  '3-axis-cnc-machining-design-guide': [
    ['3-axis-vs-5-axis-cnc-machining', 'Compare fixed and indexed setups for features on multiple faces.'],
    ['parts-suitable-for-3-axis-cnc-machining', 'Apply the drawing checks to common milled parts.'],
    ['cnc-machining-fillets', 'Review corner radius requirements in more detail.'],
  ],
  'parts-suitable-for-3-axis-cnc-machining': [
    ['3-axis-cnc-machining-design-guide', 'Prepare drawings for milled plates and fixtures.'],
    ['3-axis-vs-5-axis-cnc-machining', 'Choose a route when access or clamping changes.'],
    ['cnc-locating-pins', 'Choose locating features for fixture plates and nests.'],
  ],
  'automation-parts-supplied-inspected-as-sets': [
    ['automation-parts-one-supplier-or-several', 'Allocate the remaining BOM lines between suppliers.'],
    ['cnc-machining-quality-testing', 'Define inspection methods and reports for machined parts.'],
    ['spm-machined-vs-bought-parts', 'Identify custom parts and catalogue components in the machine BOM.'],
  ],
  'automation-parts-one-supplier-or-several': [
    ['spm-machined-vs-bought-parts', 'Separate made-to-drawing parts from catalogue items before quoting.'],
    ['cnc-machining-costs', 'Understand setup, operations and finishing costs in a quote.'],
    ['automation-parts-supplied-inspected-as-sets', 'Identify parts that require pairing or a shared acceptance check.'],
  ],
  'spm-machined-vs-bought-parts': [
    ['what-is-automation-equipment', 'Equipment definitions, types and subsystems.'],
    ['shaft-machining', 'Custom shafts and their interface requirements.'],
    ['cnc-machining-quality-testing', 'Inspection requirements for parts made to drawing.'],
  ],
  'what-is-automation-equipment': [
    ['cnc-machining-robot-parts', 'Related mechanical components for robot cells.'],
    ['automation-parts-one-supplier-or-several', 'Decide which custom parts to order together and which to split.'],
    ['spm-machined-vs-bought-parts', 'Which SPM components are machined and which are bought.'],
  ],
  "5-axis-cnc-machining-manufacturers-in-china": [
    [
      "choose-cnc-machining-company",
      "延伸供应商筛选与询价检查项。"
    ],
    [
      "complex-cnc-machining-tasks",
      "了解五轴复杂零件需要验证的加工能力。"
    ],
    [
      "cnc-machining-quality-testing",
      "核对供应商检测设备、GD&T 和质量控制能力。"
    ]
  ],
  "robot-hands": [
    [
      "building-a-humanoid-robot",
      "将手部机构放入整个人形机器人的机械设计流程。"
    ],
    [
      "cnc-machining-robot-parts",
      "延伸机器人零件的材料、工艺和公差设计。"
    ],
    [
      "swiss-machining",
      "补充小型轴类与连接零件的走心加工背景。"
    ]
  ],
  "building-a-humanoid-robot": [
    [
      "cnc-machining-robot-parts",
      "落实机械构件的 CNC 工艺与设计要求。"
    ],
    [
      "robot-hands",
      "深入人形机器人手部机构与执行器设计。"
    ],
    [
      "cnc-prototyping",
      "衔接首件原型制造和迭代流程。"
    ]
  ],
  "china-humanoid-robot-companies": [
    [
      "building-a-humanoid-robot",
      "从公司概览继续了解人形机器人的工程实施。"
    ],
    [
      "cnc-machining-robot-parts",
      "将行业信息衔接到机器人精密零件制造。"
    ],
    [
      "robot-hands",
      "深入人形机器人关键部件的设计专题。"
    ]
  ],
  "cnc-locating-pins": [
    [
      "fastener-machining",
      "对照销类精密零件的材料和生产工艺。"
    ],
    [
      "shaft-machining",
      "补充圆柱零件的同轴度、加工与尺寸控制。"
    ],
    [
      "cnc-machining-quality-testing",
      "延伸定位配合相关的尺寸和几何公差检验。"
    ]
  ],
  "cnc-machining-for-semiconductor-industry": [
    [
      "cnc-electronic-housings",
      "深入电子设备壳体的材料、结构和加工设计。"
    ],
    [
      "cnc-heat-sink-manufacturing",
      "延伸半导体设备热管理零件的制造。"
    ],
    [
      "electronics-machining",
      "补充电子行业 CNC 加工的整体应用背景。"
    ]
  ],
  "precision-aerospace-cnc-machined-parts": [
    [
      "aerospace-cnc-machining",
      "补充航空加工流程与质量体系背景。"
    ],
    [
      "inconel-vs-titanium",
      "深入正文涉及的两类高性能航空材料选型。"
    ],
    [
      "cnc-machining-quality-testing",
      "延伸精密尺寸、GD&T 与质量验证。"
    ]
  ],
  "precision-cnc-milling-parts": [
    [
      "cnc-milling",
      "补充铣削原理、设备类型与工序基础。"
    ],
    [
      "cnc-machining-fillets",
      "深入铣削零件内角半径与 DFM 设计。"
    ],
    [
      "cnc-machining-quality-testing",
      "延伸精密铣削零件的公差和质量检验。"
    ]
  ],
  "cnc-precision-parts": [
  [
    "cnc-turned-parts",
    "延伸回转类零件的车削与设计。"
  ],
  [
    "swiss-machining",
    "比较小型细长零件的走心加工。"
  ],
  [
    "cnc-machining-quality-testing",
    "衔接精密零件的检验方法。"
  ]
],
  "cnc-milling-machine-parts": [
    [
      "cnc-milling",
      "理解各铣床部件如何配合完成切削。"
    ],
    [
      "face-milling",
      "通过面铣工序理解主轴、刀具和工作台的作用。"
    ],
    [
      "cnc-lathe-vs-mill",
      "比较铣床与车床的结构和加工方式。"
    ]
  ],
  "cnc-turned-parts": [
    [
      "precision-cnc-turning",
      "深入精密车削过程、工序和设计要求。"
    ],
    [
      "cnc-machining-materials",
      "补充车削零件常用材料与牌号选择。"
    ],
    [
      "shaft-machining",
      "深入典型回转类零件的加工与同轴度控制。"
    ]
  ],
  "cnc-machining-quality-testing": [
    [
      "surface-finish-symbols",
      "将表面与 GD&T 检验要求对应到工程图标注。"
    ],
    [
      "surface-roughness",
      "理解 Ra、Rz、Rq 等被测参数及差异。"
    ],
    [
      "cnc-precision-parts",
      "对照精密零件的公差、DFM 与质量需求。"
    ]
  ],
  "oil-gas-cnc-machining-parts": [
    [
      "oil-and-gas-machining",
      "补充油气零件类型、加工流程和质量背景。"
    ],
    [
      "inconel-vs-monel",
      "深入高温与腐蚀环境下的镍基合金选型。"
    ],
    [
      "oil-and-gas-plastic-machining",
      "对照同一行业工程塑料零件的材料和工艺要求。"
    ]
  ],
  "abrasion-resistant-vs-carbon-steel-cnc-machining": [
    [
      "cnc-machining-heavy-truck-industry",
      "衔接高载荷车辆零件的材料和工艺要求。"
    ],
    [
      "cast-iron-cnc-machining-parts",
      "对照另一类重载零件材料的性能与加工限制。"
    ],
    [
      "casting-vs-cnc-machining",
      "延伸正文涉及的铸造成形与切削加工路线选择。"
    ]
  ],
  "cast-iron-cnc-machining-parts": [
    [
      "cnc-machining-heavy-truck-industry",
      "深入正文重点涉及的重卡零件应用。"
    ],
    [
      "casting-vs-cnc-machining",
      "区分铸造成形与后续 CNC 加工的作用。"
    ],
    [
      "abrasion-resistant-vs-carbon-steel-cnc-machining",
      "对照重载零件使用钢材时的材料取舍。"
    ]
  ],
  "cnc-machining-heavy-truck-industry": [
    [
      "cnc-machining-for-automotive-industry",
      "查看汽车零件应用背景。"
    ],
    [
      "swiss-machining",
      "深入小型轴、销及接头的走心工艺。"
    ],
    [
      "cnc-machining-quality-testing",
      "规划关键特征与材料的检验。"
    ]
  ],
  "cnc-machining-costs": [
    [
      "choose-cnc-machining-company",
      "结合工艺与检验范围比较报价。"
    ],
    [
      "low-volume-cnc-machining",
      "了解数量与准备成本的关系。"
    ],
    [
      "cnc-prototyping",
      "区分开发样件和生产批次的要求。"
    ]
  ],
  "copper-t2-cnc-machining": [
    [
      "copper-cnc-machining",
      "从 T2 牌号延伸到铜材料与通用加工方法。"
    ],
    [
      "brass-cnc-machining",
      "对照黄铜与纯铜的加工性和用途。"
    ],
    [
      "cnc-heat-sink-manufacturing",
      "衔接铜导热性能在散热零件中的制造应用。"
    ]
  ],
  "bakelite-cnc-machining": [
    [
      "fr4-cnc-machining",
      "比较另一类绝缘复合材料的加工与边缘质量。"
    ],
    [
      "electronics-machining",
      "衔接电木绝缘零件的电子行业应用。"
    ],
    [
      "cnc-machining-materials",
      "将电木放入金属与工程塑料的选材框架。"
    ]
  ],
  "fr4-cnc-machining": [
    [
      "bakelite-cnc-machining",
      "对照热固性绝缘材料的加工特点。"
    ],
    [
      "electronics-machining",
      "延伸 FR4 零件的电子行业制造背景。"
    ],
    [
      "cnc-machining-materials",
      "比较其他可机加工材料与工程塑料。"
    ]
  ],
  "aluminum-vs-stainless-steel": [
    [
      "aluminum-cnc-machining",
      "深入铝合金牌号、工艺与设计要点。"
    ],
    [
      "stainless-steel-cnc-machining",
      "深入不锈钢牌号、刀具与加工难点。"
    ],
    [
      "anodized-aluminum-vs-stainless-steel",
      "延伸表面处理后的耐蚀、磨损和成本比较。"
    ]
  ],
  "anodized-aluminum-vs-stainless-steel": [
    [
      "aluminum-surface-finishes",
      "深入铝材阳极氧化及其他表面处理。"
    ],
    [
      "stainless-steel-surface-finishes",
      "对照不锈钢的抛光、拉丝和表面等级。"
    ],
    [
      "aluminum-vs-stainless-steel",
      "回到两种基材的力学、耐蚀和成本差异。"
    ]
  ],
  "aluminium-melting-point": [
    [
      "aluminum-cnc-machining",
      "衔接铝合金牌号与切削加工应用。"
    ],
    [
      "aluminum-vs-stainless-steel",
      "对照铝与钢的材料性能和使用场景。"
    ],
    [
      "casting-vs-cnc-machining",
      "从熔融材料特性延伸到铸造成形与切削路线选择。"
    ]
  ],
  "cnc-machining-fillets": [
    [
      "chamfer-cnc-machining",
      "比较圆角与倒角的功能和设计取舍。"
    ],
    [
      "beveled-edges-cnc-machining",
      "补充斜边与圆角的结构差异。"
    ],
    [
      "precision-cnc-milling-parts",
      "将圆角设计应用到铣削零件的 DFM。"
    ]
  ],
  "chamfer-cnc-machining": [
    [
      "cnc-machining-fillets",
      "比较倒角与圆角的应力、装配和加工差异。"
    ],
    [
      "beveled-edges-cnc-machining",
      "区分倒角与较大斜边的设计用途。"
    ],
    [
      "precision-cnc-milling-parts",
      "衔接铣削零件的边缘特征和 DFM。"
    ]
  ],
  "beveled-edges-cnc-machining": [
    [
      "chamfer-cnc-machining",
      "对照倒角的几何与应用。"
    ],
    [
      "cnc-machining-fillets",
      "对照圆角的结构功能与加工方式。"
    ],
    [
      "surface-finish",
      "延伸斜面加工后的表面质量要求和精加工方法。"
    ]
  ],
  "slot-milling": [
    [
      "cnc-milling",
      "补充槽铣所属的铣削工艺基础。"
    ],
    [
      "face-milling",
      "对比平面加工与槽加工的刀具和策略。"
    ],
    [
      "cnc-machining-fillets",
      "衔接槽端与内角半径的设计限制。"
    ]
  ],
  "thread-milling-vs-tapping": [
    [
      "cnc-drilling",
      "了解螺纹加工前的底孔工序。"
    ],
    [
      "fastener-machining",
      "将螺纹工艺选择放入紧固件制造场景。"
    ],
    [
      "precision-cnc-milling-parts",
      "补充含螺纹特征的精密铣削零件设计背景。"
    ]
  ],
  "what-is-a-cnc-lathe": [
    [
      "cnc-turning",
      "深入车床上的主要车削操作与刀具。"
    ],
    [
      "cnc-lathe-vs-mill",
      "判断车床与铣床分别适合的零件结构。"
    ],
    [
      "cnc-turned-parts",
      "从设备原理衔接到车削零件与 DFM。"
    ]
  ],
  "cnc-milling": [
    [
      "cnc-milling-machine-parts",
      "理解铣床各部件及其工作和维护。"
    ],
    [
      "face-milling",
      "深入常见的平面铣削工序。"
    ],
    [
      "slot-milling",
      "深入沟槽铣削的刀具与路径策略。"
    ]
  ],
  "precision-cnc-turning": [
    [
      "cnc-turned-parts",
      "衔接车削零件的 DFM、表面与材料选择。"
    ],
    [
      "shaft-machining",
      "深入典型轴类零件的加工挑战。"
    ],
    [
      "cnc-machining-quality-testing",
      "延伸同轴度、尺寸公差与表面质量验证。"
    ]
  ],
  "cnc-boring": [
    [
      "cnc-drilling",
      "比较钻孔与镗孔的用途和精度差异。"
    ],
    [
      "precision-cnc-turning",
      "衔接车削工序中的内孔加工背景。"
    ],
    [
      "cnc-machining-quality-testing",
      "补充孔尺寸和几何公差的检验。"
    ]
  ],
  "cnc-drilling": [
    [
      "cnc-boring",
      "了解预制孔之后的精密扩孔加工。"
    ],
    [
      "thread-milling-vs-tapping",
      "衔接底孔之后的内螺纹加工选择。"
    ],
    [
      "cnc-milling",
      "对照钻削与铣削的加工方式及设备。"
    ]
  ],
  "inconel-vs-monel": [
    [
      "inconel-vs-titanium",
      "延伸 Inconel 与另一类高性能材料的取舍。"
    ],
    [
      "oil-gas-cnc-machining-parts",
      "将耐热耐蚀合金选型用于油气零件。"
    ],
    [
      "stainless-steel-cnc-machining",
      "对照耐蚀金属的加工难点与工艺选择。"
    ]
  ],
  "inconel-vs-titanium": [
    [
      "inconel-vs-monel",
      "深入镍基合金在热与腐蚀环境中的选择。"
    ],
    [
      "precision-aerospace-cnc-machined-parts",
      "衔接高性能材料的航空零件设计与制造。"
    ],
    [
      "medical-cnc-machining",
      "延伸正文钛材料对应的医疗零件制造背景。"
    ]
  ],
  "face-milling": [
    [
      "cnc-milling",
      "回顾面铣所属的工艺与设备基础。"
    ],
    [
      "slot-milling",
      "对比不同铣削特征的刀具与路径选择。"
    ],
    [
      "surface-finish",
      "深入面铣后的粗糙度、测量与改善方法。"
    ]
  ],
  "cnc-turning": [
    [
      "what-is-a-cnc-lathe",
      "补充车床结构、类型与工作原理。"
    ],
    [
      "precision-cnc-turning",
      "从车削入门继续了解精度与设计要求。"
    ],
    [
      "cnc-turned-parts",
      "衔接可制造的回转零件结构与材料。"
    ]
  ],
  "casting-vs-cnc-machining": [
    [
      "cast-iron-cnc-machining-parts",
      "查看铸件后续 CNC 加工的具体材料案例。"
    ],
    [
      "low-volume-cnc-machining",
      "延伸批量对加工路线经济性的影响。"
    ],
    [
      "cnc-machining-materials",
      "补充路线选择中金属和塑料的材料限制。"
    ]
  ],
  "3d-printing-vs-cnc-machining": [
    [
      "cnc-prototyping",
      "落实 CNC 原型流程。"
    ],
    [
      "cnc-machining-vs-injection-molding",
      "比较塑料量产的下一步路线。"
    ],
    [
      "low-volume-cnc-machining",
      "理解小批量交付条件。"
    ]
  ],
  "low-volume-cnc-machining": [
    [
      "cnc-prototyping",
      "衔接小批量之前的原型验证。"
    ],
    [
      "cnc-machining-vs-injection-molding",
      "比较批量扩大后的直接加工与开模选择。"
    ],
    [
      "cnc-machining-costs",
      "查看设置、材料和工时等成本因素。"
    ]
  ],
  "cnc-milling-vs-laser-cutting": [
    [
      "cnc-milling",
      "补充精密零件的铣削工艺基础。"
    ],
    [
      "cnc-lathe-vs-mill",
      "按零件几何选择车削、铣削或车铣复合。"
    ],
    [
      "swiss-machining",
      "延伸小型、细长回转零件的走心加工选择。"
    ]
  ],
  "cnc-vs-sheet-metal": [
    [
      "cnc-milling-vs-laser-cutting",
      "按孔、型腔和配合面要求比较机械加工与薄板切割。"
    ],
    [
      "cnc-electronic-housings",
      "查看常见壳体零件的制造与设计需求。"
    ],
    [
      "cnc-machining-costs",
      "延伸路线选择时的设置、材料和工时成本。"
    ]
  ],
  "cnc-machining-vs-manual-machining": [
    [
      "what-is-cnc",
      "补充 CNC 原理。"
    ],
    [
      "cnc-lathe-vs-mill",
      "进一步选择车削或铣削。"
    ],
    [
      "choose-cnc-machining-company",
      "将工艺比较转为供应商评估。"
    ]
  ],
  "cnc-lathe-vs-mill": [
    [
      "cnc-turning",
      "深入车削原理和操作。"
    ],
    [
      "cnc-milling",
      "深入铣削原理和流程。"
    ],
    [
      "cnc-turned-parts",
      "进一步了解车削零件的 DFM。"
    ]
  ],
  "choose-cnc-machining-company": [
    [
      "5-axis-cnc-machining-manufacturers-in-china",
      "查看面向复杂加工能力的供应商比较案例。"
    ],
    [
      "cnc-machining-quality-testing",
      "用具体检测方法验证质量承诺。"
    ],
    [
      "cnc-near-me-vs-online-cnc-machining",
      "进一步比较本地和线上采购模式。"
    ]
  ],
  "complex-cnc-machining-tasks": [
    [
      "precision-cnc-milling-parts",
      "深入复杂几何、轴数与 DFM 设计。"
    ],
    [
      "cnc-turned-parts",
      "了解回转零件的工艺选择与设计要求。"
    ],
    [
      "cnc-machining-quality-testing",
      "衔接高难度零件的质量和精度验证。"
    ]
  ],
  "cnc-near-me-vs-online-cnc-machining": [
    [
      "choose-cnc-machining-company",
      "评估本地或线上供应商的实际能力。"
    ],
    [
      "cnc-machining-costs",
      "进一步理解报价中的成本构成。"
    ],
    [
      "cnc-prototyping",
      "通过原型与首件流程衔接小规模合作验证。"
    ]
  ],
  "cnc-prototyping": [
    [
      "3d-printing-vs-cnc-machining",
      "依据测试目的选择原型工艺。"
    ],
    [
      "cnc-machining-materials",
      "选择原型的具体材料。"
    ],
    [
      "low-volume-cnc-machining",
      "衔接验证后的重复生产。"
    ]
  ],
  "cnc-metalworks": [
    [
      "cnc-lathe-vs-mill",
      "深入定制金属零件的主要加工工艺。"
    ],
    [
      "cnc-machining-materials",
      "比较常用金属及其选材因素。"
    ],
    [
      "choose-cnc-machining-company",
      "衔接金属零件制造伙伴的筛选。"
    ]
  ],
  "cnc-ev-motor-housings": [
    [
      "cnc-machining-for-automotive-industry",
      "补充汽车精密零件的公差与制造背景。"
    ],
    [
      "aluminum-cnc-machining",
      "深入电机壳常见铝合金的加工与 DFM。"
    ],
    [
      "cnc-boring",
      "衔接壳体精密内孔的加工方法。"
    ]
  ],
  "cnc-services-for-startups": [
    [
      "cnc-prototyping",
      "了解从设计到样件交付的一站式流程。"
    ],
    [
      "low-volume-cnc-machining",
      "继续了解初创项目的小批量扩展。"
    ],
    [
      "cnc-machining-costs",
      "支持开发预算、报价与外包成本判断。"
    ]
  ],
  "aerospace-cnc-machining": [
    [
      "precision-aerospace-cnc-machined-parts",
      "深入航空零件分类和关键特征。"
    ],
    [
      "cnc-machining-quality-testing",
      "细化尺寸与质量验证。"
    ],
    [
      "inconel-vs-titanium",
      "比较航空相关高性能材料。"
    ]
  ],
  "cnc-machining-for-automotive-industry": [
    [
      "cnc-ev-motor-housings",
      "延伸电机壳体的孔与配合面要求。"
    ],
    [
      "swiss-machining",
      "比较小型汽车轴、销和接头的走心工艺。"
    ],
    [
      "cnc-machining-heavy-truck-industry",
      "了解重卡小型精密零件的图纸与检验要求。"
    ]
  ],
  "cnc-machining-robot-parts": [
    [
      "building-a-humanoid-robot",
      "将 CNC 零件放到整机机械开发流程中。"
    ],
    [
      "robot-hands",
      "深入机器人关键机械子系统的设计。"
    ],
    [
      "shaft-machining",
      "衔接机器人传动类零件的加工与同轴度控制。"
    ]
  ],
  "cnc-machining-for-renewable-energy": [
  [
    "shaft-machining",
    "补充小型轴类零件的设计与制造背景。"
  ],
  [
    "cnc-machining-materials",
    "比较零件材料、状态及加工要求。"
  ],
  [
    "cnc-machining-quality-testing",
    "补充按图检验和记录要求。"
  ]
],
  "cnc-machining-for-furniture-industry": [
    [
      "cnc-turned-parts",
      "深入家具旋钮、支撑与连接类回转零件的 DFM。"
    ],
    [
      "fastener-machining",
      "衔接家具装配用紧固与连接五金的制造。"
    ],
    [
      "aluminum-surface-finishes",
      "延伸可见铝五金的外观与耐用表面处理。"
    ]
  ],
  "zero-waste-cnc-machining": [
    [
      "cnc-machining-costs",
      "将废料与冷却管理收益放入加工成本框架。"
    ],
    [
      "cnc-machining-materials",
      "对照不同金属和塑料的材料选择背景。"
    ],
    [
      "cnc-milling-machine-parts",
      "延伸设备维护、冷却与排屑相关管理背景。"
    ]
  ],
  "cnc-machining-vs-injection-molding": [
    [
      "3d-printing-vs-cnc-machining",
      "比较另一种原型与小批量制造路线。"
    ],
    [
      "cnc-prototyping",
      "明确原型验证与转生产的步骤。"
    ],
    [
      "low-volume-cnc-machining",
      "评估未投入模具时的小批量机加工选择。"
    ]
  ],
  "what-is-cnc": [
    [
      "cnc-lathe-vs-mill",
      "按零件几何选择主要工艺。"
    ],
    [
      "cnc-machining-materials",
      "继续了解材料选择。"
    ],
    [
      "cnc-machining-vs-manual-machining",
      "比较数字控制和手动加工的适用情况。"
    ]
  ],
  "cnc-electronic-housings": [
    [
      "electronics-machining",
      "补充电子零件的整体加工与设计背景。"
    ],
    [
      "cnc-heat-sink-manufacturing",
      "延伸壳体周边的热管理零件设计。"
    ],
    [
      "cnc-vs-sheet-metal",
      "比较机加工壳体与钣金壳体的制造取舍。"
    ]
  ],
  "cnc-machined-uav-parts": [
    [
      "precision-aerospace-cnc-machined-parts",
      "深入航空精密零件的材料、公差与 DFM。"
    ],
    [
      "aluminum-cnc-machining",
      "延伸无人机轻量化铝件的加工要点。"
    ],
    [
      "3d-printing-vs-cnc-machining",
      "深入正文涉及的打印与机加工取舍。"
    ]
  ],
  "cnc-heat-sink-manufacturing": [
    [
      "copper-cnc-machining",
      "深入铜散热件的材料、切削与表面问题。"
    ],
    [
      "aluminum-cnc-machining",
      "深入铝散热件的牌号、DFM 和加工。"
    ],
    [
      "slot-milling",
      "衔接散热槽等沟槽特征的刀具与工艺。"
    ]
  ],
  "aluminum-surface-finishes": [
    [
      "aluminum-cnc-machining",
      "回到铝零件加工和表面处理的前序工艺。"
    ],
    [
      "anodized-aluminum-vs-stainless-steel",
      "了解阳极氧化铝与不锈钢的应用取舍。"
    ],
    [
      "surface-roughness",
      "理解选取表面处理时的粗糙度参数。"
    ]
  ],
  "stainless-steel-surface-finishes": [
    [
      "stainless-steel-cnc-machining",
      "衔接不同不锈钢牌号的切削加工。"
    ],
    [
      "surface-finish-chart",
      "将表面等级与常见 Ra 数值建立对应认识。"
    ],
    [
      "surface-finish-symbols",
      "理解工程图中的表面要求标注。"
    ]
  ],
  "surface-finish-chart": [
    [
      "surface-roughness",
      "理解表格所用的粗糙度参数及差异。"
    ],
    [
      "surface-finish-symbols",
      "学习如何在图纸上表达表面要求。"
    ],
    [
      "surface-finish",
      "将数值选择衔接到实际加工与测量。"
    ]
  ],
  "surface-roughness": [
    [
      "surface-finish-chart",
      "对照常见 Ra 数值、单位与加工应用。"
    ],
    [
      "surface-finish-symbols",
      "学习如何标注需要的表面参数。"
    ],
    [
      "surface-finish",
      "了解加工过程对表面质量的影响。"
    ]
  ],
  "surface-finish-symbols": [
    [
      "surface-roughness",
      "理解标注中 Ra、Rz 等参数的含义。"
    ],
    [
      "surface-finish-chart",
      "支持标注所需数值与等级的选择。"
    ],
    [
      "cnc-machining-quality-testing",
      "衔接图纸要求与最终质量验收。"
    ]
  ],
  "surface-finish": [
    [
      "surface-roughness",
      "选择 Ra、Rz、Rq 参数。"
    ],
    [
      "surface-finish-chart",
      "查阅粗糙度数值和单位。"
    ],
    [
      "surface-finish-symbols",
      "将要求表达为图纸标注。"
    ]
  ],
  "copper-cnc-machining": [
    [
      "copper-t2-cnc-machining",
      "深入具体纯铜牌号的切削参数与技巧。"
    ],
    [
      "brass-cnc-machining",
      "对照另一类铜合金的加工性和用途。"
    ],
    [
      "cnc-heat-sink-manufacturing",
      "衔接铜导热性能对应的零件制造。"
    ]
  ],
  "brass-cnc-machining": [
    [
      "swiss-machining-materials",
      "深入黄铜在瑞士式精密车削中的材料选择背景。"
    ],
    [
      "copper-cnc-machining",
      "对照纯铜与黄铜的加工和用途差异。"
    ],
    [
      "connector-machining",
      "将黄铜选材衔接到连接器零件应用。"
    ]
  ],
  "acrylic-cnc-machining": [
    [
      "nylon-cnc-machining",
      "比较工程塑料的加工与尺寸稳定性。"
    ],
    [
      "cnc-machining-materials",
      "按材料特性评估零件加工选择。"
    ],
    [
      "surface-finish",
      "区分外观与功能表面要求。"
    ]
  ],
  "nylon-cnc-machining": [
    [
      "acrylic-cnc-machining",
      "对照另一类塑料的刀具、热与尺寸问题。"
    ],
    [
      "cnc-machining-materials",
      "将尼龙与其他工程塑料放入选材框架。"
    ],
    [
      "cnc-machining-vs-injection-molding",
      "进一步判断尼龙零件直接加工或开模生产的路线。"
    ]
  ],
  "bronze-cnc-machining": [
    [
      "brass-cnc-machining",
      "对照黄铜与青铜的性能和加工差异。"
    ],
    [
      "copper-cnc-machining",
      "补充铜基材料的选材和加工背景。"
    ],
    [
      "precision-cnc-turning",
      "深入套筒等回转类零件的精密车削。"
    ]
  ],
  "stainless-steel-cnc-machining": [
    [
      "stainless-steel-surface-finishes",
      "衔接不锈钢零件的表面处理选择。"
    ],
    [
      "aluminum-vs-stainless-steel",
      "比较基材重量、强度、耐蚀与成本。"
    ],
    [
      "swiss-machining-materials",
      "延伸不锈钢在小型精密车削中的材料选择。"
    ]
  ],
  "aluminum-cnc-machining": [
    [
      "aluminum-surface-finishes",
      "深入铝零件阳极氧化等后处理。"
    ],
    [
      "aluminum-vs-stainless-steel",
      "对照铝与钢的性能及应用选择。"
    ],
    [
      "cnc-heat-sink-manufacturing",
      "衔接铝的导热与轻量化零件制造。"
    ]
  ],
  "oil-and-gas-plastic-machining": [
    [
      "oil-and-gas-machining",
      "将塑料零件放入油气整体制造背景。"
    ],
    [
      "oil-gas-cnc-machining-parts",
      "对照同一环境下的金属零件与材料要求。"
    ],
    [
      "cnc-machining-materials",
      "补充工程塑料与金属的性能选材框架。"
    ]
  ],
  "oil-and-gas-machining": [
    [
      "oil-gas-cnc-machining-parts",
      "深入油气零件选材、DFM 和合规背景。"
    ],
    [
      "oil-and-gas-plastic-machining",
      "延伸工程塑料密封与绝缘零件制造。"
    ],
    [
      "inconel-vs-monel",
      "比较热与腐蚀环境中的高性能合金。"
    ]
  ],
  "railroads-cnc-machining-companies": [
    [
      "railroad-machining",
      "了解铁路加工的应用背景。"
    ],
    [
      "cnc-machining-quality-testing",
      "核对零件检验与质量记录。"
    ],
    [
      "choose-cnc-machining-company",
      "按设备、零件范围和验收能力筛选供应商。"
    ]
  ],
  "railroad-machining": [
  [
    "precision-cnc-turning",
    "补充轴、销和回转零件的加工知识。"
  ],
  [
    "cnc-machining-quality-testing",
    "将图纸要求转成零件检验项目。"
  ],
  [
    "bronze-cnc-machining",
    "补充衬套材料的加工与设计背景。"
  ]
],
  "electronics-machining": [
    [
      "cnc-machining-for-semiconductor-industry",
      "深入高精度电子制造设备零件。"
    ],
    [
      "cnc-electronic-housings",
      "深入壳体零件的材料与 DFM。"
    ],
    [
      "cnc-heat-sink-manufacturing",
      "深入热管理零件的工艺与材料。"
    ]
  ],
  "fastener-machining": [
    [
      "thread-milling-vs-tapping",
      "深入紧固件关键螺纹特征的加工选择。"
    ],
    [
      "swiss-machining",
      "了解小型精密回转紧固件的生产工艺背景。"
    ],
    [
      "cnc-locating-pins",
      "对照销类精密零件的配合和材料要求。"
    ]
  ],
  "shaft-machining": [
    [
      "precision-cnc-turning",
      "深入轴类零件的精密车削和工序。"
    ],
    [
      "cnc-turned-parts",
      "衔接回转零件 DFM、材料与表面要求。"
    ],
    [
      "cnc-machining-quality-testing",
      "深入轴尺寸、同轴度与几何精度验证。"
    ]
  ],
  "connector-machining": [
    [
      "swiss-machining",
      "了解小型连接器回转零件的精密加工背景。"
    ],
    [
      "brass-cnc-machining",
      "深入连接器常用铜合金的加工与选材。"
    ],
    [
      "electronics-machining",
      "衔接连接器所在电子产品的制造需求。"
    ]
  ],
  "medical-cnc-machining": [
    [
      "swiss-machining",
      "理解小型车削零件的工艺路线。"
    ],
    [
      "precision-cnc-turning",
      "延伸精密车削零件的工艺与公差要求。"
    ],
    [
      "cnc-machining-quality-testing",
      "细化检验方法与交付记录。"
    ]
  ],
  "cnc-milling-and-turning-defense": [
    [
      "precision-aerospace-cnc-machined-parts",
      "对照高性能零件的材料、公差与 DFM 背景。"
    ],
    [
      "cnc-machining-materials",
      "深入车铣零件的材料与牌号选择。"
    ],
    [
      "cnc-machining-quality-testing",
      "延伸精密加工的检验和质量控制要求。"
    ]
  ],
  "swiss-machining-materials": [
    [
      "swiss-machining",
      "解释瑞士式车削工艺、导套与细长零件背景。"
    ],
    [
      "stainless-steel-cnc-machining",
      "深入正文首项不锈钢材料的牌号、刀具与加工难点。"
    ],
    [
      "brass-cnc-machining",
      "深入正文黄铜材料的切削、排屑与典型用途。"
    ]
  ],
  "cnc-machining-materials": [
    [
      "aluminum-cnc-machining",
      "深入常用铝合金加工。"
    ],
    [
      "stainless-steel-cnc-machining",
      "深入不锈钢切削与牌号选择。"
    ],
    [
      "swiss-machining-materials",
      "查看走心工艺的专门选材条件。"
    ]
  ],
  "swiss-machining": [
    [
      "swiss-machining-materials",
      "深入瑞士加工的金属与工程塑料选材。"
    ],
    [
      "cnc-turned-parts",
      "衔接回转零件的材料、公差与 DFM。"
    ],
    [
      "cnc-machining-quality-testing",
      "了解精密零件的检测方法与质量验证。"
    ]
  ]
};
