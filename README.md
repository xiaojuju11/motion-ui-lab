# motion-ui-lab

一个围绕 **React + TypeScript + Tailwind CSS + Framer Motion** 的个人前端动效与概念网页实验仓库。每个子目录都是一个可独立运行的完整前端工程，重点打磨首屏叙事、滚动视差、玻璃拟态、微交互以及中文化与多端适配细节。

---

## 仓库里有什么

### 01 · [`01-saas-hero-parallax`](./01-saas-hero-parallax) — **汐屿（Xiyu）**

> *“Always here, quietly by your side.”*

* **项目定位**：面向女性全阶段的私密身心守护与成长陪伴概念首页，涵盖成长记录、生理周期与经前提前提醒、身体科普、自我保护指南与心事树洞。
* **视觉与交互亮点**：
  * **多层滚动视差**：全屏夜色野花视频背景（`z-0`）、液态玻璃双栏看板（`-25%`）、主文案淡隐上浮（`-60%`）与前景草地遮挡层（`+20%`）共同构成景深。
  * **液态玻璃双栏看板**：左侧为可交互的「汐屿守望者」对话窗（支持回车发送并追加回复、平滑滚动），右侧为内嵌「汐屿手记」预览页（带平滑淡入淡出循环视频与订阅表单）。
  * **微交互与响应式**：按钮与导航文字悬停上下滑入切换；桌面端横排顶栏在移动端自动切换为右侧滑出抽屉（Radix UI `Sheet`），并在窄屏自动隐藏次要信息以保证阅读体验。
* **项目文档**：
  * [工程说明与排错清单](./01-saas-hero-parallax/README.md)
  * [从原型到成品实战教程（参考版）](./01-saas-hero-parallax/TUTORIAL.md)

*(后续新增的动效与页面实验项目将依次按 `02-*`、`03-*` 添加在这里。)*

---

## 核心技术栈

* **框架与构建**：React 18、TypeScript、Vite 6
* **样式与字体**：Tailwind CSS 3、自定义 `.liquid-glass` 渐变遮罩边框、Google Fonts（`Inter`、`Instrument Serif`、`Material Symbols Outlined`）
* **动画与组件**：Framer Motion、Radix UI Dialog、Lucide React

---

## 目录结构

```text
motion-ui-lab/
├── README.md                    # 仓库与项目总介绍（本文件）
├── WORKFLOW.md                  # 通用 5 步项目复刻与品牌化操作手册（SOP）
├── .gitignore
└── 01-saas-hero-parallax/       # 01：汐屿（Xiyu）全屏视差概念首页
    ├── README.md                # 项目工程说明、品牌表与上线资源自查
    ├── TUTORIAL.md              # 项目实战教程（参考版）
    ├── package.json
    └── src/
```

---

## 本地运行方式

进入任意项目目录即可独立安装并启动预览：

```bash
cd 01-saas-hero-parallax
npm install
npm run dev
```

生产构建检查：

```bash
npm run build
```

---

## 相关手册

如果你打算按这套方法继续新建第 2、第 3 个实验项目，可直接查看根目录下的 [通用 5 步复刻与品牌化手册（WORKFLOW.md）](./WORKFLOW.md)。
