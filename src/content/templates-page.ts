import type {VersionedMediaPath} from "@/config/media";
import {PRODUCT_FACTS} from "@/config/product";
import type {ContentFaq, RelatedLink, TierOneLocale} from "./types";

export type TemplateCategory = "starter-grid" | "shaped-outline" | "exported-example" | "slot-profile";

export interface PuzzleTemplateItem {
  readonly id: string;
  readonly category: TemplateCategory;
  readonly title: string;
  readonly summary: string;
  readonly src: VersionedMediaPath;
  readonly filename: string;
  readonly alt: string;
  readonly sourceLabel: string;
  readonly piecesLabel: string;
  readonly dimensionsLabel: string;
  readonly structureLabel: string;
}

export interface TemplatesGuideStep {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly bullets: readonly string[];
}

export interface TemplatesPageContent {
  readonly navLabel: string;
  readonly homeCardEyebrow: string;
  readonly homeCardTitle: string;
  readonly homeCardDescription: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly starterHeading: string;
  readonly starterIntro: string;
  readonly exportedHeading: string;
  readonly exportedIntro: string;
  readonly guideHeading: string;
  readonly guideIntro: string;
  readonly faqHeading: string;
  readonly relatedHeading: string;
  readonly labels: {
    readonly home: string;
    readonly pageName: string;
    readonly breadcrumbs: string;
    readonly downloadSvg: string;
    readonly pieces: string;
    readonly dimensions: string;
    readonly structure: string;
    readonly source: string;
    readonly usageNoteTitle: string;
    readonly usageNoteBody: string;
    readonly ctaTitle: string;
    readonly ctaDescription: string;
    readonly ctaLabel: string;
    readonly ctaAria: string;
  };
  readonly starterTemplates: readonly PuzzleTemplateItem[];
  readonly exportedTemplates: readonly PuzzleTemplateItem[];
  readonly guideSteps: readonly TemplatesGuideStep[];
  readonly faq: readonly ContentFaq[];
  readonly related: readonly RelatedLink[];
}

const TEMPLATES_PAGES: Record<TierOneLocale, TemplatesPageContent> = {
  en: {
    navLabel: "Free SVG Templates",
    homeCardEyebrow: "Downloadable vector assets",
    homeCardTitle: "Free Jigsaw Puzzle SVG Templates",
    homeCardDescription:
      "Download blank 12, 24, 48, and 100-piece single-cut puzzle SVGs, circle and heart outlines, plus real JigsawDesigner 1.6.0 exported examples and slot profiles.",
    seoTitle: "Free Jigsaw Puzzle SVG Templates (12–100 Pieces)",
    seoDescription:
      "Download free editable jigsaw puzzle SVG templates (12, 24, 48, 100 pieces, circle, heart) plus JigsawDesigner 1.6.0 exported cutlines and open slot profiles.",
    eyebrow: "Free SVG Template Library",
    title: "Free Editable Jigsaw Puzzle SVG Templates",
    intro:
      "Download clean single-cut geometric puzzle templates, closed starter outlines, and real JigsawDesigner 1.6.0 SVG exports. Inspect the paths in any vector editor or import an outline and slot profile into JigsawDesigner on Mac, iPad, or iPhone to generate custom piece counts.",
    starterHeading: "Blank Geometric Puzzle SVG Templates & Outlines",
    starterIntro:
      "Each rectangular and circular file separates the outer border (#111827) from shared single-cut internal Bezier interlock lines (#1A66CC) so adjacent edges are cut once instead of twice. The heart file supplies a clean closed boundary ready to fill with any piece density.",
    exportedHeading: "JigsawDesigner 1.6.0 Exported Cutlines & Slot Profiles",
    exportedIntro:
      "Explore genuine SVG cutlines exported from JigsawDesigner 1.6.0 on irregular boundaries, alongside two open-path slot profile SVGs you can import directly into the Template Editor.",
    guideHeading: "How to Customize and Prepare These SVG Templates",
    guideIntro:
      "Use these files as starting geometry for prototyping, layout sizing, or testing your own cutting workflow.",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Continue with JigsawDesigner workflows",
    labels: {
      home: "Home",
      pageName: "Free SVG Templates",
      breadcrumbs: "Breadcrumbs",
      downloadSvg: "Download SVG",
      pieces: "Layout",
      dimensions: "Nominal size",
      structure: "SVG structure",
      source: "Source",
      usageNoteTitle: "Vector geometry note",
      usageNoteBody:
        "All templates are provided as editable SVG vector geometry without machine-specific power, speed, or kerf settings. Always verify units, scale, stroke interpretation, and run a small scrap test in your downstream cutting software before committing material.",
      ctaTitle: "Need a custom piece count, boundary, or interlock shape?",
      ctaDescription:
        `Open any closed SVG boundary in JigsawDesigner ${PRODUCT_FACTS.currentVersion} on Mac, iPad, or iPhone, draw your own open Bezier slot profile, and refine every node. Includes ${PRODUCT_FACTS.freeGenerationLimit} free generations; Premium unlocks unlimited generation and SVG export.`,
      ctaLabel: "Download JigsawDesigner on the App Store",
      ctaAria: "Download JigsawDesigner on the App Store",
    },
    starterTemplates: [
      {
        id: "blank-12-piece",
        category: "starter-grid",
        title: "12-Piece Blank Puzzle SVG (4×3)",
        summary: "Large interlocking pieces suited for toddler boards, thick plywood prototypes, and quick kerf calibration tests.",
        src: "/templates/blank-puzzle-12-piece-v1.svg",
        filename: "jigsawdesigner-blank-12-piece-4x3.svg",
        alt: "12-piece 4 by 3 blank jigsaw puzzle SVG cutline template with rounded outer border and single-cut blue internal tabs",
        sourceLabel: "Starter single-cut SVG template",
        piecesLabel: "12 pieces (4×3 grid)",
        dimensionsLabel: "200 × 150 mm active area",
        structureLabel: "outer-boundary + internal-cutlines groups",
      },
      {
        id: "blank-24-piece",
        category: "starter-grid",
        title: "24-Piece Blank Puzzle SVG (6×4)",
        summary: "Balanced tabletop size for photo mounts, gift box inserts, classroom handouts, and acrylic tray layouts.",
        src: "/templates/blank-puzzle-24-piece-v1.svg",
        filename: "jigsawdesigner-blank-24-piece-6x4.svg",
        alt: "24-piece 6 by 4 blank jigsaw puzzle SVG cutline template with single-cut interlocking Bezier lines",
        sourceLabel: "Starter single-cut SVG template",
        piecesLabel: "24 pieces (6×4 grid)",
        dimensionsLabel: "240 × 160 mm active area",
        structureLabel: "outer-boundary + internal-cutlines groups",
      },
      {
        id: "blank-48-piece",
        category: "starter-grid",
        title: "48-Piece Blank Puzzle SVG (8×6)",
        summary: "Medium-density cutline grid scaled for A4-class laser beds and cardstock or thin basswood projects.",
        src: "/templates/blank-puzzle-48-piece-v1.svg",
        filename: "jigsawdesigner-blank-48-piece-8x6.svg",
        alt: "48-piece 8 by 6 blank jigsaw puzzle SVG cutline template with alternating interlocking tabs",
        sourceLabel: "Starter single-cut SVG template",
        piecesLabel: "48 pieces (8×6 grid)",
        dimensionsLabel: "320 × 240 mm active area",
        structureLabel: "outer-boundary + internal-cutlines groups",
      },
      {
        id: "blank-100-piece",
        category: "starter-grid",
        title: "100-Piece Blank Puzzle SVG (10×10)",
        summary: "Square 100-piece grid with compact 30 × 30 mm cells for testing fine kerf tolerance and dense artwork registration.",
        src: "/templates/blank-puzzle-100-piece-v1.svg",
        filename: "jigsawdesigner-blank-100-piece-10x10.svg",
        alt: "100-piece 10 by 10 square blank jigsaw puzzle SVG cutline template",
        sourceLabel: "Starter single-cut SVG template",
        piecesLabel: "100 pieces (10×10 grid)",
        dimensionsLabel: "300 × 300 mm active area",
        structureLabel: "outer-boundary + internal-cutlines groups",
      },
      {
        id: "circle-9-piece",
        category: "shaped-outline",
        title: "Circular Puzzle SVG Template (9 Pieces)",
        summary: "Closed circular outer boundary with internal Bezier cutlines trimmed cleanly to the circumference.",
        src: "/templates/circle-puzzle-outline-v1.svg",
        filename: "jigsawdesigner-circle-9-piece.svg",
        alt: "Circular jigsaw puzzle SVG template with 9 interlocking pieces inside a round outer boundary",
        sourceLabel: "Starter single-cut SVG template",
        piecesLabel: "9 pieces inside circle",
        dimensionsLabel: "192 mm outer diameter",
        structureLabel: "outer-boundary circle + clipped cutlines",
      },
      {
        id: "heart-outline",
        category: "shaped-outline",
        title: "Heart Puzzle Outer Boundary SVG",
        summary: "Clean closed cubic Bezier heart contour ready to import into JigsawDesigner and subdivide into any target piece count.",
        src: "/templates/heart-puzzle-outline-v1.svg",
        filename: "jigsawdesigner-heart-boundary-outline.svg",
        alt: "Clean closed heart outer boundary SVG vector path for custom jigsaw puzzle generation",
        sourceLabel: "Starter closed-boundary SVG",
        piecesLabel: "Outer contour (import to generate)",
        dimensionsLabel: "176 × 166 mm heart contour",
        structureLabel: "Single closed cubic Bezier path",
      },
    ],
    exportedTemplates: [
      {
        id: "exported-dragon",
        category: "exported-example",
        title: "Dragon Shaped Puzzle Cutlines SVG",
        summary: "Real SVG output generated inside JigsawDesigner 1.6.0 from a complex non-rectangular dragon silhouette.",
        src: "/product/dragon-v1.svg",
        filename: "jigsawdesigner-v1-6-dragon-example.svg",
        alt: "Dragon shaped jigsaw puzzle SVG exported from JigsawDesigner 1.6.0 showing interlocking paths along an irregular contour",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} exported SVG`,
        piecesLabel: "Irregular silhouette cutlines",
        dimensionsLabel: "257 × 276 SVG units",
        structureLabel: "Editable Generated Jigsaw group",
      },
      {
        id: "exported-fruit",
        category: "exported-example",
        title: "Fruit Contour Puzzle Cutlines SVG",
        summary: "Shaped botanical silhouette generated by the native C++ engine with editable vector paths returned to Layers.",
        src: "/product/fruit-v1.svg",
        filename: "jigsawdesigner-v1-6-fruit-example.svg",
        alt: "Fruit shaped jigsaw puzzle SVG cutlines exported from JigsawDesigner 1.6.0",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} exported SVG`,
        piecesLabel: "Custom shaped puzzle cutlines",
        dimensionsLabel: "425 × 425 SVG units",
        structureLabel: "Editable Generated Jigsaw group",
      },
      {
        id: "slot-leaf",
        category: "slot-profile",
        title: "Leaf Open-Path Slot Profile SVG",
        summary: "Custom asymmetric organic slot curve exported from JigsawDesigner. Import into the Template Editor to style internal edges.",
        src: "/product/slot-leaf-v1.svg",
        filename: "jigsawdesigner-slot-profile-leaf.svg",
        alt: "Leaf style open-path Bezier puzzle slot template SVG from JigsawDesigner 1.6.0",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} slot profile SVG`,
        piecesLabel: "Open-path slot template",
        dimensionsLabel: "159 × 224 SVG units",
        structureLabel: "Single open Bezier connection path",
      },
      {
        id: "slot-round",
        category: "slot-profile",
        title: "Rounded Knob Open-Path Slot Profile SVG",
        summary: "Balanced curved tab profile for reusable connection styling inside JigsawDesigner's Templates panel.",
        src: "/product/slot-round-v1.svg",
        filename: "jigsawdesigner-slot-profile-round.svg",
        alt: "Rounded knob open-path Bezier puzzle slot template SVG from JigsawDesigner 1.6.0",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} slot profile SVG`,
        piecesLabel: "Open-path slot template",
        dimensionsLabel: "159 × 224 SVG units",
        structureLabel: "Single open Bezier connection path",
      },
    ],
    guideSteps: [
      {
        id: "why-single-cut",
        title: "1. Why single-cut shared SVG paths matter",
        body: "Many generic graphics export each puzzle piece as an independent closed polygon, placing two identical lines directly on top of one another along every shared edge. When sent to a laser or drag-knife cutter, duplicated lines cut the same seam twice, widening the kerf and charring thin necks.",
        bullets: [
          "The rectangular and circular starter SVGs here store internal seams as continuous shared paths inside #internal-cutlines.",
          "The outer perimeter is isolated in #outer-boundary so you can assign internal cuts first and outer cutout second in your cutting software.",
        ],
      },
      {
        id: "customize-in-app",
        title: "2. Import outlines or slot profiles into JigsawDesigner",
        body: "When you need a different piece density, a custom silhouette such as an animal or logo, or your own signature tab profile, import any closed SVG outline or open slot curve into JigsawDesigner 1.6.0.",
        bullets: [
          "Import heart-puzzle-outline-v1.svg (or your own closed SVG) onto the canvas, then set Grid Size, Target Piece Count, and Min/Max Slot Distance.",
          "Import slot-leaf-v1.svg or slot-round-v1.svg inside the Template Editor to inspect how open Bezier handles shape the generated interlocks.",
          "Switch to Point Edit after generation to move anchors, relax tight corners near the perimeter, and save a reusable .jigsawproject file.",
        ],
      },
      {
        id: "preflight-before-cut",
        title: "3. Preflight units, scale, and kerf downstream",
        body: "Different vector and cutter programs interpret unitless SVG coordinates at 96 DPI, 72 DPI, or 1 unit = 1 mm. Confirm physical dimensions before cutting a full sheet.",
        bullets: [
          "Check the bounding box width and height immediately after opening the SVG in your cutting software and rescale if your tool defaults to pixel DPI.",
          "Cut a 2×2 test section on scrap stock to confirm piece fit and neck strength for your exact plywood, MDF, acrylic, or chipboard thickness.",
        ],
      },
    ],
    faq: [
      {
        question: "Are these blank jigsaw puzzle SVG templates free to download?",
        answer: "Yes. You can download all six starter geometric SVG files and the four JigsawDesigner 1.6.0 sample exports directly from this page without creating an account.",
      },
      {
        question: "Can I resize the SVG templates without losing curve smoothness?",
        answer: "Yes. Every template uses cubic Bezier vector paths rather than raster pixels, so scaling preserves smooth curves. Always check minimum tab neck width after scaling down for thin or brittle materials.",
      },
      {
        question: "How do I change the piece count or tab shape?",
        answer: "Import the heart outline, a rectangle, or any closed SVG contour into JigsawDesigner on Mac, iPad, or iPhone. Choose a built-in or custom open-path slot template, set target piece count and slot distance, and generate a new editable SVG cutline group.",
      },
      {
        question: "Which file format are the templates provided in?",
        answer: "Every template on this page is provided in SVG format, matching JigsawDesigner's native SVG import and export workflow.",
      },
      {
        question: "Do these templates include laser speed, power, or kerf settings?",
        answer: "No. SVG templates supply clean vector cutline geometry only. Assign cut order, kerf offset, speed, power, and material safety checks inside your downstream cutting software.",
      },
    ],
    related: [
      {
        href: "/custom-jigsaw-puzzle-template",
        title: "Custom Slot Templates",
        description: "Draw, import, and reuse open-path Bezier connection profiles in the Template Editor.",
      },
      {
        href: "/jigsaw-dieline-generator",
        title: "Jigsaw Dieline Generator",
        description: "Understand outline boundaries, shared cutlines, tabs, blanks, and vector refinement.",
      },
      {
        href: "/laser-cut-jigsaw-puzzle-svg",
        title: "Laser-Cut Jigsaw SVG Workflow",
        description: "Follow the preflight checklist before sending SVG geometry to downstream cutting software.",
      },
      {
        href: "/how-to-make-a-laser-cut-jigsaw-puzzle",
        title: "Step-by-Step Laser Puzzle Guide",
        description: "Walk through boundary setup, generation, point editing, and downstream validation.",
      },
    ],
  },
  "zh-Hans": {
    navLabel: "免费 SVG 模板库",
    homeCardEyebrow: "免费矢量模板资源",
    homeCardTitle: "免费拼图 SVG 模板下载",
    homeCardDescription:
      "免费下载 12、24、48、100 片单线切割空白拼图 SVG、圆形与心形轮廓，以及 JigsawDesigner 1.6.0 真实导出示例与卡槽轮廓。",
    seoTitle: "免费拼图 SVG 模板下载（12–100 片与异形轮廓）",
    seoDescription:
      "免费下载可编辑空白拼图 SVG 模板（12、24、48、100 片、圆形、心形外框）及 JigsawDesigner 1.6.0 真实导出的切割线与卡槽路径。",
    eyebrow: "免费 SVG 模板库",
    title: "免费可编辑拼图 SVG 模板下载",
    intro:
      "免费获取结构清晰的单线切割空白拼图模板、闭合异形起始外框，以及来自 JigsawDesigner 1.6.0 的真实导出 SVG。你可以直接在矢量软件中检查路径，或导入到 Mac、iPad、iPhone 版 JigsawDesigner 中重新生成任意片数与卡槽风格。",
    starterHeading: "空白几何拼图 SVG 模板与闭合外框",
    starterIntro:
      "矩形与圆形模板将外边界（#111827）与内部共享单线 Bezier 切割路径（#1A66CC）分图层组织，避免相邻拼片重复切割；心形模板提供干净的闭合外框，便于直接导入生成自定义片数。",
    exportedHeading: "JigsawDesigner 1.6.0 真实导出示例与卡槽轮廓",
    exportedIntro:
      "查看 JigsawDesigner 1.6.0 在不规则轮廓上真实生成的切割线 SVG，并下载两个可直接导入模板编辑器的开放路径卡槽轮廓。",
    guideHeading: "如何自定义并预检这些拼图 SVG 模板",
    guideIntro: "把这些文件作为打样、尺寸校核或学习矢量拼图刀模结构的起点。",
    faqHeading: "常见问题",
    relatedHeading: "继续探索 JigsawDesigner 工作流",
    labels: {
      home: "首页",
      pageName: "免费 SVG 模板库",
      breadcrumbs: "面包屑导航",
      downloadSvg: "下载 SVG",
      pieces: "结构规格",
      dimensions: "参考尺寸",
      structure: "图层结构",
      source: "来源",
      usageNoteTitle: "矢量几何使用说明",
      usageNoteBody:
        "本页所有模板仅提供可编辑的 SVG 矢量切割线几何，不包含特定机器的功率、速度或切缝参数。正式切割材料前，请务必在下游切割软件中核对单位、物理尺寸、描边规则，并用余料做小样测试。",
      ctaTitle: "需要自定义片数、异形外框或专属卡槽形状？",
      ctaDescription:
        `在 Mac、iPad 或 iPhone 上使用 JigsawDesigner ${PRODUCT_FACTS.currentVersion} 导入任意闭合 SVG 外框，绘制或导入开放式 Bezier 卡槽模板，并在生成后继续做节点微调。内置 ${PRODUCT_FACTS.freeGenerationLimit} 次免费生成，Premium 解锁无限生成与 SVG 导出。`,
      ctaLabel: "前往 App Store 下载 JigsawDesigner",
      ctaAria: "前往 App Store 下载 JigsawDesigner",
    },
    starterTemplates: [
      {
        id: "blank-12-piece",
        category: "starter-grid",
        title: "12 片空白拼图 SVG（4×3）",
        summary: "大尺寸互锁拼片，适合儿童木板拼图原型、厚夹板试切与快速切缝松紧测试。",
        src: "/templates/blank-puzzle-12-piece-v1.svg",
        filename: "jigsawdesigner-blank-12-piece-4x3.svg",
        alt: "12 片 4×3 空白拼图 SVG 切割线模板，包含圆角外框与蓝色单线内部卡槽",
        sourceLabel: "单线切割起始 SVG 模板",
        piecesLabel: "12 片（4×3 网格）",
        dimensionsLabel: "200 × 150 mm 有效区",
        structureLabel: "outer-boundary 与 internal-cutlines 分组",
      },
      {
        id: "blank-24-piece",
        category: "starter-grid",
        title: "24 片空白拼图 SVG（6×4）",
        summary: "适合照片装裱、礼盒内衬、课堂教具与亚克力桌面拼图的均衡片数。",
        src: "/templates/blank-puzzle-24-piece-v1.svg",
        filename: "jigsawdesigner-blank-24-piece-6x4.svg",
        alt: "24 片 6×4 空白拼图 SVG 切割线模板，采用单线共享 Bezier 互锁路径",
        sourceLabel: "单线切割起始 SVG 模板",
        piecesLabel: "24 片（6×4 网格）",
        dimensionsLabel: "240 × 160 mm 有效区",
        structureLabel: "outer-boundary 与 internal-cutlines 分组",
      },
      {
        id: "blank-48-piece",
        category: "starter-grid",
        title: "48 片空白拼图 SVG（8×6）",
        summary: "适配 A4 级桌面切割幅面的中等密度刀模，适合卡纸与薄椴木层板。",
        src: "/templates/blank-puzzle-48-piece-v1.svg",
        filename: "jigsawdesigner-blank-48-piece-8x6.svg",
        alt: "48 片 8×6 空白拼图 SVG 切割线模板，包含交替方向互锁卡扣",
        sourceLabel: "单线切割起始 SVG 模板",
        piecesLabel: "48 片（8×6 网格）",
        dimensionsLabel: "320 × 240 mm 有效区",
        structureLabel: "outer-boundary 与 internal-cutlines 分组",
      },
      {
        id: "blank-100-piece",
        category: "starter-grid",
        title: "100 片空白拼图 SVG（10×10）",
        summary: "30 × 30 mm 紧凑方格，用于测试精细切缝容差与高密度图文对位。",
        src: "/templates/blank-puzzle-100-piece-v1.svg",
        filename: "jigsawdesigner-blank-100-piece-10x10.svg",
        alt: "100 片 10×10 正方形空白拼图 SVG 切割线模板",
        sourceLabel: "单线切割起始 SVG 模板",
        piecesLabel: "100 片（10×10 网格）",
        dimensionsLabel: "300 × 300 mm 有效区",
        structureLabel: "outer-boundary 与 internal-cutlines 分组",
      },
      {
        id: "circle-9-piece",
        category: "shaped-outline",
        title: "圆形拼图 SVG 模板（9 片）",
        summary: "闭合圆形外边界搭配精确裁剪至圆周的内部 Bezier 互锁切割线。",
        src: "/templates/circle-puzzle-outline-v1.svg",
        filename: "jigsawdesigner-circle-9-piece.svg",
        alt: "圆形 9 片拼图 SVG 模板，内部切割线准确终止于圆周外框",
        sourceLabel: "单线切割起始 SVG 模板",
        piecesLabel: "圆形内 9 片结构",
        dimensionsLabel: "192 mm 外圆直径",
        structureLabel: "圆形外框 + 圆周裁剪内部切割线",
      },
      {
        id: "heart-outline",
        category: "shaped-outline",
        title: "心形拼图闭合外框 SVG",
        summary: "对称平滑的三次 Bezier 心形闭合轮廓，可直接导入 JigsawDesigner 生成任意目标片数。",
        src: "/templates/heart-puzzle-outline-v1.svg",
        filename: "jigsawdesigner-heart-boundary-outline.svg",
        alt: "干净的闭合心形外边界 SVG 矢量路径，用于生成自定义心形拼图",
        sourceLabel: "闭合边界起始 SVG",
        piecesLabel: "外框轮廓（导入后生成）",
        dimensionsLabel: "176 × 166 mm 心形轮廓",
        structureLabel: "单一闭合三次 Bezier 路径",
      },
    ],
    exportedTemplates: [
      {
        id: "exported-dragon",
        category: "exported-example",
        title: "龙形不规则轮廓拼图 SVG",
        summary: "由 JigsawDesigner 1.6.0 基于复杂龙形剪影真实生成的拼图切割线导出文件。",
        src: "/product/dragon-v1.svg",
        filename: "jigsawdesigner-v1-6-dragon-example.svg",
        alt: "JigsawDesigner 1.6.0 导出的龙形异形轮廓拼图 SVG 切割线示例",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 导出 SVG`,
        piecesLabel: "复杂异形剪影切割线",
        dimensionsLabel: "257 × 276 SVG 单位",
        structureLabel: "可编辑 Generated Jigsaw 分组",
      },
      {
        id: "exported-fruit",
        category: "exported-example",
        title: "水果轮廓拼图 SVG",
        summary: "原生 C++ 引擎在不规则轮廓内生成的切割路径，回到图层面板后仍可继续点编辑。",
        src: "/product/fruit-v1.svg",
        filename: "jigsawdesigner-v1-6-fruit-example.svg",
        alt: "JigsawDesigner 1.6.0 导出的水果造型拼图 SVG 切割线示例",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 导出 SVG`,
        piecesLabel: "定制造型拼图切割线",
        dimensionsLabel: "425 × 425 SVG 单位",
        structureLabel: "可编辑 Generated Jigsaw 分组",
      },
      {
        id: "slot-leaf",
        category: "slot-profile",
        title: "叶片风格开放路径卡槽 SVG",
        summary: "从 JigsawDesigner 导出的非对称有机卡槽曲线，可导入模板编辑器定制内部连接风格。",
        src: "/product/slot-leaf-v1.svg",
        filename: "jigsawdesigner-slot-profile-leaf.svg",
        alt: "JigsawDesigner 1.6.0 导出的叶片风格开放路径 Bezier 卡槽模板 SVG",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 卡槽轮廓 SVG`,
        piecesLabel: "开放路径卡槽模板",
        dimensionsLabel: "159 × 224 SVG 单位",
        structureLabel: "单一开放 Bezier 连接路径",
      },
      {
        id: "slot-round",
        category: "slot-profile",
        title: "圆润凸榫开放路径卡槽 SVG",
        summary: "均衡顺滑的圆头卡槽轮廓，可直接导入 JigsawDesigner 模板面板重复使用。",
        src: "/product/slot-round-v1.svg",
        filename: "jigsawdesigner-slot-profile-round.svg",
        alt: "JigsawDesigner 1.6.0 导出的圆润凸榫开放路径 Bezier 卡槽模板 SVG",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 卡槽轮廓 SVG`,
        piecesLabel: "开放路径卡槽模板",
        dimensionsLabel: "159 × 224 SVG 单位",
        structureLabel: "单一开放 Bezier 连接路径",
      },
    ],
    guideSteps: [
      {
        id: "why-single-cut",
        title: "1. 为什么单线共享路径对切割至关重要",
        body: "许多普通图形会把每一片拼图导出为独立的闭合多边形，导致相邻接缝处存在两条完全重合的线条。激光或刻字刀会在同一位置重复走刀两次，造成切缝偏宽、边缘烧焦或细颈断裂。",
        bullets: [
          "本页矩形与圆形起始模板均将内部切割线整理为连续单线路径（#internal-cutlines）。",
          "外框单独放在 #outer-boundary 分组中，方便在下游切割软件里先切内部再切外轮廓。",
        ],
      },
      {
        id: "customize-in-app",
        title: "2. 将外框或卡槽导入 JigsawDesigner 进行定制",
        body: "当你需要调整片数密度、使用动物/徽标等自定义异形边界，或打造专属卡槽语言时，可直接把 SVG 导入 JigsawDesigner 1.6.0。",
        bullets: [
          "将 heart-puzzle-outline-v1.svg 或自己的闭合 SVG 导入画布，调整网格大小、目标片数与最小/最大卡槽距离后生成。",
          "在模板编辑器中导入 slot-leaf-v1.svg 或 slot-round-v1.svg，观察开放式 Bezier 控制柄如何影响连接形态。",
          "生成后切换到点编辑微调边缘过窄的角落，并保存为 .jigsawproject 项目包方便后续改版。",
        ],
      },
      {
        id: "preflight-before-cut",
        title: "3. 下游切割前的单位、尺寸与试切预检",
        body: "不同矢量与激光软件对无单位 SVG 的默认换算不同（96 DPI、72 DPI 或 1 单位 = 1 mm），正式加工前务必先做尺寸校验。",
        bullets: [
          "导入下游切割软件后第一时间核对整体宽高，若软件按像素 DPI 解释请按目标毫米尺寸等比缩放。",
          "先在同材质边角料上截取 2×2 局部测试卡扣松紧与颈部强度，再切整张板材。",
        ],
      },
    ],
    faq: [
      {
        question: "这些空白拼图 SVG 模板可以免费下载吗？",
        answer: "可以。本页 6 个几何起始模板和 4 个 JigsawDesigner 1.6.0 导出示例均可直接免费下载，无需注册账号。",
      },
      {
        question: "缩放这些 SVG 模板会影响曲线平滑度吗？",
        answer: "不会。所有模板均由三次 Bezier 矢量路径构成，任意缩放都不会出现像素锯齿；缩小尺寸时请注意检查薄板材下的卡扣颈部宽度。",
      },
      {
        question: "如果想改片数或更换卡槽形状怎么办？",
        answer: "在 Mac、iPad 或 iPhone 版 JigsawDesigner 中导入心形外框或任意闭合 SVG 边界，选择内置或自定义开放路径卡槽模板，设置目标片数与卡槽距离即可重新生成可编辑的 SVG 切割线分组。",
      },
      {
        question: "模板提供哪些文件格式？",
        answer: "本页全部模板均提供 SVG 格式，与 JigsawDesigner 的原生 SVG 导入导出工作流保持一致。",
      },
      {
        question: "这些模板包含激光功率、速度或切缝参数吗？",
        answer: "不包含。SVG 模板仅提供干净的矢量切割线几何；走刀顺序、切缝补偿、速度、功率及设备安全检查需在下游切割软件中按具体材料设置。",
      },
    ],
    related: [
      {
        href: "/custom-jigsaw-puzzle-template",
        title: "自定义卡槽模板",
        description: "在模板编辑器中绘制、导入并复用开放路径 Bezier 连接轮廓。",
      },
      {
        href: "/jigsaw-dieline-generator",
        title: "拼图刀模生成器",
        description: "深入了解外轮廓、共享切割线、凸榫凹口结构与矢量细修流程。",
      },
      {
        href: "/laser-cut-jigsaw-puzzle-svg",
        title: "激光切割拼图 SVG 工作流",
        description: "将导出的 SVG 交给下游激光切割软件前的完整预检清单。",
      },
      {
        href: "/how-to-make-a-laser-cut-jigsaw-puzzle",
        title: "激光切割拼图分步指南",
        description: "从准备闭合边界到生成、点编辑和下游验证的完整步骤。",
      },
    ],
  },
  "zh-Hant": {
    navLabel: "免費 SVG 範本庫",
    homeCardEyebrow: "免費向量範本資源",
    homeCardTitle: "免費拼圖 SVG 範本下載",
    homeCardDescription:
      "免費下載 12、24、48、100 片單線切割空白拼圖 SVG、圓形與心形輪廓，以及 JigsawDesigner 1.6.0 真實匯出範例與卡槽輪廓。",
    seoTitle: "免費拼圖 SVG 範本下載（12–100 片與異形輪廓）",
    seoDescription:
      "免費下載可編輯空白拼圖 SVG 範本（12、24、48、100 片、圓形、心形外框）及 JigsawDesigner 1.6.0 真實匯出的切割線與卡槽路徑。",
    eyebrow: "免費 SVG 範本庫",
    title: "免費可編輯拼圖 SVG 範本下載",
    intro:
      "免費取得結構清晰的單線切割空白拼圖範本、封閉異形起始外框，以及來自 JigsawDesigner 1.6.0 的真實匯出 SVG。你可以直接在向量軟體中檢查路徑，或匯入到 Mac、iPad、iPhone 版 JigsawDesigner 中重新產生任意片數與卡槽風格。",
    starterHeading: "空白幾何拼圖 SVG 範本與封閉外框",
    starterIntro:
      "矩形與圓形範本將外邊界（#111827）與內部共享單線 Bezier 切割路徑（#1A66CC）分群組整理，避免相鄰拼片重複切割；心形範本提供乾淨的封閉外框，便於直接匯入產生自訂片數。",
    exportedHeading: "JigsawDesigner 1.6.0 真實匯出範例與卡槽輪廓",
    exportedIntro:
      "檢視 JigsawDesigner 1.6.0 在不規則輪廓上真實產生的切割線 SVG，並下載兩個可直接匯入範本編輯器的開放路徑卡槽輪廓。",
    guideHeading: "如何自訂並預檢這些拼圖 SVG 範本",
    guideIntro: "將這些檔案作為打樣、尺寸校核或熟悉向量拼圖刀模結構的起點。",
    faqHeading: "常見問題",
    relatedHeading: "繼續探索 JigsawDesigner 工作流程",
    labels: {
      home: "首頁",
      pageName: "免費 SVG 範本庫",
      breadcrumbs: "麵包屑導覽",
      downloadSvg: "下載 SVG",
      pieces: "結構規格",
      dimensions: "參考尺寸",
      structure: "圖層結構",
      source: "來源",
      usageNoteTitle: "向量幾何使用說明",
      usageNoteBody:
        "本頁所有範本僅提供可編輯的 SVG 向量切割線幾何，不包含特定機器的功率、速度或切縫參數。正式切割材料前，請務必在下游切割軟體中核對單位、實際尺寸、描邊規則，並先用餘料做小樣測試。",
      ctaTitle: "需要自訂片數、異形外框或專屬卡槽形狀？",
      ctaDescription:
        `在 Mac、iPad 或 iPhone 上使用 JigsawDesigner ${PRODUCT_FACTS.currentVersion} 匯入任意封閉 SVG 外框，繪製或匯入開放式 Bezier 卡槽範本，並在產生後繼續做節點微調。內建 ${PRODUCT_FACTS.freeGenerationLimit} 次免費產生，Premium 解鎖無限產生與 SVG 匯出。`,
      ctaLabel: "前往 App Store 下載 JigsawDesigner",
      ctaAria: "前往 App Store 下載 JigsawDesigner",
    },
    starterTemplates: [
      {
        id: "blank-12-piece",
        category: "starter-grid",
        title: "12 片空白拼圖 SVG（4×3）",
        summary: "大尺寸互鎖拼片，適合兒童木板拼圖原型、厚合板試切與快速切縫鬆緊測試。",
        src: "/templates/blank-puzzle-12-piece-v1.svg",
        filename: "jigsawdesigner-blank-12-piece-4x3.svg",
        alt: "12 片 4×3 空白拼圖 SVG 切割線範本，包含圓角外框與藍色單線內部卡槽",
        sourceLabel: "單線切割起始 SVG 範本",
        piecesLabel: "12 片（4×3 網格）",
        dimensionsLabel: "200 × 150 mm 有效區",
        structureLabel: "outer-boundary 與 internal-cutlines 群組",
      },
      {
        id: "blank-24-piece",
        category: "starter-grid",
        title: "24 片空白拼圖 SVG（6×4）",
        summary: "適合照片裝裱、禮盒內襯、課堂教具與壓克力桌面拼圖的均衡片數。",
        src: "/templates/blank-puzzle-24-piece-v1.svg",
        filename: "jigsawdesigner-blank-24-piece-6x4.svg",
        alt: "24 片 6×4 空白拼圖 SVG 切割線範本，採用單線共享 Bezier 互鎖路徑",
        sourceLabel: "單線切割起始 SVG 範本",
        piecesLabel: "24 片（6×4 網格）",
        dimensionsLabel: "240 × 160 mm 有效區",
        structureLabel: "outer-boundary 與 internal-cutlines 群組",
      },
      {
        id: "blank-48-piece",
        category: "starter-grid",
        title: "48 片空白拼圖 SVG（8×6）",
        summary: "適配 A4 級桌面切割幅面的中等密度刀模，適合卡紙與薄椴木合板。",
        src: "/templates/blank-puzzle-48-piece-v1.svg",
        filename: "jigsawdesigner-blank-48-piece-8x6.svg",
        alt: "48 片 8×6 空白拼圖 SVG 切割線範本，包含交替方向互鎖卡扣",
        sourceLabel: "單線切割起始 SVG 範本",
        piecesLabel: "48 片（8×6 網格）",
        dimensionsLabel: "320 × 240 mm 有效區",
        structureLabel: "outer-boundary 與 internal-cutlines 群組",
      },
      {
        id: "blank-100-piece",
        category: "starter-grid",
        title: "100 片空白拼圖 SVG（10×10）",
        summary: "30 × 30 mm 緊湊方格，用於測試精細切縫容差與高密度圖文對位。",
        src: "/templates/blank-puzzle-100-piece-v1.svg",
        filename: "jigsawdesigner-blank-100-piece-10x10.svg",
        alt: "100 片 10×10 正方形空白拼圖 SVG 切割線範本",
        sourceLabel: "單線切割起始 SVG 範本",
        piecesLabel: "100 片（10×10 網格）",
        dimensionsLabel: "300 × 300 mm 有效區",
        structureLabel: "outer-boundary 與 internal-cutlines 群組",
      },
      {
        id: "circle-9-piece",
        category: "shaped-outline",
        title: "圓形拼圖 SVG 範本（9 片）",
        summary: "封閉圓形外邊界搭配精確裁剪至圓周的內部 Bezier 互鎖切割線。",
        src: "/templates/circle-puzzle-outline-v1.svg",
        filename: "jigsawdesigner-circle-9-piece.svg",
        alt: "圓形 9 片拼圖 SVG 範本，內部切割線準確終止於圓周外框",
        sourceLabel: "單線切割起始 SVG 範本",
        piecesLabel: "圓形內 9 片結構",
        dimensionsLabel: "192 mm 外圓直徑",
        structureLabel: "圓形外框 + 圓周裁剪內部切割線",
      },
      {
        id: "heart-outline",
        category: "shaped-outline",
        title: "心形拼圖封閉外框 SVG",
        summary: "對稱平滑的三次 Bezier 心形封閉輪廓，可直接匯入 JigsawDesigner 產生任意目標片數。",
        src: "/templates/heart-puzzle-outline-v1.svg",
        filename: "jigsawdesigner-heart-boundary-outline.svg",
        alt: "乾淨的封閉心形外邊界 SVG 向量路徑，用於產生自訂心形拼圖",
        sourceLabel: "封閉邊界起始 SVG",
        piecesLabel: "外框輪廓（匯入後產生）",
        dimensionsLabel: "176 × 166 mm 心形輪廓",
        structureLabel: "單一封閉三次 Bezier 路徑",
      },
    ],
    exportedTemplates: [
      {
        id: "exported-dragon",
        category: "exported-example",
        title: "龍形不規則輪廓拼圖 SVG",
        summary: "由 JigsawDesigner 1.6.0 根據複雜龍形剪影真實產生的拼圖切割線匯出檔案。",
        src: "/product/dragon-v1.svg",
        filename: "jigsawdesigner-v1-6-dragon-example.svg",
        alt: "JigsawDesigner 1.6.0 匯出的龍形異形輪廓拼圖 SVG 切割線範例",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 匯出 SVG`,
        piecesLabel: "複雜異形剪影切割線",
        dimensionsLabel: "257 × 276 SVG 單位",
        structureLabel: "可編輯 Generated Jigsaw 群組",
      },
      {
        id: "exported-fruit",
        category: "exported-example",
        title: "水果輪廓拼圖 SVG",
        summary: "原生 C++ 引擎在不規則輪廓內產生的切割路徑，回到圖層面板後仍可繼續節點編輯。",
        src: "/product/fruit-v1.svg",
        filename: "jigsawdesigner-v1-6-fruit-example.svg",
        alt: "JigsawDesigner 1.6.0 匯出的水果造型拼圖 SVG 切割線範例",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 匯出 SVG`,
        piecesLabel: "客製造型拼圖切割線",
        dimensionsLabel: "425 × 425 SVG 單位",
        structureLabel: "可編輯 Generated Jigsaw 群組",
      },
      {
        id: "slot-leaf",
        category: "slot-profile",
        title: "葉片風格開放路徑卡槽 SVG",
        summary: "從 JigsawDesigner 匯出的非對稱有機卡槽曲線，可匯入範本編輯器客製內部連接風格。",
        src: "/product/slot-leaf-v1.svg",
        filename: "jigsawdesigner-slot-profile-leaf.svg",
        alt: "JigsawDesigner 1.6.0 匯出的葉片風格開放路徑 Bezier 卡槽範本 SVG",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 卡槽輪廓 SVG`,
        piecesLabel: "開放路徑卡槽範本",
        dimensionsLabel: "159 × 224 SVG 單位",
        structureLabel: "單一開放 Bezier 連接路徑",
      },
      {
        id: "slot-round",
        category: "slot-profile",
        title: "圓潤凸榫開放路徑卡槽 SVG",
        summary: "均衡順滑的圓頭卡槽輪廓，可直接匯入 JigsawDesigner 範本面板重複使用。",
        src: "/product/slot-round-v1.svg",
        filename: "jigsawdesigner-slot-profile-round.svg",
        alt: "JigsawDesigner 1.6.0 匯出的圓潤凸榫開放路徑 Bezier 卡槽範本 SVG",
        sourceLabel: `JigsawDesigner ${PRODUCT_FACTS.currentVersion} 卡槽輪廓 SVG`,
        piecesLabel: "開放路徑卡槽範本",
        dimensionsLabel: "159 × 224 SVG 單位",
        structureLabel: "單一開放 Bezier 連接路徑",
      },
    ],
    guideSteps: [
      {
        id: "why-single-cut",
        title: "1. 為什麼單線共享路徑對切割至關重要",
        body: "許多一般圖形會將每一片拼圖匯出為獨立的封閉多邊形，導致相鄰接縫處存在兩條完全重疊的線條。雷射或割字刀會在同一位置重複走刀兩次，造成切縫偏寬、邊緣燒焦或細頸斷裂。",
        bullets: [
          "本頁矩形與圓形起始範本皆將內部切割線整理為連續單線路徑（#internal-cutlines）。",
          "外框獨立放在 #outer-boundary 群組中，方便在下游切割軟體裡先切內部再切外輪廓。",
        ],
      },
      {
        id: "customize-in-app",
        title: "2. 將外框或卡槽匯入 JigsawDesigner 進行客製",
        body: "當你需要調整片數密度、使用動物或徽標等自訂異形邊界，或打造專屬卡槽風格時，可直接把 SVG 匯入 JigsawDesigner 1.6.0。",
        bullets: [
          "將 heart-puzzle-outline-v1.svg 或自己的封閉 SVG 匯入畫布，調整網格大小、目標片數與最小/最大卡槽距離後產生。",
          "在範本編輯器中匯入 slot-leaf-v1.svg 或 slot-round-v1.svg，觀察開放式 Bezier 控制把手如何影響連接形態。",
          "產生後切換至節點編輯微調邊緣過窄的角落，並儲存為 .jigsawproject 專案套件方便後續改版。",
        ],
      },
      {
        id: "preflight-before-cut",
        title: "3. 下游切割前的單位、尺寸與試切預檢",
        body: "不同向量與雷射軟體對無單位 SVG 的預設換算不同（96 DPI、72 DPI 或 1 單位 = 1 mm），正式加工前務必先做尺寸校核。",
        bullets: [
          "匯入下游切割軟體後第一時間核對整體寬高，若軟體按像素 DPI 解讀請依目標毫米尺寸等比縮放。",
          "先在同材質餘料上截取 2×2 局部測試卡扣鬆緊與頸部強度，再切整張板材。",
        ],
      },
    ],
    faq: [
      {
        question: "這些空白拼圖 SVG 範本可以免費下載嗎？",
        answer: "可以。本頁 6 個幾何起始範本和 4 個 JigsawDesigner 1.6.0 匯出範例皆可直接免費下載，無需註冊帳號。",
      },
      {
        question: "縮放這些 SVG 範本會影響曲線平滑度嗎？",
        answer: "不會。所有範本均由三次 Bezier 向量路徑構成，任意縮放都不會出現像素鋸齒；縮小尺寸時請注意檢查薄板材下的卡扣頸部寬度。",
      },
      {
        question: "如果想改片數或更換卡槽形狀怎麼辦？",
        answer: "在 Mac、iPad 或 iPhone 版 JigsawDesigner 中匯入心形外框或任意封閉 SVG 邊界，選擇內建或自訂開放路徑卡槽範本，設定目標片數與卡槽距離即可重新產生可編輯的 SVG 切割線群組。",
      },
      {
        question: "範本提供哪些檔案格式？",
        answer: "本頁全部範本皆提供 SVG 格式，與 JigsawDesigner 的原生 SVG 匯入匯出工作流程保持一致。",
      },
      {
        question: "這些範本包含雷射功率、速度或切縫參數嗎？",
        answer: "不包含。SVG 範本僅提供乾淨的向量切割線幾何；走刀順序、切縫補償、速度、功率及設備安全檢查需在下游切割軟體中依實際材料設定。",
      },
    ],
    related: [
      {
        href: "/custom-jigsaw-puzzle-template",
        title: "自訂卡槽範本",
        description: "在範本編輯器中繪製、匯入並重複使用開放路徑 Bezier 連接輪廓。",
      },
      {
        href: "/jigsaw-dieline-generator",
        title: "拼圖刀模產生器",
        description: "深入瞭解外輪廓、共享切割線、凸榫凹口結構與向量細修流程。",
      },
      {
        href: "/laser-cut-jigsaw-puzzle-svg",
        title: "雷射切割拼圖 SVG 工作流程",
        description: "將匯出的 SVG 交給下游雷射切割軟體前的完整預檢清單。",
      },
      {
        href: "/how-to-make-a-laser-cut-jigsaw-puzzle",
        title: "雷射切割拼圖分步指南",
        description: "從準備封閉邊界到產生、節點編輯與下游驗證的完整步驟。",
      },
    ],
  },
};

export function getTemplatesPage(locale: TierOneLocale): TemplatesPageContent {
  return TEMPLATES_PAGES[locale];
}
