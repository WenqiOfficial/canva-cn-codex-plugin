// Each range starts at an exact line prefix and ends before the next marker.
// Unreviewed API instructions outside the selected sections stay upstream.
export const skills = {
  'apply-brand': {
    description: '将已有品牌的字体、颜色、Logo 和视觉规范应用到可画中国版设计，需要实际改稿或制作品牌副本时使用。',
    blocks: ['read','source','media','edit','deliver'],
    ranges: [['### A. Make it bespoke','- **Logo:**'],['### B. Quality gate','7. **Warnings:**']],
    steps: `1. 用 \`list-brand-kits\` 找到套件并核实名称。如果只能读到名称或图标，向用户索取色值、字体和真实 Logo，或使用确认过的参考稿。不要猜色值，也不能创建或修改品牌套件。
2. 记录品牌特征、标题层级和标志留白。确定工作副本，用 format_text 调整文字，用 recolor_element 改支持的元素，用 update_fill 或 insert_fill 放入真实素材。按实际比例缩放，保留原意。
3. 对照下方检查表复核品牌辨识度、可读性、对齐、遮挡和素材。最多修复两轮，仍有问题就列出页码和原因。预览通过后按下方流程请求保存。`
  },
  'instagram-post': {
    description: '在可画中国版制作 Instagram 单图、轮播或限时动态静态稿，也适用于用户指定尺寸的社交图文。',
    blocks: ['read','source','generate','media','resize','edit','merge','deliver'],
    ranges: [['### 1. Understand','### 2. Create'],['### 5. Inspect and Repair','### 6. Deliver']],
    steps: `1. 确认发布位置、受众、文案、素材和尺寸。默认建议竖版贴文 1080×1350，方图 1080×1080，限时动态 1080×1920。小红书笔记单独选择 xiaohongshu。
2. 有品牌或照片要求时用真实素材和已有设计或模板。自由创作的静态贴文可先生成 poster，再按目标改尺寸。只要建议时不创建。
3. 轮播按封面、信息、行动提示组织，保持同一尺寸和视觉层级。优先在同一设计中逐页编辑，核对页数、顺序和手机预览。只交付静态设计，不声称已发布。`
  },
  'social-media-campaign': {
    description: '规划并制作可画中国版多平台静态社媒活动、小红书系列图、轮播和跨渠道营销素材，适合成套交付。',
    blocks: ['read','source','generate','media','resize','edit','merge','deliver'],
    ranges: [['Use a modern layout appropriate','## Extract brand'],['### Layout and branding review','Perform this review']],
    steps: `1. 汇总活动目标、受众、渠道、日期、优惠条件、品牌和行动提示。列出每个交付物的尺寸与页数，先取得用户对计划的确认。默认建议一张主图和一套三页轮播。视频需求只列分镜或人工步骤，不生成视频。
2. 先完成主视觉，再统一字体、色彩和标志位置，按渠道调整构图。小红书用 xiaohongshu，其他静态画面可用 poster。指定品牌或产品时采用已核实素材，不能依赖模型复原。
3. 逐页核对价格、优惠期限、条款、字号和边距。明确列出已完成、待选方案和未完成项，分别给出可用链接。整套计划确认不代替每次合并及编辑保存审批。`
  },
  'thumbnail-maker': {
    description: '用可画中国版制作 YouTube 或其他视频平台的静态封面，比较用户提供的截图、关键帧，设计标题和构图。',
    blocks: ['read','source','media','generate','resize','edit','deliver'],
    ranges: [['- **Provided stills:**','- **YouTube link:**'],['Pick the best 2-3 frames','Use `remove-background`']],
    steps: `1. 明确视频主题、标题、平台和素材权限。只需创意时先给构图建议。用户提供画面时挑选 2–3 帧并说明理由，不搬运他人封面。
2. 真实人物或指定画面必须使用原素材和可编辑模板。无指定画面的概念稿可用 poster 起稿。YouTube 横版可先按 16:9、1280×720 制作，用户给出尺寸时以其为准。
3. 保持一个突出主体和简短标题，避开右下角时长区域，缩小预览核对辨识度。需要抠图时请用户先在可画处理或提供透明素材。`
  },
  'agent-guide': {
    description: '在可画中国版创建海报、PPT 演示文稿、小红书笔记或简历，搜索和整理设计，导入公开文件、导出及选择合适的可画工具。',
    blocks: ['read','generate','source','media','resize','merge','deliver'],
    ranges: [['1. **Gather the content.**','3. **Create or open**'],['- **Never invent IDs','- **Missing scope']],
    steps: `1. 咨询问题用 \`help\` 的 prompt，需要核实当前账户时才用 \`get-logged-in-account-details\`。查找设计用 \`search-designs\`，翻页用 continuation，核对页面用 \`get-design-pages\`。
2. 区分从零生成、精确复用和文件转换。仅当用户要转换已公开的 HTTPS 源文档或网页时才用 \`import-design-from-url\` 的 url 和 name。不得把私有、本地或代理生成文件转为公网链接。不能将扁平图片还原为分层设计。
3. 用 \`search-folders\` 和 \`list-folder-items\` 确认位置。用户要求新建文件夹时给 \`create-folder\` 传 name、parent_folder_id；明确要求移动时给 \`move-item-to-folder\` 传 item_id、to_folder_id。
4. 修改已有设计转 \`canva-edit-design\`，品牌检查转 \`canva-brand-check\`，成批填充转 \`canva-bulk-create\`，印刷宣传单转 \`canva-create-flyer\`。授权失效时请用户在 Codex 重新连接 canva-cn，再重试一次。`
  },
  'autofill': {
    description: '在可画中国版把一条记录、文字、图片或图表数据填入已有品牌模板或带自动填充字段的设计。',
    blocks: ['read','media','fill','deliver'],
    ranges: [['## 3. Map the data','### Media fields']],
    steps: `1. 通过链接、设计 ID 或 \`search-brand-templates\` 定位唯一来源。先读字段及类型，逐字段映射，列出缺失、冲突及会保留的占位内容。
2. 缩短非关键文案前说明变化。价格、日期、法律文本和姓名不改写。含歧义或缺值先确认。多条记录转 \`canva-bulk-create\`。
3. 按下方规则填充，读取结果，逐页检查图片、文字截断、遗留占位符与图表。返回新设计或明确报告覆盖结果。`
  },
  'brand-check': {
    description: '只读检查可画中国版设计与品牌套件、品牌手册或参考设计的一致性，报告偏差和不能核实的项目。',
    blocks: ['read'],
    ranges: [['### Step 4: Compare','### Step 6: Offer']],
    steps: `1. 用 \`list-brand-kits\` 查找指定套件，同名或多个候选需消歧。优先使用用户提供的色值、字体和参考稿。只有图标或名称时，不能推断完整规范。
2. 阅读所有目标页的元素和预览。区分工具返回的精确值和仅凭画面做的判断。对照下方维度，标明页码、元素、观察值、目标值和修正建议。
3. 只给出报告，不自动修改或评论。用户要求修复时再转 \`canva-apply-brand\`。`
  },
  'bulk-create': {
    description: '将 CSV、表格或多条结构化记录批量套入可画中国版模板，每行创建一个独立设计，跟踪成败与重试。',
    blocks: ['read','media','fill','deliver'],
    ranges: [['### Step 1: Get the Data','- **URL**'],['Once parsed, show','### Step 2:'],['### Step 4: Map CSV','**Matching rules:**']],
    steps: `1. 读取用户指定的数据，检查表头、空值、重复行、图片和总数。确定唯一模板或带字段的设计，留存表头与字段的映射，敏感内容仅显示必要部分。
2. 展示映射、数量和异常行，先确认一条样例。核对样例设计后，等待批量执行授权，明确样例是否计入总数。每行调用一次填充，禁止批量覆盖原稿。
3. 逐行记录行号、状态、返回 ID、链接与错误。超时先核对是否已成功，避免重复创建。只重试失败行。按成功、跳过、失败和待核实分组汇总。`
  },
  'create-flyer': {
    description: '在可画中国版制作活动传单、促销单页、宣传海报和 A4、A5 等印刷或电子宣传单。',
    blocks: ['read','source','generate','media','resize','edit','deliver'],
    ranges: [['- **What:**','### 3. Settle use']],
    reference: 'flyer-formats.md',
    steps: `1. 依据下方清单核对活动事实，集中询问必要缺项。确认电子或印刷用途、纸张和方向。中国印刷单页无指定时可建议 A4 竖版，查 [纸张尺寸](references/flyer-formats.md)。
2. 有指定素材时优先套用模板。纯文字创意可用 poster，按主信息、举办时间地点、行动提示和必要条款分层，生成后核实实际画布。
3. 对照原文逐项复核日期、地址、联系方式、二维码和价格。核对实际输出尺寸与清晰度，96 ppi 的画布换算不能充当印刷分辨率保证。按印厂要求提示人工检查出血、裁切和试印。`
  },
  'design-feedback': {
    description: '点评可画中国版设计、PPT、海报和社交图，按页给出视觉层级、可读性、信息及无障碍改进建议。',
    blocks: ['read'],
    ranges: [['### Step 3: Evaluate','### Step 5: Offer']],
    steps: `1. 明确受众、场景和目标，读取每页内容及缩略图。预览受限时只评可核实的部分，不凭空判断颜色或位置。
2. 按下方清单列最重要的三项，再逐页说明问题、影响和具体改法，保留值得延续的部分。示例仅用于展示格式。
3. 默认只在对话中报告。用户明确要求留言并确认内容时才用 \`comment-on-design\`，传 design_id 和 message_plaintext，提醒协作者可见。需要改稿转 \`canva-edit-design\`。`
  },
  'edit-design': {
    description: '在可画中国版编辑或修复现有设计，替换文字和图片、调整排版、更新演讲者备注或增删及重排页面，并预览保存。',
    blocks: ['read','media','edit','merge','deliver'],
    ranges: [['## Choose supported operations',null]],
    steps: `1. 区分改原稿与做副本。要保留原稿时先 \`copy-design\`，并对新 ID 开事务。确认页码和目标元素，保留未要求改动的内容。
2. 文字按目标选择 replace_text、find_and_replace_text、format_text，图片替换用 update_fill 并传 asset_type、asset_id、alt_text，页面备注用 replace_speaker_notes。定位、缩放或重排前先核对实时允许的操作与 ID。
3. 每次操作后检查返回的元素与预览，避免沿用失效 ID。明确报告未完成操作。按下方审批流程保存或取消，事务出错先核查状态，不能盲目重放。`
  },
  'implement-feedback': {
    description: '汇总可画中国版设计上的评论、回复和审稿意见，按确认的范围修改设计并跟踪未完成项。',
    blocks: ['read','edit','deliver'],
    ranges: [['### Step 3: Triage','### Step 4: Apply']],
    steps: `1. 用 \`list-comments\` 阅读目标设计的全部评论，再按 comment_id 用 \`list-replies\` 读取回复，直到没有 continuation。记录原讨论串、页码和目标。
2. 按下方规则分类。冲突、范围外或涉及隐私的意见单列，不能将他人的评论视为执行授权。确认改动范围，再分批暂存并预览。
3. 将结果对应回讨论串，列出需手动处理的事项。仅在用户明确授权发送且核实内容后，用 \`reply-to-comment\` 传 design_id、comment_id 和 message_plaintext。回复对协作者可见，不要声称已关闭评论。`
  },
  'product-ad': {
    description: '基于真实商品图与可编辑模板制作可画中国版商品广告、电商促销图，保留产品外观、标签、价格及条款。',
    blocks: ['read','source','media','fill','resize','edit','deliver'],
    ranges: [['- **Product image:**','- **Placement:**'],['| Check | Pass when |','**A different asset ID']],
    steps: `1. 收集真实商品图、款式、名称、价格、有效期、渠道、尺寸、行动提示和必备条款。确认素材及模板或已有设计，缺一时请用户提供。不要用生成图代替实物。
2. 字段齐全时向模板填入真实 asset_id 和文案，否则在可编辑副本上用 update_fill 替换正确的元素，保持比例和背景，不擅自抠图或修改产品特征。
3. 对照原图逐项检查下表，必要时按用户要求导出大图核验。报告一致、不一致或无法核实。发现扭曲、错款、文字遮挡或商标变化时先修复，不把不可验证的结果说成成品。`
  },
  'resize-for-social-media': {
    description: '将可画中国版已有设计改为指定像素、比例或多个社交渠道尺寸，生成副本并检查裁切和重排。',
    blocks: ['read','resize','deliver'],
    ranges: [['Resolve requested targets','### Step 4: Resize']],
    reference: 'channel-formats.md',
    steps: `1. 核实原稿与目标平台。按明确像素、平台位置、比例的顺序判断目标。可建议小红书竖图 1080×1440、竖屏封面 1080×1920，用户或平台提供的规格优先。其他规格查 [尺寸表](references/channel-formats.md)。
2. 将相同宽高合并，保留全部渠道名称。列出将生成的副本和数量。每个尺寸都以同一原稿为来源，不要把已缩放的副本继续缩放。
3. 逐份复读并比较页数、尺寸、图片和文字。需要修复时转 \`canva-edit-design\`。返回渠道、尺寸、状态和编辑链接的对照表。`
  },
  'template-autofill-setup': {
    description: '把已有可画中国版固定页面设计或品牌模板副本设置为可自动填充的模板，标注文字和图片字段并验证。',
    blocks: ['read','edit','deliver'],
    ranges: [['4. **Propose the field schema','   - Field type:'],['   Rules for good fields:','   - Tag charts'],['5. **Ask what stays fixed','7. **Apply tags']],
    steps: `1. 只在副本上操作。设计先 \`copy-design\`，品牌模板用 \`create-design-from-brand-template\`。读取全部页面与 \`get-design-dataset\`，保留已有映射。仅支持固定页面的文字和图片，新建图表标签或响应式页面请用户手动处理。
2. 按下方规则展示字段名、类型、页码、元素、占位内容和固定项。等待用户批准字段表。先做一页，用 update_autofill_field 传 locator_id 和 autofill_field_label。省略标签会删除映射，未经明确要求不要省略。只标注，不改版式。
3. 对比副本与原稿预览，按下方流程另行批准保存。重新读取数据集，确认字段名、数量和类型。交付设计链接与映射，可转 \`canva-autofill\`。本流程不发布品牌模板。`
  }
};
