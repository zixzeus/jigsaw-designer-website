import type {MarketingSlug} from "./marketing-pages";
import type {
  ArticleContent,
  ContentFaq,
  ContentSection,
  TierOneLocale,
} from "./types";

interface MarketingDepthOverlay {
  readonly seoTitle?: string;
  readonly seoDescription?: string;
  readonly extraSections: readonly ContentSection[];
  readonly extraFaq: readonly ContentFaq[];
}

const MARKETING_DEPTH: Record<
  MarketingSlug,
  Record<TierOneLocale, MarketingDepthOverlay>
> = {
  "jigsaw-puzzle-generator": {
    en: {
      seoTitle: "Jigsaw Puzzle Generator & SVG Cutline Software",
      seoDescription:
        "Generate editable jigsaw puzzle SVG cutlines from any closed outline on Mac, iPad & iPhone. Tune piece count, slot templates & refine points before export.",
      extraSections: [
        {
          id: "boundary-preparation-rules",
          title: "Preparing clean closed outlines for reliable generation",
          paragraphs: [
            "The quality of any generated jigsaw cutline starts with the closed outer contour. While basic rectangular puzzles are straightforward, custom silhouettes—such as animals, logos, botanical shapes, or holiday ornaments—expose geometric edge cases when curves pinch tightly or self-intersect. Preparing the outline deliberately before running the native C++ engine prevents sliver pieces and awkward edge fragments.",
            "In JigsawDesigner 1.6.0, open the imported SVG in the Layers panel first and inspect whether the intended outer border is a single continuous closed path rather than multiple disconnected line segments. If your source artwork comes from a sketch or trace tool, use Point Edit to remove clustered micro-nodes along smooth bends and confirm that narrow appendages are wider than your target piece width.",
          ],
          bullets: [
            "Keep the target outer silhouette as one closed vector path without self-intersecting loops.",
            "Simplify overly dense anchor clusters so edge intersections remain smooth and predictable.",
            "Check narrow features (such as ears, tails, or thin stems) against your Grid Size so pieces stay sturdy when cut.",
            "Isolate decorative artwork or reference layers by locking or hiding them before running generation.",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "Download free starter outlines & blank puzzle SVGs"},
            {href: "/help/jigsaw-generation", label: "Read the full generation parameter reference"},
          ],
        },
        {
          id: "parameter-tuning-playbook",
          title: "Balancing piece count, grid size, and slot distance",
          paragraphs: [
            "Rather than treating puzzle generation as a single-click black box, experienced puzzle designers iterate through two or three fast parameter passes to balance visual rhythm against structural strength. Target Piece Count sets the overall density goal, while Grid Size determines the underlying spatial subdivision scale that guides how irregular boundaries partition into neighboring pieces.",
            "Minimum and Maximum Slot Distance determine how close a tab or blank can sit to a corner or adjacent interlock. On thicker substrates such as 4 mm to 6 mm plywood or cast acrylic, increasing Minimum Slot Distance keeps interlocks comfortably away from sharp junctions so thin tabs do not snap during assembly. For lightweight chipboard or display pieces with fine artwork, a tighter range allows more frequent interlocking along short interior seams.",
            "Because JigsawDesigner returns each generation pass as a structured editable group in Layers, you can compare passes side by side, toggle visibility to evaluate edge balance, and save the cleanest version inside your .jigsawproject package before exporting the final SVG.",
          ],
          bullets: [
            "Start with a coarse target piece count to verify silhouette fit before dialing up higher piece density.",
            "Widen Minimum Slot Distance when scaling down a layout or designing for thicker wood and acrylic stock.",
            "Pair custom open-path slot templates with slightly lower density first so organic tabs have room to breathe.",
            "Keep one untouched boundary layer in your .jigsawproject file so regenerating alternate sizes takes moments.",
          ],
          note: "Need immediate starting geometry? Grab a 12, 24, 48, or 100-piece blank SVG or closed heart outline from our Free SVG Templates library and test parameter variations inside JigsawDesigner.",
        },
      ],
      extraFaq: [
        {
          question: "Can JigsawDesigner generate puzzles inside non-rectangular custom shapes?",
          answer: "Yes. Draw a closed custom contour using Bezier, Pencil, Circle, or Polygon tools, or import an existing closed SVG silhouette. The native engine builds internal cutlines inside that boundary and returns them as an editable group.",
        },
        {
          question: "How is a native Apple puzzle generator different from browser-only generators?",
          answer: "Browser generators typically output a locked grid download with minimal post-generation editing. JigsawDesigner combines native C++ generation with a full vector editor on Mac, iPad, and iPhone—allowing custom open Bezier slot profiles, Layers management, Point Edit node refinement, and local .jigsawproject archives.",
        },
        {
          question: "Can I adjust a single awkward piece after generating the cutlines?",
          answer: "Yes. Expand the generated group in the Layers panel, select the specific path, and switch to Point Edit to move individual anchors or adjust Bezier handles before exporting SVG.",
        },
      ],
    },
    "zh-Hans": {
      extraSections: [
        {
          id: "boundary-preparation-rules",
          title: "生成前如何整理干净的闭合外轮廓",
          paragraphs: [
            "拼图切割线的质量很大程度上取决于输入外轮廓是否规整。矩形拼图相对简单，但一旦涉及动物剪影、品牌徽标、植物轮廓或节日造型，尖锐折角、自相交路径或过细的突出部位就容易在分片时产生过小碎片。运行原生 C++ 引擎前先做一次轮廓整理，可以明显减少返工。",
            "在 JigsawDesigner 1.6.0 中导入 SVG 后，建议先打开图层面板确认外框是一条连续闭合路径，而不是多段彼此断开的折线。如果轮廓来自自动描摹工具，可使用点编辑清理平滑弧线上的冗余密集锚点，并确认细长局部的宽度大于目标单块尺寸。",
          ],
          bullets: [
            "确保目标边界为单一闭合矢量路径，没有自交环路或重叠线段。",
            "精简自动描摹产生的密集微节点，让边缘交点更干净、更稳定。",
            "对照网格大小检查尖角和细长部位（如耳朵、尾端、枝干），避免切出易断薄片。",
            "运行生成前锁定或隐藏仅作参考的装饰底图图层。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "前往免费 SVG 模板库下载起始外框与空白刀模"},
            {href: "/help/jigsaw-generation", label: "查看完整生成参数参考"},
          ],
        },
        {
          id: "parameter-tuning-playbook",
          title: "如何权衡目标片数、网格大小与卡槽距离",
          paragraphs: [
            "专业拼图设计通常会通过两到三轮快速参数迭代，在画面节奏与物理结构强度之间取得平衡。目标片数用于引导整体密度，网格大小决定空间细分尺度，而最小与最大卡槽距离则约束凸榫和凹口与交叉节点的间距。",
            "当面向 4–6 mm 夹板或亚克力等较厚材料时，适当增大最小卡槽距离可以让互锁结构远离尖角，降低组装时断颈的风险；如果是较薄卡纸或尺寸较大的展示拼图，则可以在检查路径无交叉的前提下适当提高片数密度。",
            "由于每次生成的结果都会以独立可编辑分组返回图层面板，你可以并排保留多套参数方案，通过显隐切换对比分片疏密，确定满意版本后再保存到 .jigsawproject 项目包并导出 SVG。",
          ],
          bullets: [
            "先用较低的目标片数验证异形轮廓的整体分布，再逐步提升片数密度。",
            "缩小整体幅面或加工较厚板材时，优先放宽最小卡槽距离以保证颈部强度。",
            "搭配复杂自定义卡槽曲线时先用中等片数试跑，确保相邻卡扣互不干涉。",
            "在 .jigsawproject 中保留原始未修改的外轮廓图层，便于衍生多规格片数版本。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "可以在非矩形的自定义异形轮廓里生成拼图吗？",
          answer: "可以。使用 Bezier、Pencil、圆形或多边形工具绘制闭合轮廓，或直接导入闭合 SVG 剪影，原生引擎会在轮廓内部生成可编辑切割线分组。",
        },
        {
          question: "生成后发现某几片边缘不理想，可以局部微调吗？",
          answer: "可以。在图层面板展开生成分组，选中具体路径并切换到点编辑即可移动锚点或调节 Bezier 控制柄，无需整图重来。",
        },
        {
          question: "哪里可以获取免费的空白拼图起始模板进行测试？",
          answer: "你可以前往本站的免费 SVG 模板库直接下载 12、24、48、100 片单线空白模板、圆形与心形外框，以及 JigsawDesigner 1.6.0 真实导出示例。",
        },
      ],
    },
    "zh-Hant": {
      extraSections: [
        {
          id: "boundary-preparation-rules",
          title: "產生前如何整理乾淨的封閉外輪廓",
          paragraphs: [
            "拼圖切割線的品質很大程度取決於輸入外輪廓是否規整。矩形拼圖相對單純，但一旦涉及動物剪影、品牌徽標、植物造型或節日輪廓，尖銳折角、自相交路徑或過細突出處就容易在分片時產生過小碎片。執行原生 C++ 引擎前先整理輪廓，能大幅減少重工。",
            "在 JigsawDesigner 1.6.0 中匯入 SVG 後，建議先開啟圖層面板確認外框為單一連續封閉路徑，而非多段彼此斷開的線段。若輪廓來自自動描摹，可用節點編輯清理平滑弧線上的多餘密集錨點，並確認細長區域寬度足以容納目標拼片尺寸。",
          ],
          bullets: [
            "確保目標邊界為單一封閉向量路徑，無自交迴圈或重疊線段。",
            "精簡自動描摹產生的密集微節點，讓邊緣交點更乾淨穩定。",
            "對照網格大小檢查尖角與細長部位（如耳朵、尾端、枝幹），避免切出易斷薄片。",
            "執行產生前先鎖定或隱藏僅作參考的裝飾底圖圖層。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "前往免費 SVG 範本庫下載起始外框與空白刀模"},
            {href: "/help/jigsaw-generation", label: "查看完整產生參數參考"},
          ],
        },
        {
          id: "parameter-tuning-playbook",
          title: "如何權衡目標片數、網格大小與卡槽距離",
          paragraphs: [
            "專業拼圖設計通常會透過兩到三輪快速參數迭代，在視覺節奏與物理結構強度之間取得平衡。目標片數引導整體密度，網格大小決定空間細分尺度，而最小與最大卡槽距離則約束凸榫與凹口距離交叉節點的緩衝空間。",
            "若作品面向 4–6 mm 合板或壓克力等較厚板材，適度提高最小卡槽距離可讓互鎖結構遠離尖角，降低組裝時斷裂風險；若為較薄卡紙或大尺寸展示拼圖，則可在確認路徑無重疊的前提下增加片數密度。",
            "由於每次產生的結果都會以獨立可編輯群組返回圖層面板，你可以保留多套參數方案並切換顯示狀態對比分片分布，確認後再儲存至 .jigsawproject 專案套件並匯出 SVG。",
          ],
          bullets: [
            "先以較低目標片數驗證異形輪廓的整體分布，再逐步提升密度。",
            "縮小整體幅面或加工較厚板材時，優先放寬最小卡槽距離以維持頸部強度。",
            "搭配複雜自訂卡槽曲線時先用中等片數試跑，確保相鄰卡扣互不干涉。",
            "在 .jigsawproject 中保留原始未修改外輪廓圖層，方便衍生多種片數規格。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "可以在非矩形的自訂異形輪廓內產生拼圖嗎？",
          answer: "可以。使用 Bezier、Pencil、圓形或多邊形工具繪製封閉輪廓，或直接匯入封閉 SVG 剪影，原生引擎會在輪廓內部產生可編輯切割線群組。",
        },
        {
          question: "產生後若發現局部邊緣不理想，可以單獨微調嗎？",
          answer: "可以。在圖層面板展開產生群組，選取目標路徑並切換至節點編輯即可調整錨點與 Bezier 控制把手。",
        },
        {
          question: "哪裡可以取得免費空白拼圖起始範本進行測試？",
          answer: "你可以前往本站免費 SVG 範本庫直接下載 12、24、48、100 片單線空白範本、圓形與心形外框，以及 JigsawDesigner 1.6.0 真實匯出範例。",
        },
      ],
    },
  },

  "jigsaw-dieline-generator": {
    en: {
      seoTitle: "Jigsaw Dieline Generator — Custom SVG Cutlines",
      seoDescription:
        "Design custom jigsaw puzzle dielines with editable SVG cutlines, reusable Bezier slot profiles, Layers & Point Edit on Mac, iPad, and iPhone.",
      extraSections: [
        {
          id: "single-cut-vs-closed-piece",
          title: "Single-cut shared dielines versus per-piece closed polygons",
          paragraphs: [
            "In print packaging and wooden puzzle production, dieline geometry determines how cleanly a cutting head or steel rule separates neighboring pieces. A clean single-cut dieline represents each interior seam as one shared vector path rather than stacking two closed piece outlines edge to edge.",
            "When two overlapping edges occupy the exact same coordinates, laser beams traverse every shared seam twice—doubling thermal char, widening the physical kerf gap, and loosening the finished interlock fit. Even on drag-knife plotters, double passes tear cardstock fibers along tight tab necks. Inspecting the generated SVG in Layers and zooming to 400%–1600% in JigsawDesigner helps confirm that internal cutlines remain clean before downstream handoff.",
          ],
          bullets: [
            "Separate the outer boundary from interior cutlines so your cutter can run interior seams before releasing the outer perimeter.",
            "Avoid overlapping stroke duplicates that cause double-pass burning or paper tearing.",
            "Inspect tight junctions along curved outer borders with Point Edit before exporting SVG.",
            "Keep artwork registration marks or print layers strictly separate from cutting paths when preparing combined print-and-cut layouts.",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "Inspect & download sample single-cut dieline SVGs"},
            {href: "/laser-cut-jigsaw-puzzle-svg", label: "Review the laser-cutting SVG preflight workflow"},
          ],
        },
        {
          id: "interlock-geometry-engineering",
          title: "Engineering durable tab necks and clean perimeter corners",
          paragraphs: [
            "Every interlocking dieline balances tactile holding strength against tear resistance. The narrowest point across a tab's neck governs how well a piece survives repeated assembly and disassembly in cardboard, chipboard, basswood, or acrylic. If a tab neck is too pinched relative to material thickness, pieces snap during unboxing; if the bulb flare is too shallow, assembled sections slide apart when lifted.",
            "With JigsawDesigner's Template Editor and post-generation Point Edit mode, you control both the macro profile and local geometry. You can create a gentler wide-neck slot template for thick hardwood or children's puzzles, and a crisper classic bulb profile for fine-kerf thin plywood or laminated board, then fine-tune individual anchors where an internal cutline meets an irregular silhouette edge.",
          ],
          bullets: [
            "Match neck width to substrate thickness: thicker materials need wider necks and smoother inner radii.",
            "Check acute angles where an interior cutline intersects a curved outer silhouette—adjust the end anchor closer to perpendicular to avoid fragile sharp tips.",
            "Export reusable slot template SVGs alongside your project so your entire product line shares consistent interlock feel.",
          ],
        },
      ],
      extraFaq: [
        {
          question: "How should print artwork be aligned with a jigsaw dieline SVG?",
          answer: "Keep the exported dieline SVG on a dedicated non-printing cut layer in your layout or RIP software, align its bounding box to your print bleed area, and verify physical dimensions in millimeters or inches before producing a proof.",
        },
        {
          question: "What is the difference between a jigsaw dieline and a Whimsy piece?",
          answer: "A dieline is the complete vector cut pattern covering the outer boundary and internal piece-separation seams. A Whimsy is a specific figural piece with a recognizable silhouette embedded inside a puzzle. JigsawDesigner does not generate Whimsy pieces automatically; you can import or draw custom contours deliberately and inspect how they meet surrounding cutlines.",
        },
        {
          question: "Can I reuse one custom dieline style across multiple puzzle sizes?",
          answer: "Yes. Save your open-path slot profile in the Templates panel (or export it as a standalone template SVG), then apply it to new boundaries of different dimensions and piece counts.",
        },
      ],
    },
    "zh-Hans": {
      extraSections: [
        {
          id: "single-cut-vs-closed-piece",
          title: "单线共享刀模与逐片闭合多边形的核心差异",
          paragraphs: [
            "在包装模切与木质拼图加工中，刀模几何直接决定了激光头或刀片分离拼片的效果。规范的单线共享刀模会将相邻拼片之间的接缝表达为一条独立共享路径，而不是让两片各自的闭合边框在接缝处上下重合。",
            "如果两条路径完全重叠，激光会在每一条内部接缝上重复走刀两次，不仅使切缝加宽导致拼片松垮，还会明显加重木板碳化发黑；对于刻字机或模切刀，重复切割则会撕裂纸板纤维。在 JigsawDesigner 中放大至 400%–1600% 检查图层与节点，可在导出 SVG 前提前排除重叠路径问题。",
          ],
          bullets: [
            "将外轮廓与内部切割线分层管理，便于下游设备先切内部再切外框，防止板材移位。",
            "消除重叠切割线，避免二次灼烧或纸板起毛撕裂。",
            "使用点编辑检查内部线与异形外框交汇处，避免出现过尖的脆弱薄角。",
            "在图文印刷加模切流程中，将切割刀模层与画面印刷出血层严格分离。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下载单线共享刀模 SVG 示例"},
            {href: "/laser-cut-jigsaw-puzzle-svg", label: "查看激光切割 SVG 预检流程"},
          ],
        },
        {
          id: "interlock-geometry-engineering",
          title: "兼顾咬合力与强度的凸榫颈部设计要点",
          paragraphs: [
            "优秀的拼图刀模需要在咬合紧实度与耐折断强度之间找到平衡。凸榫最窄处的颈部宽度决定了卡纸、灰板、椴木或亚克力在反复拆装时的耐用性：颈部过细容易在拆片时断裂，而头部膨大不足则会让拼好的局部一拎就散。",
            "借助 JigsawDesigner 的模板编辑器与生成后点编辑，你可以同时掌控全局卡槽风格与局部细节：面向厚木板或儿童拼图可定制宽颈圆润卡槽，面向薄层板或精切产品可采用紧凑凸榫，再针对异形边界局部微调收尾锚点。",
          ],
          bullets: [
            "按板材厚度匹配颈部宽度：材料越厚，颈部越需要保留充足余量与平缓圆弧。",
            "检查内部切割线汇入弧形外框的角度，尽量调整至接近垂直，减少尖锐脆角。",
            "将自定义卡槽导出为独立模板 SVG，确保同系列不同尺寸拼图保持一致的手感与视觉识别度。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "印刷画面如何与拼图刀模 SVG 对位？",
          answer: "在排版或印刷软件中将导出的刀模 SVG 置于独立不印刷的切割专色/刀模层，对齐画面出血与物理尺寸后先做打样验证。",
        },
        {
          question: "刀模和 Whimsy 特殊具象片有什么区别？",
          answer: "刀模指包含外框与全部分片切割线的完整矢量结构；Whimsy 指拼图内部具有独立可辨识造型的具象拼片。JigsawDesigner 目前不会自动生成 Whimsy，需要设计师主动绘制或导入轮廓并检查与周围切割线的衔接。",
        },
        {
          question: "可以把同一套卡槽刀模风格复用到不同尺寸拼图吗？",
          answer: "可以。在模板面板保存开放路径卡槽（或导出为独立模板 SVG），即可在不同尺寸与不同边界的新项目中直接套用。",
        },
      ],
    },
    "zh-Hant": {
      extraSections: [
        {
          id: "single-cut-vs-closed-piece",
          title: "單線共享刀模與逐片封閉多邊形的核心差異",
          paragraphs: [
            "在包裝模切與木質拼圖加工中，刀模幾何直接影響雷射頭或刀片分離拼片的精準度。規範的單線共享刀模會把相鄰拼片間的接縫表達成一條單獨共享路徑，而非讓兩片各自的封閉邊框在接縫處上下重疊。",
            "當兩條路徑完全重疊時，雷射會在每條內部接縫重複走刀兩次，不僅加寬切縫導致拼片鬆動，也會明顯加重木板焦黑；對割字機或模切刀則易撕裂卡紙纖維。在 JigsawDesigner 中放大至 400%–1600% 檢查圖層與節點，可在匯出 SVG 前先排除重疊路徑問題。",
          ],
          bullets: [
            "將外輪廓與內部切割線分層管理，方便下游設備先切內部再切外框，避免板材移位。",
            "消除重疊切割線，避免二次灼燒或卡紙毛邊撕裂。",
            "使用節點編輯檢查內部線與異形外框交會處，避開過於尖銳脆弱的薄角。",
            "在印刷加模切流程中，將切割刀模層與畫面印刷出血層嚴格分離。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下載單線共享刀模 SVG 範例"},
            {href: "/laser-cut-jigsaw-puzzle-svg", label: "查看雷射切割 SVG 預檢流程"},
          ],
        },
        {
          id: "interlock-geometry-engineering",
          title: "兼顧咬合力與結構強度的凸榫頸部設計要點",
          paragraphs: [
            "實用的拼圖刀模需在咬合緊實度與耐折斷強度間取得平衡。凸榫最窄處的頸部寬度決定了卡紙、灰紙板、椴木或壓克力反覆拆裝時的耐用度：頸部過細易在拆片時斷裂，頭部膨大不足則容易鬆脫。",
            "透過 JigsawDesigner 的範本編輯器與產生後節點編輯，你可以同時掌控整體卡槽風格與局部細節：針對厚木板或兒童拼圖建立寬頸圓潤卡槽，針對薄合板或精切作品則採用俐落凸榫，並針對異形邊界局部微調收尾節點。",
          ],
          bullets: [
            "依板材厚度匹配頸部寬度：材料越厚，頸部越需預留足夠寬度與平緩圓弧。",
            "檢查內部切割線匯入弧形外框的角度，盡量調整至接近垂直，減少脆弱尖角。",
            "將自訂卡槽匯出為獨立範本 SVG，讓同系列不同尺寸拼圖維持一致手感。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "印刷畫面如何與拼圖刀模 SVG 對位？",
          answer: "在排版或印刷軟體中將匯出的刀模 SVG 放置於獨立不列印的切割層，對齊出血區與實際尺寸後先進行打樣驗證。",
        },
        {
          question: "刀模與 Whimsy 特殊具象片有什麼差別？",
          answer: "刀模指包含外框與全部分片切割線的完整向量結構；Whimsy 指拼圖中具備獨立可辨識造型的具象拼片。JigsawDesigner 目前不會自動產生 Whimsy，需由設計師主動繪製或匯入輪廓並檢查與周圍切割線的銜接。",
        },
        {
          question: "能將同一套卡槽刀模風格套用到不同尺寸拼圖嗎？",
          answer: "可以。在範本面板儲存開放路徑卡槽（或匯出為獨立範本 SVG），即可於不同尺寸與邊界的新專案直接重複使用。",
        },
      ],
    },
  },

  "laser-cut-jigsaw-puzzle-svg": {
    en: {
      seoTitle: "Laser-Cut Jigsaw Puzzle SVG Workflow & Preflight",
      seoDescription:
        "Prepare clean jigsaw puzzle SVG cutlines in JigsawDesigner, then verify units, scale, cut order, kerf & scrap tests in LightBurn, xTool, or Glowforge workflows.",
      extraSections: [
        {
          id: "units-scale-and-layer-handoff",
          title: "Checking SVG units, stroke colors, and cut order on import",
          paragraphs: [
            "One of the most frequent surprises when moving a puzzle SVG from a design app to laser-control software is unexpected scaling. SVG coordinates can be interpreted at 96 DPI, 72 DPI, or direct millimeter units depending on the receiving program's import preferences. Always inspect the bounding-box width and height in millimeters or inches immediately after import and lock aspect ratio if rescaling is needed.",
            "Equally important is cut sequence. If the laser cuts the outer puzzle border first, the entire sheet can drop slightly onto the honeycomb bed or shift under air assist before internal seams finish, ruining registration across the remaining pieces. Separating the outer contour from interior cutlines lets your downstream laser tool assign internal seams to an earlier cut layer and the outer border to the final pass.",
          ],
          bullets: [
            "Verify exact physical dimensions in your cutting software immediately upon SVG import.",
            "Assign internal piece-separation cutlines to run before the outer perimeter contour.",
            "Inspect node count and remove any hidden reference shapes or non-cutting artwork layers prior to running the job.",
            "Disable unintentional fill engraving on cut layers so every path is interpreted strictly as a line cut.",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "Test your cutter with our free single-cut starter SVGs"},
            {href: "/how-to-make-a-laser-cut-jigsaw-puzzle", label: "Follow the complete 6-step laser puzzle guide"},
          ],
        },
        {
          id: "kerf-and-material-test-grid",
          title: "Running a small kerf and material calibration test first",
          paragraphs: [
            "Every laser optics setup removes a finite width of material known as kerf—commonly around 0.08 mm to 0.25 mm depending on focal lens, diode versus CO2 wavelength, air assist, and substrate density. Because shared single-cut puzzle seams remove kerf along both mating edges simultaneously, pieces cut without testing can end up looser than expected on soft wood or excessively tight if aggressive kerf offsets distort small tabs.",
            "Before cutting a full 48-piece or 100-piece board, crop or generate a compact 4-to-9 piece swatch on the exact same sheet stock, adhesive backing, or masked plywood you plan to use. Verify edge cleanliness, charring level, tab neck durability, and tactile assembly feel under real lighting, then record the validated machine profile in your cutter software while keeping the source .jigsawproject file cleanly versioned in JigsawDesigner.",
          ],
          bullets: [
            "Test on identical material thickness, masking tape, and adhesive print mounting—each changes focus and cut behavior.",
            "Inspect the backside of plywood or MDF for blowback marks and confirm pieces drop cleanly without manual force.",
            "Adjust piece density or widen slot necks in JigsawDesigner if narrow tabs char or weaken on dense wood.",
          ],
        },
      ],
      extraFaq: [
        {
          question: "Why should internal puzzle cutlines run before the outer border on a laser cutter?",
          answer: "Cutting the outer boundary last keeps the puzzle sheet anchored to the surrounding stock while every internal seam is cut, preventing shifting or tilt caused by air assist or bed drop.",
        },
        {
          question: "Why did my SVG import at a different physical size in my laser software?",
          answer: "Different vector and cutter programs default to 96 DPI, 72 DPI, or 1 unit = 1 mm when reading SVG files. Check the imported bounding-box dimensions right away and rescale proportionally to your intended finished width and height.",
        },
        {
          question: "Can I prepare both the puzzle geometry and custom tab shape on an iPad before moving to my laser computer?",
          answer: "Yes. JigsawDesigner runs natively on Mac, iPad, and iPhone. You can design and refine the cutlines on iPad or iPhone, export the SVG, and transfer it to the workstation connected to your laser cutter.",
        },
      ],
    },
    "zh-Hans": {
      extraSections: [
        {
          id: "units-scale-and-layer-handoff",
          title: "导入激光软件时的单位核对、图层分工与走刀顺序",
          paragraphs: [
            "从矢量设计软件把拼图 SVG 交给激光控制软件时，最常见的问题是尺寸换算偏差：不同下游软件会按 96 DPI、72 DPI 或 1 单位 = 1 mm 解析坐标。导入后第一步务必核对外框的实际毫米尺寸，必要时锁定纵横比重新设定目标宽高。",
            "走刀顺序同样关键。如果激光先切外轮廓，整块拼图板可能在吹气辅助或蜂窝板间隙中发生轻微位移，导致后续内部切割线错位。把外框与内部切割线分开归类后，就能在下游激光软件中设置先切内线、最后切断外框。",
          ],
          bullets: [
            "导入 SVG 后第一时间检查物理宽高，避免 DPI 差异造成比例缩放错误。",
            "在下游软件中将内部切割线设为优先图层，外轮廓设为最后切断图层。",
            "清理隐藏参考层和多余辅助图形，避免机器误切或误雕。",
            "确认切割图层模式为线切割（Line/Cut）而非填充雕刻。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下载免费单线拼图 SVG 测试你的激光流程"},
            {href: "/how-to-make-a-laser-cut-jigsaw-puzzle", label: "查看完整激光切割拼图分步指南"},
          ],
        },
        {
          id: "kerf-and-material-test-grid",
          title: "大批量切割前的切缝与材料小样测试",
          paragraphs: [
            "激光光斑在烧蚀材料时会形成一定宽度的切缝（常见约 0.08–0.25 mm，受镜片焦距、CO2/半导体光源、气泵辅助与板材密度影响）。单线共享拼图路径会同时消耗相邻两片边缘的材料，因此不经试切直接加工整板，往往会出现拼接偏松或薄颈烧脆的问题。",
            "建议在正式切 48 片或 100 片整板前，先在完全相同的板材、背胶裱纸与保护美纹纸组合上切一小块 4–9 片局部样本，检查背面烟熏、卡扣松紧与颈部韧性；若发现局部过脆，可回到 JigsawDesigner 的 .jigsawproject 文件调宽卡槽颈部或微调片数密度再导出。",
          ],
          bullets: [
            "用与成品完全一致的板厚、裱画胶层和美纹纸做试切，因为胶层与遮蔽纸会改变实际穿透功率。",
            "检查板材背面是否有反烧痕，确认拼片无需暴力掰扯即可自然脱落。",
            "若厚木板上窄颈易碳化，回到 JigsawDesigner 放宽最小卡槽距离或更换更圆润的卡槽模板。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "为什么激光切割拼图要先切内部线再切外框？",
          answer: "最后切断外框能让整块拼图在切内部路径期间保持与周围板材连接，避免受吹气或下沉影响而错位。",
        },
        {
          question: "为什么 SVG 导入激光软件后物理尺寸变了？",
          answer: "不同软件对 SVG 默认采用 96 DPI、72 DPI 或 1 单位 = 1 mm。导入后请第一时间核对边界框尺寸并锁定比例缩放到目标毫米值。",
        },
        {
          question: "可以先在 iPad 上做好拼图 SVG 再传给连着激光机的电脑吗？",
          answer: "可以。JigsawDesigner 原生支持 Mac、iPad 和 iPhone，移动端完成边界、卡槽与节点细修后直接导出 SVG 即可传至激光工作站。",
        },
      ],
    },
    "zh-Hant": {
      extraSections: [
        {
          id: "units-scale-and-layer-handoff",
          title: "匯入雷射軟體時的單位核對、圖層分工與切割順序",
          paragraphs: [
            "將拼圖 SVG 從向量設計工具交給雷射控制軟體時，最常見的狀況是尺寸換算落差：不同下游軟體可能以 96 DPI、72 DPI 或 1 單位 = 1 mm 解讀座標。匯入後第一步務必核對整體毫米寬高，需要時鎖定長寬比重新設定目標尺寸。",
            "切割順序同樣關鍵。若雷射先切斷外輪廓，整片材料在氣泵吹氣或蜂巢網支撐下可能微幅位移，導致後續內部切割線偏位。將外框與內部切割線分層管理，就能在下游軟體設定先切內部、最後切斷外框。",
          ],
          bullets: [
            "匯入 SVG 後立刻檢查實體寬高，避免 DPI 差異造成比例誤差。",
            "在下游軟體將內部切割線設為優先層，外輪廓設為最後切斷層。",
            "移除隱藏參考圖層與多餘輔助線，避免機器誤切或誤雕。",
            "確認切割圖層模式為線切割而非填滿雕刻。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下載免費單線拼圖 SVG 測試你的雷射流程"},
            {href: "/how-to-make-a-laser-cut-jigsaw-puzzle", label: "查看完整雷射切割拼圖分步指南"},
          ],
        },
        {
          id: "kerf-and-material-test-grid",
          title: "整板加工前的切縫與材料小樣測試",
          paragraphs: [
            "雷射光斑燒蝕材料時會產生一定寬度的切縫（常見約 0.08–0.25 mm，取決於焦距、雷射類型、吹氣輔助與材料密度）。單線共享路徑會同時消耗相鄰兩片邊緣的材料，因此未先試切就直接切整板，可能出現拼接過鬆或細頸焦脆的問題。",
            "正式切 48 片或 100 片整板前，建議先以相同板厚、裱貼膠層與遮蔽膠帶切出一小塊 4–9 片樣本，確認背面燒痕、咬合鬆緊與頸部強度；若需調整，再回到 JigsawDesigner 的 .jigsawproject 專案放寬卡槽或微調密度。",
          ],
          bullets: [
            "以與成品完全相同的板材厚度、裱畫背膠與遮蔽紙測試，避免實際穿透功率落差。",
            "檢查板材背面是否有反燒痕，確認拼片無須用力掰開即可自然分離。",
            "若厚木板上窄頸易碳化，回到 JigsawDesigner 調大最小卡槽距離或更換較寬頸的卡槽範本。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "為什麼雷射切割拼圖要先切內部線再切外框？",
          answer: "最後切斷外框能讓拼圖在切割內部接縫期間保持固定於周邊板材，防止因吹氣或下陷造成錯位。",
        },
        {
          question: "為什麼 SVG 匯入雷射軟體後實際尺寸改變了？",
          answer: "不同軟體對 SVG 預設採 96 DPI、72 DPI 或 1 單位 = 1 mm。匯入後請立即核對邊界框尺寸並鎖定比例縮放至目標毫米值。",
        },
        {
          question: "能先在 iPad 上完成拼圖 SVG 再傳給連接雷射機的電腦嗎？",
          answer: "可以。JigsawDesigner 原生支援 Mac、iPad 與 iPhone，在行動裝置完成外框、卡槽與節點細修後匯出 SVG 即可交給雷射工作站。",
        },
      ],
    },
  },

  "custom-jigsaw-puzzle-template": {
    en: {
      seoTitle: "Custom Jigsaw Puzzle Template & SVG Slot Profiles",
      seoDescription:
        "Build, import & reuse custom open-path Bezier jigsaw slot templates in JigsawDesigner, or download free starter puzzle SVG templates for Mac, iPad & iPhone.",
      extraSections: [
        {
          id: "anatomy-of-open-slot-path",
          title: "Anatomy of a well-behaved open-path slot template",
          paragraphs: [
            "Unlike a closed puzzle outer border, a slot template in JigsawDesigner is an open vector curve that defines how one edge transitions from start endpoint to finish endpoint with a recognizable interlocking feature in the middle. Keeping that curve open and single-segment lets the native engine scale, orient, and seat the profile smoothly along interior seams.",
            "Great custom templates share three structural habits: balanced entry and exit tangents so the seam joins cleanly without sharp kinks, deliberate neck clearance wide enough to survive cutting in your target material, and restrained anchor count—typically four to eight well-placed Bezier anchors rather than dozens of noisy points. Fewer, cleaner handles produce smoother arcs across both short and long piece edges.",
          ],
          bullets: [
            "Start and end the open curve cleanly along a predictable baseline so transitions stay continuous.",
            "Keep handle symmetry intentional—use symmetric curves for classic balance or controlled asymmetry for organic leaf and wave styles.",
            "Avoid razor-thin loops or self-crossing strokes inside the slot curve that could sever pieces during cutting.",
            "Test each new custom profile at both low and high piece counts to see how it scales on short border edges.",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "Download Leaf & Rounded slot profile SVGs to study"},
            {href: "/help/templates", label: "Open the complete Template Editor guide"},
          ],
        },
        {
          id: "template-library-portability",
          title: "Building a reusable studio library across Mac, iPad, and iPhone",
          paragraphs: [
            "If you design puzzles for a brand, classroom series, or craft shop, your custom interlock shape becomes a recognizable visual signature. Rather than redrawing curves for every commission, build a small set of tested slot templates—for example, a wide-neck durable profile for thick wooden boards, a classic balanced bulb for everyday tabletop sets, and an expressive botanical or geometric curve for collector editions.",
            "Because JigsawDesigner's Template Editor supports both SVG import and SVG export, you can back up every custom connection profile as a lightweight standalone SVG file, share the exact template between your Mac and iPad, or archive it next to client .jigsawproject packages for future reprints.",
          ],
          bullets: [
            "Name each custom template clearly by intended style and material class (for example, Wide-Neck-Wood or Organic-Leaf).",
            "Export custom slot SVGs into your project folder so every commission preserves both its boundary and its exact slot curve.",
            "Download our Leaf and Rounded Knob slot SVGs from the Free SVG Templates hub to see working open-path geometry in action.",
          ],
        },
      ],
      extraFaq: [
        {
          question: "Why must a custom slot template be an open path instead of a closed shape?",
          answer: "The engine replaces segments along shared piece edges with the template curve from start point to end point. A closed loop has no clear start-to-end seam span, whereas an open Bezier path maps cleanly onto interior cutlines.",
        },
        {
          question: "Can I share my custom slot templates between Mac, iPad, and iPhone?",
          answer: "Yes. Export the slot profile as an SVG file from the Template Editor and import it on your other Apple devices whenever you want the exact same connection curve.",
        },
        {
          question: "Where can I download sample slot profile SVGs to inspect?",
          answer: "Visit the Free SVG Templates page to download both the Leaf and Rounded Knob open-path slot SVGs exported from JigsawDesigner 1.6.0, along with blank 12–100 piece starter templates.",
        },
      ],
    },
    "zh-Hans": {
      extraSections: [
        {
          id: "anatomy-of-open-slot-path",
          title: "高质量开放路径卡槽模板的结构规范",
          paragraphs: [
            "与闭合的拼图外轮廓不同，JigsawDesigner 中的卡槽模板是一条开放式矢量曲线，用来定义一条共享边如何从起点平滑过渡到终点并在中段形成互锁结构。保持单段开放曲线，能让原生引擎在不同长度的内部分片边上稳定缩放与衔接。",
            "好用的自定义卡槽通常具备三个特点：起止切线方向平稳自然，避免接缝处出现生硬折角；颈部留白充足，能在实际切割材料中承受反复拆装；锚点精简克制——通常 4 到 8 个精心摆放的 Bezier 锚点就足够描绘顺滑弧度，远胜于几十个杂乱节点。",
          ],
          bullets: [
            "让开放曲线的起点与终点落在清晰的基准线上，保证边线过渡连贯。",
            "有意识地控制手柄对称性：对称手柄适合经典圆润风格，微非对称手柄可塑造叶片、波浪等自然线条。",
            "避免在卡槽曲线内部出现自相交或极细窄环，防止切割时把拼片切穿。",
            "新建卡槽后建议同时在低片数与高片数下试跑，观察短边上的缩放表现。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下载叶片与圆润卡槽 SVG 示例学习结构"},
            {href: "/help/templates", label: "阅读完整卡槽模板编辑器指南"},
          ],
        },
        {
          id: "template-library-portability",
          title: "打造跨 Mac、iPad 与 iPhone 可复用的卡槽资产库",
          paragraphs: [
            "如果你为品牌礼盒、文创店铺或教学系列持续设计拼图，专属卡槽造型本身就是极强的产品辨识度。建议提前沉淀 3–4 套经过实测的卡槽档案：例如面向厚木板的宽颈耐用款、面向常规桌面拼图的经典圆头款，以及面向收藏款的有机叶片或几何折线款。",
            "借助模板编辑器的 SVG 导入导出能力，每套卡槽都可以保存为几 KB 的独立 SVG 文件，方便在 Mac 与 iPad 之间同步复用，也能随客户项目的 .jigsawproject 包一起归档备查。",
          ],
          bullets: [
            "按风格与适用材料清晰命名模板（如“宽颈木板款”“有机叶片款”）。",
            "把自定义卡槽 SVG 一并存入项目归档目录，确保返单改版时完全复现原手感。",
            "可先从免费 SVG 模板库下载叶片与圆润凸榫卡槽示例直接导入体验。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "为什么自定义卡槽模板必须是开放路径而不是闭合图形？",
          answer: "引擎会把卡槽曲线沿拼片共享边从起点到终点映射替换；闭合图形缺少明确的起止端点，而单段开放 Bezier 路径可以顺滑嵌入每条内部分割线。",
        },
        {
          question: "自定义卡槽可以在 Mac、iPad 和 iPhone 之间共用吗？",
          answer: "可以。在模板编辑器中将卡槽导出为 SVG 文件，即可在你的其他 Apple 设备上导入并复现完全一致的连接轮廓。",
        },
        {
          question: "哪里有可以直接导入参考的卡槽 SVG 示例？",
          answer: "前往免费 SVG 模板库即可下载来自 JigsawDesigner 1.6.0 的叶片与圆润凸榫开放路径卡槽 SVG，以及 12–100 片空白起始拼图模板。",
        },
      ],
    },
    "zh-Hant": {
      extraSections: [
        {
          id: "anatomy-of-open-slot-path",
          title: "高品質開放路徑卡槽範本的結構原則",
          paragraphs: [
            "與封閉的拼圖外輪廓不同，JigsawDesigner 中的卡槽範本是一條開放式向量曲線，用來定義共享邊如何從起點平滑過渡至終點並於中段形成互鎖結構。保持單段開放曲線，能讓原生引擎在不同長度的內部分片邊上穩定縮放與銜接。",
            "實用的自訂卡槽通常具備三個特徵：起訖切線平穩自然，避免接縫出現生硬折角；頸部寬度充足，可承受實際材料反覆拆裝；節點精簡俐落——通常 4 到 8 個精準擺放的 Bezier 錨點即可勾勒順滑曲線，遠優於大量雜亂節點。",
          ],
          bullets: [
            "讓開放曲線的起點與終點落在明確基準線上，確保邊線過渡連貫。",
            "有意識地掌握把手對稱性：對稱把手適合經典圓潤感，適度非對稱則可塑造葉片、波浪等有機造型。",
            "避免在卡槽曲線內部出現自相交或極細窄環，防止切割時切斷拼片。",
            "新建卡槽後建議同時於低片數與高片數測試，觀察短邊上的縮放效果。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下載葉片與圓潤卡槽 SVG 範例參考結構"},
            {href: "/help/templates", label: "閱讀完整卡槽範本編輯器指南"},
          ],
        },
        {
          id: "template-library-portability",
          title: "建立跨 Mac、iPad 與 iPhone 重複使用的卡槽資產庫",
          paragraphs: [
            "若你為品牌禮盒、文創商店或教學系列持續設計拼圖，專屬卡槽造型本身就是鮮明的作品識別度。建議先累積 3–4 套實測過的卡槽檔案：例如厚木板專用寬頸款、常規桌面拼圖經典圓頭款，以及收藏款有機葉片或幾何曲線。",
            "透過範本編輯器的 SVG 匯入匯出功能，每套卡槽都能儲存為輕量獨立 SVG 檔案，方便在 Mac 與 iPad 間共用，也能連同專案的 .jigsawproject 套件一併歸檔以利日後改版。",
          ],
          bullets: [
            "依風格與適用板材清楚命名範本（如「寬頸木板款」「有機葉片款」）。",
            "將自訂卡槽 SVG 與專案歸檔放在一起，確保日後返單能重現相同手感。",
            "可先至免費 SVG 範本庫下載葉片與圓潤凸榫卡槽範例直接匯入體驗。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "為什麼自訂卡槽範本必須是開放路徑而非封閉圖形？",
          answer: "引擎會把卡槽曲線沿拼片共享邊從起點到終點映射替換；封閉圖形沒有明確起訖端點，而單段開放 Bezier 路徑能順滑嵌入每條內部分割線。",
        },
        {
          question: "自訂卡槽可以在 Mac、iPad 與 iPhone 之間共用嗎？",
          answer: "可以。在範本編輯器將卡槽匯出為 SVG 檔案，就能在其他 Apple 裝置上匯入並沿用完全一致的連接輪廓。",
        },
        {
          question: "哪裡可以下載可直接匯入參考的卡槽 SVG 範例？",
          answer: "前往免費 SVG 範本庫即可下載來自 JigsawDesigner 1.6.0 的葉片與圓潤凸榫開放路徑卡槽 SVG，以及 12–100 片空白起始拼圖範本。",
        },
      ],
    },
  },

  "svg-puzzle-editor": {
    en: {
      seoTitle: "SVG Puzzle Editor & Vector Drawing Tool for Apple",
      seoDescription:
        "Draw, import & edit SVG puzzle cutlines with Bezier tools, Point Edit, Layers, 1%–3200% zoom, and .jigsawproject saves natively on Mac, iPad & iPhone.",
      extraSections: [
        {
          id: "precision-editing-workflow",
          title: "Precision node, layer, and transform editing up to 3200% zoom",
          paragraphs: [
            "Puzzle cutline work lives in sub-millimeter details: a tiny gap at a contour closure, a slightly pinched tab neck near an ear or fin, or an extra decorative path sitting inside a cutting group. JigsawDesigner's vector canvas scales smoothly from 1% overview down to 3200% close-up inspection so you can verify exact anchor continuity without guessing.",
            "Because Select and Point Edit work directly on the generated puzzle group as well as imported artwork, you do not have to round-trip back to a desktop illustration suite just to nudge a few anchors, lock a background layer, or rotate a layout to fit your stock orientation. Numeric width, height, position, and rotation readouts in the Inspector complement tactile on-canvas handles on Mac, iPad, and iPhone.",
          ],
          bullets: [
            "Use Select for whole-object alignment, aspect-locked scaling, grouping, and canvas rotation.",
            "Switch to Point Edit to refine individual Bezier anchors and directional control handles on boundaries or generated cutlines.",
            "Lock reference graphics and toggle group visibility in Layers to inspect cut paths in complete isolation.",
            "Rely on full undo/redo history while experimenting with multi-selection edits or contour joins.",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "Download sample SVGs to open and edit in JigsawDesigner"},
            {href: "/help/vector-editing", label: "Read the Vector Editing tool reference"},
          ],
        },
        {
          id: "project-packages-and-svg-fidelity",
          title: "Managing .jigsawproject packages and embedded SVG assets",
          paragraphs: [
            "Working projects are saved as self-contained .jigsawproject packages holding document metadata, editable SVG geometry, and embedded assets. Keeping source projects organized alongside exported SVGs gives you a clean separation between master editable files and finalized deliverables sent to downstream printing or cutting software.",
            "Version 1.6.0 strengthens preservation of embedded images, gradients, patterns, and clipping paths when reopening and re-saving documents. When bringing in artwork from external illustration tools, embed bitmap artwork directly inside the SVG rather than referencing external HTTP URLs so your file opens predictably offline on Mac, iPad, or iPhone.",
          ],
          bullets: [
            "Store a master .jigsawproject archive for every puzzle design so revisions never start from flattened exports.",
            "Embed local imagery inside SVG files before import rather than linking remote HTTP assets.",
            "Use keyboard shortcuts on Mac and iPad with external keyboards to speed up tool switching, zooming, and grouping.",
          ],
        },
      ],
      extraFaq: [
        {
          question: "Can I edit an existing SVG puzzle template downloaded from the web?",
          answer: "Yes. Import the SVG into JigsawDesigner, inspect its groups in the Layers panel, ungroup or isolate paths as needed, refine anchors with Point Edit, and export an updated SVG.",
        },
        {
          question: "What is stored inside a .jigsawproject file?",
          answer: "A .jigsawproject package keeps your document metadata, editable SVG layer hierarchy, and embedded local assets together so you can reopen and revise projects across sessions.",
        },
        {
          question: "Does the editor support Apple Pencil or touch on iPad and iPhone?",
          answer: "Yes. The native Apple interface adapts to Mac, iPad, and iPhone form factors so you can draw freehand contours with Pencil, adjust Bezier handles, and inspect Layers on mobile or desktop.",
        },
      ],
    },
    "zh-Hans": {
      extraSections: [
        {
          id: "precision-editing-workflow",
          title: "最高 3200% 缩放下的精准节点、图层与变换编辑",
          paragraphs: [
            "拼图刀模的成败往往藏在亚毫米细节里：外轮廓未完全闭合的小缺口、靠近异形边缘被挤压的卡扣颈部，或混在切割组里的多余参考路径。JigsawDesigner 支持从 1% 全局视图平滑缩放到 3200% 细节视图，让你在不靠猜测的情况下逐点核查路径连续性。",
            "由于选择工具与点编辑既可用于原始导入图稿，也可直接作用于生成后的拼图分组，你不必为了微调几个锚点、锁定底图或旋转排版方向而反复切换其他桌面矢量软件。画布直观手柄搭配 Inspector 精确数值，在 Mac、iPad 与 iPhone 上均可稳定操作。",
          ],
          bullets: [
            "使用选择工具完成多选对齐、锁定比例缩放、编组/解组与画布内旋转。",
            "切换到点编辑精细调整外框与已生成切割线上的单个 Bezier 锚点与控制柄。",
            "在图层面板锁定参考图并切换显隐，单独隔离检查待切割路径。",
            "借助完整撤销/重做历史，放心尝试多选微调与开放轮廓续画拼接。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下载示例 SVG 在编辑器中上手练习"},
            {href: "/help/vector-editing", label: "阅读完整矢量编辑工具参考"},
          ],
        },
        {
          id: "project-packages-and-svg-fidelity",
          title: ".jigsawproject 项目包管理与 SVG 资产保真",
          paragraphs: [
            "编辑中的作品会保存为自包含的 .jigsawproject 项目包，完整保留文档元数据、可编辑 SVG 层级与嵌入资源。把可编辑母版项目与发往印刷或切割软件的导出 SVG 分开归档，是高效率迭代的关键习惯。",
            "1.6.0 版本进一步强化了重新打开与保存文档时对嵌入图片、渐变、图案和裁剪路径的保留能力。从外部绘图软件导入图稿前，请将位图直接嵌入 SVG 内部，避免使用远程 HTTP 图片链接，以确保在离线环境下同样可靠打开。",
          ],
          bullets: [
            "每个拼图作品都保留一份 .jigsawproject 母版，后续改片数或改尺寸无需从头来过。",
            "导入前把所需位图嵌入 SVG，避免外部 HTTP 引用在离线设备上缺失。",
            "在 Mac 或外接键盘的 iPad 上搭配快捷键快速切换工具、缩放与编组。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "可以导入外部下载的空白拼图 SVG 模板继续修改吗？",
          answer: "可以。将 SVG 导入 JigsawDesigner 后，在图层面板查看分组结构、按需解组隔离路径，并用点编辑修改节点后再重新导出 SVG。",
        },
        {
          question: ".jigsawproject 文件里保存了哪些内容？",
          answer: ".jigsawproject 包保存文档元数据、可编辑的 SVG 图层树以及嵌入的本地资源，方便后续随时打开继续修订。",
        },
        {
          question: "iPad 和 iPhone 端也支持点编辑和图层管理吗？",
          answer: "支持。JigsawDesigner 针对 Mac、iPad 与 iPhone 分别适配了界面布局，在移动设备上同样可以使用绘图工具、点编辑与图层面板。",
        },
      ],
    },
    "zh-Hant": {
      extraSections: [
        {
          id: "precision-editing-workflow",
          title: "最高 3200% 縮放下的精準節點、圖層與變形編輯",
          paragraphs: [
            "拼圖刀模的品質往往取決於亞毫米細節：外輪廓未完全封閉的微小缺口、靠近異形邊緣被擠壓的卡扣頸部，或混在切割群組裡的多餘參考路徑。JigsawDesigner 支援從 1% 全景平滑縮放至 3200% 細節檢視，無須憑感覺即可逐點確認路徑連續性。",
            "由於選取工具與節點編輯既適用於匯入圖稿，也能直接作用於產生後的拼圖群組，你不必只為微調幾個錨點、鎖定底圖或旋轉排版方向而來回切換其他桌面向量軟體。畫布手把搭配 Inspector 精確數值，在 Mac、iPad 與 iPhone 上皆可流暢操作。",
          ],
          bullets: [
            "使用選取工具完成多選對齊、鎖定比例縮放、群組/解散群組與畫布旋轉。",
            "切換至節點編輯精細微調外框與產生切割線上的個別 Bezier 錨點與控制把手。",
            "在圖層面板鎖定參考圖並切換顯示狀態，單獨隔離檢查切割路徑。",
            "搭配完整還原/重做紀錄，安心嘗試多選調整與開放輪廓接續繪製。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下載範例 SVG 在編輯器中實際練習"},
            {href: "/help/vector-editing", label: "閱讀完整向量編輯工具參考"},
          ],
        },
        {
          id: "project-packages-and-svg-fidelity",
          title: ".jigsawproject 專案套件管理與 SVG 資源保留",
          paragraphs: [
            "編輯中的作品會儲存為自包含的 .jigsawproject 專案套件，完整保留文件中繼資料、可編輯 SVG 階層與嵌入資源。將可編輯母版專案與交給印刷或切割軟體的匯出 SVG 分開歸檔，是穩定維護版本的好習慣。",
            "1.6.0 版本強化了重新開啟與儲存文件時對嵌入圖片、漸層、圖樣與裁剪路徑的保留可靠度。從外部繪圖軟體匯入圖稿前，請先將點陣圖直接嵌入 SVG，避免引用遠端 HTTP 圖片網址，以確保離線狀態下仍可正常開啟。",
          ],
          bullets: [
            "每款拼圖皆保留一份 .jigsawproject 母版，後續改片數或改尺寸無需重做。",
            "匯入前先將必要圖片嵌入 SVG，避免遠端 HTTP 引用在離線裝置失效。",
            "在 Mac 或外接鍵盤的 iPad 上善用快速鍵加速工具切換、縮放與群組管理。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "可以匯入網路下載的空白拼圖 SVG 範本繼續修改嗎？",
          answer: "可以。將 SVG 匯入 JigsawDesigner 後，於圖層面板檢視群組階層、按需求解散群組隔離路徑，並以節點編輯調整錨點後再重新匯出 SVG。",
        },
        {
          question: ".jigsawproject 檔案裡儲存了哪些資訊？",
          answer: ".jigsawproject 套件集中儲存文件中繼資料、可編輯 SVG 圖層樹與嵌入的本地資源，方便跨階段隨時開啟修訂。",
        },
        {
          question: "iPad 與 iPhone 端同樣支援節點編輯和圖層管理嗎？",
          answer: "支援。JigsawDesigner 為 Mac、iPad 與 iPhone 分別最佳化操作介面，行動裝置上同樣具備繪圖工具、節點編輯與圖層面板。",
        },
      ],
    },
  },

  "how-to-make-a-laser-cut-jigsaw-puzzle": {
    en: {
      seoTitle: "How to Make a Laser-Cut Jigsaw Puzzle SVG Guide",
      seoDescription:
        "Step-by-step guide to creating a laser-cut jigsaw puzzle SVG: closed outline setup, custom slot templates, Point Edit cleanup, kerf tests & project revisions.",
      extraSections: [
        {
          id: "refine-fit-and-revisions",
          title: "5. Evaluate your test cut and iterate in .jigsawproject",
          paragraphs: [
            "Inspect the pieces from your small scrap test under normal handling. Gently lift two joined pieces by one corner to check whether the interlock holds cleanly, and flex the narrowest tab neck to confirm it does not split along the wood grain or delaminate mounted artwork. If pieces feel overly fragile or awkwardly shaped near curved perimeter corners, return to your saved .jigsawproject document rather than attempting fragile edits on a flattened cutter file.",
            "In JigsawDesigner, you can either nudge individual Bezier anchors in Point Edit or toggle off the first generated group, widen Minimum Slot Distance, swap to a sturdier open-path slot profile, and generate a revised cutline pass in the same file. Versioning clean master projects saves hours whenever you switch wood suppliers or change sheet thickness.",
          ],
          bullets: [
            "Check interlock tightness both along and across the plywood grain direction.",
            "Document the validated cutter speed, power, pass count, and material thickness in your workshop notes.",
            "Keep your winning slot template exported as an SVG so future puzzles match the exact tested fit.",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "Download free starter templates & slot profiles to practice"},
            {href: "/custom-jigsaw-puzzle-template", label: "Learn how to design sturdier custom slot profiles"},
          ],
        },
        {
          id: "scale-multi-size-editions",
          title: "6. Produce multiple difficulty editions from one master outline",
          paragraphs: [
            "Once your outer silhouette and custom slot template are validated on real stock, you can build an entire difficulty ladder—such as a 24-piece beginner edition, a 48-piece family edition, and a 100-piece challenge edition—from the exact same closed master outline. Keeping the silhouette layer locked in your master .jigsawproject lets you duplicate the project, adjust Target Piece Count and Grid Size, inspect minimum neck width at the new scale, and export clean SVG cutlines for each SKU.",
          ],
          bullets: [
            "Duplicate the master .jigsawproject for each piece-count tier so every edition remains independently editable.",
            "Re-check narrow contour tips whenever increasing piece count so tiny edge fragments do not form.",
            "Export clearly named SVG files that include silhouette name, finished dimensions, and piece count.",
          ],
        },
      ],
      extraFaq: [
        {
          question: "How many pieces should I start with for my first laser-cut jigsaw puzzle?",
          answer: "Start with 12 to 24 pieces on a manageable 150–240 mm board. Larger pieces make it much easier to evaluate kerf fit, charring, masking cleanup, and tab neck durability before moving up to 48 or 100+ pieces.",
        },
        {
          question: "Do I need a separate desktop vector app to tweak generated puzzle cutlines?",
          answer: "No. JigsawDesigner returns the generated puzzle as an editable SVG group with Layers, Select, Point Edit, and numeric transforms built in across Mac, iPad, and iPhone.",
        },
        {
          question: "Where can I grab ready-to-test blank puzzle SVGs before drawing my own outline?",
          answer: "Head to our Free SVG Templates hub to download blank 12, 24, 48, and 100-piece single-cut SVGs plus circular and heart starter outlines.",
        },
      ],
    },
    "zh-Hans": {
      extraSections: [
        {
          id: "refine-fit-and-revisions",
          title: "5. 评估试切手感并在 .jigsawproject 中迭代",
          paragraphs: [
            "拿到小样试切片后，在正常把玩状态下轻轻拎起相连的两片测试咬合紧实度，并适度轻折最窄的凸榫颈部，检查是否容易顺木纹断裂或导致裱纸起翘。如果发现弧形边缘出现过小碎片或局部颈部偏薄，请直接回到保存好的 .jigsawproject 项目修订，而不要在激光软件里硬改孤立线条。",
            "在 JigsawDesigner 中，你可以直接用点编辑微调局部锚点，或隐藏第一版生成分组，放宽最小卡槽距离、切换更宽颈的卡槽模板重新生成一版并排对比。规范保留母版项目包，在更换板材批次或厚度时能节省大量返工时间。",
          ],
          bullets: [
            "分别沿木纹方向和垂直木纹方向检查卡扣强度与咬合松紧。",
            "在工作台笔记中记录已验证的材料厚度、速度、功率与吹气设置。",
            "将验证手感最佳的卡槽模板导出为独立 SVG 备存，供后续系列统一套用。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下载免费起始模板与卡槽示例上手测试"},
            {href: "/custom-jigsaw-puzzle-template", label: "学习如何设计更耐用的自定义卡槽轮廓"},
          ],
        },
        {
          id: "scale-multi-size-editions",
          title: "6. 基于同一外框衍生多难度片数版本",
          paragraphs: [
            "当外轮廓与自定义卡槽在实际板材上验证通过后，你可以围绕同一个闭合母版轮廓快速构建多档难度产品线——例如 24 片亲子款、48 片日常款与 100 片进阶款。在母版 .jigsawproject 中锁定外框图层并复制项目，分别调整目标片数与网格大小、复核缩小后的最小颈宽，即可批量导出规范命名的多规格 SVG 刀模。",
          ],
          bullets: [
            "按片数档位复制独立 .jigsawproject 文件，确保每款规格可单独维护。",
            "提高片数密度后重新放大检查尖角边缘，避免出现易脱落碎屑。",
            "导出 SVG 时在文件名中写明造型名称、实际毫米尺寸与片数，方便车间调用。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "第一次尝试激光切割拼图，建议从多少片开始？",
          answer: "建议先从 150–240 mm 幅面的 12–24 片开始。较大拼片更直观地反映切缝松紧、焦痕清理与卡扣强度，验证稳定后再逐步做到 48 片或 100 片以上。",
        },
        {
          question: "微调生成后的拼图切割线还需要额外买桌面矢量软件吗？",
          answer: "不需要。JigsawDesigner 本身就会将生成结果作为可编辑 SVG 分组返回，并在 Mac、iPad 与 iPhone 上内置图层、选择、点编辑与精确变换功能。",
        },
        {
          question: "不想从零画外框，哪里可以先下载测试用的空白拼图 SVG？",
          answer: "你可以前往本站免费 SVG 模板库直接下载 12、24、48、100 片单线空白模板，以及圆形与心形起始外框。",
        },
      ],
    },
    "zh-Hant": {
      extraSections: [
        {
          id: "refine-fit-and-revisions",
          title: "5. 評估試切手感並在 .jigsawproject 中迭代",
          paragraphs: [
            "取得小樣試切片後，在正常拿取狀態下輕提相連的兩片測試咬合緊實度，並適度輕壓最窄的凸榫頸部，確認不易順木紋斷裂或造成裱紙翹邊。若發現弧形邊緣出現過小碎片或局部頸部偏薄，請直接回到儲存好的 .jigsawproject 專案修訂，避免在雷射軟體內零散修改線段。",
            "在 JigsawDesigner 中，你可以直接用節點編輯微調局部錨點，或隱藏第一版產生群組，放寬最小卡槽距離、改用更寬頸的卡槽範本重新產生一版並排對照。妥善保留母版專案套件，在更換板材批次或厚度時能省下大量重工時間。",
          ],
          bullets: [
            "分別沿木紋方向與垂直木紋方向檢查卡扣強度與咬合鬆緊。",
            "在工作室紀錄中記下已驗證的材料厚度、速度、功率與吹氣設定。",
            "將實測手感最佳的卡槽範本匯出為獨立 SVG 備存，供後續系列統一沿用。",
          ],
          links: [
            {href: "/free-puzzle-svg-templates", label: "下載免費起始範本與卡槽範例實際測試"},
            {href: "/custom-jigsaw-puzzle-template", label: "學習如何設計更耐用的自訂卡槽輪廓"},
          ],
        },
        {
          id: "scale-multi-size-editions",
          title: "6. 透過同一外框衍生多難度片數版本",
          paragraphs: [
            "當外輪廓與自訂卡槽在實際板材驗證通過後，你能圍繞同一個封閉母版輪廓快速規劃多檔難度產品線——例如 24 片親子款、48 片日常款與 100 片進階款。在母版 .jigsawproject 中鎖定外框圖層並複製專案，分別調整目標片數與網格大小、複核縮放後的最小頸寬，即可匯出清楚命名的多規格 SVG 刀模。",
          ],
          bullets: [
            "依片數檔位複製獨立 .jigsawproject 檔案，確保每款規格皆可單獨維護。",
            "提高片數密度後重新放大檢查尖角邊緣，避免產生過小碎屑。",
            "匯出 SVG 時於檔名標註造型名稱、實體毫米尺寸與片數，方便後續辨識。",
          ],
        },
      ],
      extraFaq: [
        {
          question: "第一次嘗試雷射切割拼圖，建議從幾片開始？",
          answer: "建議先從 150–240 mm 幅面的 12–24 片起步。較大拼片更容易觀察切縫鬆緊、焦痕清理與卡扣耐用度，穩定後再進階至 48 片或 100 片以上。",
        },
        {
          question: "微調產生後的拼圖切割線還需要額外購買桌面向量軟體嗎？",
          answer: "不需要。JigsawDesigner 會將產生結果以可編輯 SVG 群組返回，並在 Mac、iPad 與 iPhone 內建圖層、選取、節點編輯與精準變形工具。",
        },
        {
          question: "不想從零繪製外框，哪裡可以先下載測試用的空白拼圖 SVG？",
          answer: "可前往本站免費 SVG 範本庫直接下載 12、24、48、100 片單線空白範本，以及圓形與心形起始外框。",
        },
      ],
    },
  },
};

export function applyTierOneMarketingDepth(
  slug: MarketingSlug,
  locale: TierOneLocale,
  base: ArticleContent,
): ArticleContent {
  const overlay = MARKETING_DEPTH[slug][locale];
  return {
    ...base,
    seoTitle: overlay.seoTitle ?? base.seoTitle,
    seoDescription: overlay.seoDescription ?? base.seoDescription,
    sections: [...base.sections, ...overlay.extraSections],
    faq: [...(base.faq ?? []), ...overlay.extraFaq],
  };
}
