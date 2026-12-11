# 01 — 汐屿（Xiyu）全屏视差秘密基地首屏

> 本项目是 `motion-ui-lab` 的第一个完整实践案例，严格按照仓库根目录 [5 步复刻与品牌化手册](../WORKFLOW.md) 完成：从 **1:1 原样基线复刻 → 品牌定位打磨 → 「汐屿」全站中文品牌化 → 双端排版排错 → 上线前资源审计**。
>
> 想按手把手步骤复现或作为下一个项目的详细参考模版，可直接阅读：[《汐屿》参考版实战教程（TUTORIAL.md）](./TUTORIAL.md)。

---

## 技术栈与页面结构

* **技术栈**：React 18 + TypeScript + Vite 6 + Tailwind CSS 3 + Framer Motion + Radix UI Dialog + Lucide React
* **字体加载**：`Inter`、`Instrument Serif`、`Material Symbols Outlined`
* **5 层 `z-index` 视觉叠层**：
  1. `z-0`：全屏背景自动播放循环视频（无暗色遮罩）
  2. `z-10`：液态玻璃看板容器 `DashboardMock`（滚动视差 `y: 0% -> -25%`）
  3. `z-20`：居中徽章、主大标题、副标题与主 CTA（滚动视差 `y: 0% -> -60%`，在 `0 -> 0.6` 进度淡出）
  4. `z-30`：透明底野花草地前景 PNG（滚动视差 `y: 0% -> +20%`，形成景深）
  5. `z-50`：顶部固定透明导航栏（桌面端横排 + 移动端右侧 Radix `Sheet` 抽屉）

---

## 复刻与改版全过程复盘（第 1～5 步实录）

### 第 1 步：选型与前置资产确认
* **视觉特征**：深邃夜空 `#08020e`、蒲公英与野花、漂浮微光粒子、前景苔藓草地，搭配「左 AI 对话 + 右网页实时预览」的双栏液态玻璃看板。
* **前置检查**：所需字体通过 Google Fonts 加载，图标使用 `Material Symbols Outlined` 与 `lucide-react`，视频与前景图均为远程地址，不依赖本地设计附件即可完成基线复刻。

### 第 2 步：1:1 原样基线复刻与核对
* **严格还原的精确参数**：
  * 液态玻璃 `.liquid-glass`：`rgba(255,255,255,0.01)`、`backdrop-filter: blur(4px)`、`1.4px` 纵向渐变遮罩边框；
  * `AnimatedText` 悬停切字：`y: 0 / 40` 与 `y: -40 / 0`，`0.2s easeInOut`；
  * `FadeUp` 入场动画：`y: 24 -> 0`，`0.6s`，贝塞尔曲线 `[0.22, 1, 0.36, 1]`，响应 `useReducedMotion`；
  * `LivePreviewHero` 视频循环：`loadeddata` 后 `requestAnimationFrame` `500ms` 淡入，剩余 `< 0.55s` 淡出，`ended` 后延时 `100ms` 重置重播；
  * 移动端断点：`ChatPanel` 在 `< sm` 时隐藏（`hidden sm:block`），右侧预览小导航在窄屏隐藏次要链接（`hidden md:flex` / `hidden sm:inline`），保留品牌名与登录按钮防拥挤。
* **基线阶段留档**：完成 `1280×800` 与 `390×844` 原样截图，并记录了基线阶段观察到的 `overflow-x-hidden` 引发双滚动条现象，留待后续修正。

### 第 3 步：主题策划与「汐屿」品牌资料表
为了让这套“夜色花草 + 左对话右预览”的结构具备真实社会意义与商业潜力，我们把最初泛化的主题一步步收敛为 **「汐屿」—— 女性全阶段身心守护与秘密基地**：
* **覆盖核心场景**：青少年成长记录（以「拔节」诗意表达）、完整生理周期记录与经前提前提醒、特殊阶段照护模式切换、科学温和的身体科普与自我保护指南、少女心事树洞。
* **文案多轮打磨原则**：首屏去掉生硬、医疗化或推销感词汇（如不在首屏直白写“孕期 / 发育 / 无广告”），改用 **“Always here, quietly by your side”**、**“拔节与潮汐”**、**“安放隐秘心事”** 营造安全、克制、文艺治愈的氛围。

#### 最终定稿品牌资料表

| 页面位置 | 替换后内容 | 所在文件 |
|---|---|---|
| 网页标题 | `汐屿 — 女性全阶段身心守护与秘密基地`（`<html lang="zh-CN">`） | `index.html` |
| 品牌名 / Logo | `spa` 图标 + `汐屿` | `src/components/Navbar.tsx` |
| 顶部导航 4 项 | `身体百科`、`潮汐节律`、`成长护己`、`少女心事` | `src/components/Navbar.tsx` |
| 顶部右侧按钮 | `登录` / `步入汐屿` | `src/components/Navbar.tsx` |
| 顶部徽章 | `Always here, quietly by your side` | `src/components/Hero.tsx` |
| 大标题 | `从青涩生长到每次潮汐，一座安放身体与心事的秘密基地` | `src/components/Hero.tsx` |
| 副标题 | `记下每一次拔节与潮汐，在变化前轻声提醒；陪你读懂身体、学会护己，也安放隐秘心事。` | `src/components/Hero.tsx` |
| 主按钮 | `推开这扇门` | `src/components/Hero.tsx` |
| 左侧对话区 | `汐屿守望者`（副标：`拔节 · 潮汐 · 护己与心事陪伴`）、3 条中文守护对话、中文预设回复、输入框 `写下心事、成长点滴，或任何身体困惑...` | `src/components/ChatPanel.tsx` |
| 右侧预览区 | `Flower2` 图标 + `汐屿手记`、导航 `百科 / 周期 / 树洞 / 注册 / 登录`、大标题 `致每段安静生长的时光`、订阅提示 `留下邮箱，开启经前提醒与成长来信`、说明与按钮 `汐屿信约` | `src/components/LivePreviewHero.tsx` |
| 辅助无障碍文本 | `打开菜单`、`发送消息`、`提交邮箱`、`关闭`、`官网` | 上述组件 & `src/components/ui/sheet.tsx` |

### 第 4 步：双端实测与针对性修正记录

在桌面端（`1280×800`）与手机端（`390×844`）多轮实测中，共定位并修复了以下 4 类实际问题：

1. **Windows 浏览器右侧出现双竖向滚动条**
   * **原因**：`.landing-root` 使用了 `overflow-x-hidden`，而内部 `Hero` 的前景草地使用了 `bottom-[-40px] sm:bottom-[-100px] lg:bottom-[-220px]` 纵向溢出，CSS 自动将外层 `overflow-y` 计算为 `auto`。
   * **修复**：将 `src/App.tsx` 中的 `overflow-x-hidden` 改为 `overflow-x-clip`，双端均恢复为单条正常窗口滚动条。
2. **手机端（`390×844`）中文词组被拆断**
   * **原因**：中文词间无空格，长句自然折行时容易把两字词拆在上下两行。
   * **修复**：在 `src/components/Hero.tsx` 中将核心词组用 `<span className="inline-block">` 分组并配合 `text-balance`，保证桌面端大标题和副标题各占均衡 2 行、手机端按完整词组断行。
3. **桌面端副标题 3 行导致按钮下移**
   * **原因**：初版中文副标题超过 45 字，在 `max-w-[520px]` 容器下折成 3 行。
   * **修复**：精简润色为 40 字以内、语义完整的 2 行结构，恢复原版紧凑的上下留白节奏。
4. **固定高度 `ChatPanel` 第 3 条气泡接近底边**
   * **原因**：中文示例对话偏长，在 `594.75px` 固定高度内最后一条气泡落到底部输入栏附近。
   * **修复**：适度精简 3 条对话文本后，实测第 3 条消息底部与输入栏留出 `88px` 以上安全间距，互不遮挡。

### 第 5 步：上线前外部资源与授权自查清单

| 资源类别 | 地址 / 来源 | 用途 | 上线前处理建议 |
|---|---|---|---|
| Hero 背景视频 | `https://d8j0ntlcm91z4.cloudfront.net/.../hf_20260521_014404_fadafdb1-4df6-4699-be9c-77d25f39a3d0.mp4` | 首屏背景循环视频 | **必须替换**：正式上线前换为自有拍摄/授权的 `.mp4` 并托管到 `public/` 或自有 CDN |
| 预览背景视频 | `https://d8j0ntlcm91z4.cloudfront.net/.../hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4` | 右侧 `汐屿手记` 背景视频 | **必须替换**：同上，避免外链失效或授权风险 |
| 前景草地图片 | `https://miptxtnhvjrkpmnjgdhk.supabase.co/storage/v1/object/public/training-assets/landing%2Fhero-bottom-bg.png` | 看板前方 `z-30` 视差遮挡 PNG | **必须替换**：换为自有透明底 PNG 素材 |
| `Inter` 字体 | Google Fonts (`fonts.googleapis.com`) | 全局 UI 字体 | 可继续使用或本地自托管；协议为 **SIL OFL 1.1**（可商用，可在 [fonts.google.com/specimen/Inter/license](https://fonts.google.com/specimen/Inter/license) 查询） |
| `Instrument Serif` 字体 | Google Fonts (`fonts.googleapis.com`) | 预览标题衬线字体声明 | 可继续使用（中文主要回退系统衬线/无衬线字体，正式上线可按需增补开源中文衬线体）；协议为 **SIL OFL 1.1**（可在 [fonts.google.com/specimen/Instrument+Serif/license](https://fonts.google.com/specimen/Instrument+Serif/license) 查询） |
| `Material Symbols Outlined` | Google Fonts (`fonts.googleapis.com`) | 导航、对话区与菜单图标 | 可继续使用；协议为 **Apache License 2.0**（可在 [fonts.google.com/icons](https://fonts.google.com/icons) 查询） |
| 外部 JS 脚本 | 无 | — | 全部 JS 库均由 npm 本地安装并在 Vite 构建中打包 |

---

## 效果对比截图（基线对照 vs 「汐屿」成品）

| 视口 | 原样基线（1:1 复刻对照） | 「汐屿」最终成品 |
|---|---|---|
| **桌面端** | ![原样桌面端](./screenshots/baseline-desktop.jpg) | ![汐屿桌面端](./screenshots/final-desktop.jpg) |
| **手机端** | ![原样手机端](./screenshots/baseline-mobile.png) | ![汐屿手机端](./screenshots/final-mobile.jpg) |

---

## 本地运行与构建

```bash
npm install
npm run dev
```

生产构建检查：

```bash
npm run build
```

## 后续待办

- [ ] 替换 3 个第三方媒体外链为自有/商用授权素材
- [ ] 为导航锚点（`#about`、`#features`、`#what-you-get`、`#pricing`）、`/auth` 与邮箱订阅表单接入真实页面与接口
- [x] 补充桌面端与手机端原样及成品截图（共 4 张）到文档中
