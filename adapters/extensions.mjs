export const extensions = {
  'cn-native-design': {
    description: '用可画中国版纯 MCP 从旧稿、母版或品牌模板重做可编辑海报和图文，重新排版、绘制元素、预览保存并导出，无需打开网页。',
    blocks: ['read','source','resize','edit','deliver'],
    steps: `1. 先确定母版、目标尺寸、要保留的内容和准确文案。没有母版时转 \`canva-cn-template-manager\` 查找。纯 MCP 路径不调用 AI 候选生成、不启动浏览器，也不把一张扁平图片当成分层模板。
2. 在创建副本前检查原稿的页面类型、尺寸和可编辑性。相同尺寸用 \`copy-design\`，改尺寸用 \`resize-design\` 直接产生副本。记录原稿和副本的两个 ID，核实不同后才在副本开事务。品牌模板先生成可编辑设计。没有合适画布时说明需要的来源。
3. 逐页记录原有元素和保留项，确定主题色、标题区、正文区、插图区与留白。先处理旧文案和背景，再绘制配图、添加文字。仅删除明确需要替换的副本元素，保留标志和必要条款。需要插画时参考 \`canva-cn-vector-illustration\`，沿用当前事务。
4. 用 add_text 添加文字，format_text 调整字号、字重、颜色和对齐，position_element 定位。文字框用 resize_element 时只传宽度，高度自动计算。不能指定未暴露的字体。每批操作后按最新定位 ID 复读，核实溢出、图层、旧主题残留和警告。失败时只重做尚未落入草稿的操作。
5. 按 \`canva-cn-content-check\` 的规则比对文案。展示本次草稿并等待批准，保存后从新 ID 复读。按要求导出 PNG、PDF 等文件，分别列出可编辑链接、导出状态和未完成项。`
  },
  'cn-vector-illustration': {
    description: '在可画中国版可编辑固定页上绘制原生矢量插画、图标、装饰和几何背景，图形和文字保持可编辑。',
    blocks: ['read','edit','deliver'],
    steps: `1. 确认已授权的目标副本和页码。若已有活跃事务，在同一事务中复读，交回发起技能统一预览保存。未授权原稿修改时先 \`copy-design\`。只对可编辑的固定页面操作，避开原有标志与文字安全区。
2. 按实际画布像素规划背景、中景、主体和前景。每个可独立调整颜色的部分单独用 insert_shape，传 page_id、left、top、正数 width、height、view_box_width、view_box_height 和 path。只传 SVG 的路径数据，使用 M/L/H/V/C/S/A/Z，二次曲线改用三次曲线。颜色用 #RRGGBB，透明度为 0 至 1。
3. 例如叶片可用 100 × 100 的视框，路径 \`M5 95 C5 35 35 5 95 5 C95 65 65 95 5 95 Z\`。先放一片并检查比例，再分批加枝脉和点缀。使用返回的 locator_id 做 layer_element、recolor_element 或 replace_shape。背景移至 back，标题和必要标记保持在前。
4. 将文字留作独立文本框，避免转成轮廓。检查每批返回结果，在预览中区分设计性叠放和意外遮挡。对照画布边界、留白、缩略图辨识度和印刷裁切，修复后再预览。`
  },
  'cn-template-manager': {
    description: '在可画中国版查找、比较、复制和归档可复用母版或品牌模板，检查页面是否可编辑、有无自动填充字段。',
    blocks: ['read','source','resize'],
    steps: `1. 区分查找、复制、建立字段与移动归档。只查找时不创建或移动。按名称查 \`search-designs\`，文件夹用 \`search-folders\` 和 \`list-folder-items\`，品牌模板用 \`search-brand-templates\`。按 continuation 翻页，不把搜索结果的首项默认为目标。
2. 搜索结果留意 items[].design_id，文件夹条目留意 items[].design.id。用 \`read-design\` 复核 design_metadata.id、标题、尺寸、页数和页面类型。品牌模板 ID 不可当作设计 ID。用 \`get-design-dataset\` 或 \`get-brand-template-dataset\` 核对字段。
3. 列出相符母版、适用场景、可编辑限制和实际链接。多个相似来源请用户选择。重排时优先可编辑固定页，批量任务优先字段齐全的模板。没有字段可转 \`canva-template-autofill-setup\`。
4. 确认要制作时只创建必要的副本，交给 \`canva-cn-native-design\` 时注明已复制，避免二次复制。仅应用户要求用 \`create-folder\` 新建目录或 \`move-item-to-folder\` 移动指定设计，核实结果。不能将普通副本宣称为已发布品牌模板。`
  },
  'cn-content-check': {
    description: '只读核对可画中国版海报、演示和图文中的错别字、日期、地点、重复文案、价格、遗漏与 AI 虚构信息，可对照原文或编辑预览。',
    blocks: ['read'],
    steps: `1. 将用户确认的文案、活动资料或数据表作为依据。逐项列出标题、人名、时间、地点、费用、折扣、联系方式、行动提示和必须保留的条款。没有来源时只查内部一致性，未提供的信息标为待核实。
2. 用 \`read-design\` 同时读取 design_content 和 thumbnails，覆盖目标页。已有草稿时使用对应 transaction_id，不新开编辑事务。分清原稿、草稿和已保存版本。图片里的文字需要看预览，无法辨认则标明。
3. 逐字比对活动名、数字、日期与星期、单位、标点和地址。先检查同页重复或重叠，再检查跨页矛盾、截断、占位符、母版残留和凭空增加的承诺。重复的页眉页脚按用途判断。不能仅凭预览证明二维码可扫或链接有效。
4. 按页码、原文、依据、建议列出问题，区分明确错误、待核实项与排版建议。仅报告，不编辑、不评论、不保存。用户要求修复时交给 \`canva-edit-design\` 或原事务的发起技能。`
  }
};
