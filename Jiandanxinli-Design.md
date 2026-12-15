---
version: alpha
name: 简单心理
description: 简单心理（Jiandanxinli）产品设计系统。以中性色组与品牌功能色支撑温和、可信、可长期陪伴的心理健康产品体验；日间为主、夜间映射切换。源自简心 UI 规范「色组映射关系」，并吸收心情日记 Web 原型落地实践。
colors:
  # 日夜同色的品牌 / 功能色（mode-agnostic）
  pk01: "#E59097"
  bl01: "#628BDB"
  gd01: "#D6A75C"
  ye01: "#FF9D4D"
  re01: "#E64C4C"
  gr01: "#29AB91"
  bl02: "#108EE9"
  # 心情六色（表情与 soft 背景，不进全局日夜映射）
  mood-pink: "#EDB4C0"
  mood-yellow: "#EDC990"
  mood-green: "#9CC6BD"
  mood-blue: "#93C3D8"
  mood-coral: "#FCB4A5"
  mood-purple: "#AEAEDB"
  mood-pink-soft: "#FCEEF2"
  mood-yellow-soft: "#FBF4E8"
  mood-green-soft: "#EBF5F2"
  mood-blue-soft: "#EAF4F8"
  mood-coral-soft: "#FFF0EC"
  mood-purple-soft: "#EDEDF7"
  light:
    bk00: "#000000"
    bk00-08: "rgba(0, 0, 0, 0.08)"
    bk01: "#191919"
    bk02: "#808080"
    bk03-70: "rgba(153, 153, 153, 0.7)"
    bk03-30: "rgba(153, 153, 153, 0.3)"
    bk04: "#F7F7F7"
    bk05: "#FAFAFA"
    bk06: "#FFFFFF"
    bk07: "#FFFFFF"
    bk08: "#FFFFFF"
    bk09: "#FFFFFF"
    bk10: "#F7F7F7"
    bk11: "#FFFFFF"
    db01: "#171D33"
    ink-muted: "#3D4258"
    border-soft: "#E4E7F0"
    border-hairline: "#ECEEF4"
    surface-tint: "#F6F7FB"
    consult-tint: "rgba(98, 139, 219, 0.16)"
  dark:
    bk00: "#FFFFFF"
    bk00-08: "rgba(255, 255, 255, 0.1)"
    bk01: "#FAFAFA"
    bk02: "#999999"
    bk03-70: "rgba(153, 153, 153, 0.7)"
    bk03-30: "rgba(153, 153, 153, 0.3)"
    bk04: "#20263B"
    bk05: "#FAFAFA"
    bk06: "#171D33"
    bk07: "#2D3347"
    bk08: "#191919"
    bk09: "#252A3F"
    bk10: "#171D33"
    bk11: "#20263B"
    db01: "#FB89BE"
typography:
  font-sans: PingFang SC, Noto Sans SC, sans-serif
  display-lg:
    fontFamily: PingFang SC
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.2
  headline-lg:
    fontFamily: PingFang SC
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.3
  headline-md:
    fontFamily: PingFang SC
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
  headline-sm:
    fontFamily: PingFang SC
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.4
  body-lg:
    fontFamily: PingFang SC
    fontSize: 17px
    fontWeight: 400
    lineHeight: 2.1
  body-md:
    fontFamily: PingFang SC
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: PingFang SC
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.65
  label-md:
    fontFamily: PingFang SC
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  label-sm:
    fontFamily: PingFang SC
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: PingFang SC
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  xs: 8px
  sm: 10px
  md: 12px
  lg: 14px
  xl: 16px
  card: 20px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 6px
  md: 10px
  lg: 14px
  xl: 16px
  2xl: 18px
  3xl: 22px
  4xl: 24px
  section: 28px
  page-gutter: 20px
  topbar: 64px
  anna-panel: 360px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: ease
  nav-hide:
    duration: 280ms
    delay: 0ms
    timingFunction: ease
  voice-expand:
    duration: 220ms
    delay: 0ms
    timingFunction: ease
  spin:
    duration: 650ms
    delay: 0ms
    timingFunction: linear
components:
  button-primary:
    backgroundColor: "{colors.light.db01}"
    textColor: "{colors.light.bk08}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 0 28px
  button-primary-pill:
    backgroundColor: "{colors.light.db01}"
    textColor: "{colors.light.bk08}"
    rounded: "{rounded.full}"
    height: 40px
  button-secondary:
    backgroundColor: "{colors.light.bk06}"
    textColor: "{colors.light.bk01}"
    rounded: "{rounded.full}"
    height: 40px
  button-consult:
    backgroundColor: "{colors.bl01}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
  card-surface:
    backgroundColor: "{colors.light.bk09}"
    textColor: "{colors.light.bk01}"
    rounded: "{rounded.card}"
    padding: 22px 24px
  card-paper:
    backgroundColor: "{colors.light.bk06}"
    textColor: "{colors.light.bk01}"
    rounded: "{rounded.card}"
    padding: 64px 96px 36px
  input-field:
    backgroundColor: "{colors.light.bk06}"
    textColor: "{colors.light.bk01}"
    rounded: "{rounded.sm}"
    height: 38px
    padding: 0 10px
  chip-default:
    backgroundColor: "{colors.light.bk06}"
    textColor: "#808080"
    rounded: "{rounded.full}"
    height: 44px
  chip-selected:
    backgroundColor: "{colors.mood-pink-soft}"
    textColor: "{colors.mood-pink}"
    rounded: "{rounded.full}"
  anna-bubble:
    backgroundColor: "#F6F7FB"
    textColor: "{colors.light.bk01}"
    rounded: 4px 16px 16px 16px
  user-bubble:
    backgroundColor: "{colors.light.db01}"
    textColor: "#FFFFFF"
    rounded: 16px 4px 16px 16px
  voice-idle:
    backgroundColor: "{colors.light.consult-tint}"
    textColor: "{colors.bl01}"
    rounded: "{rounded.full}"
    size: 36px
  voice-recording:
    backgroundColor: "{colors.pk01}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
  send-active:
    backgroundColor: "url(assets/send-btn-bg.png) center / cover no-repeat"
    textColor: "{colors.light.bk01}"
    rounded: "{rounded.full}"
    size: 40px
  send-disabled:
    backgroundColor: "#E4E6EE"
    textColor: "#808080"
    rounded: "{rounded.full}"
    size: 40px
---

# 简单心理 · DESIGN.md

机器可读 Token 见上方 YAML；正文解释「为什么」以及如何使用。Token 是规范值，散文是应用上下文。

**来源：** [简心 UI 规范 · 色组映射关系](https://www.figma.com/design/yja4YikD7gN80a3EQVoz8C/%E7%AE%80%E5%BF%83UI%E8%A7%84%E8%8C%83-%E5%BF%83%E6%83%85%E6%97%A5%E8%AE%B0%E7%BB%84%E4%BB%B6?node-id=1-87&m=dev)（Figma `1:87`）+ 心情日记 Web 原型落地  
**工程映射：** CSS Variables `--jd-*`（见 `@zhima-prototype.html`）  
**格式：** 遵循 [Google DESIGN.md Spec](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) / Stitch Design.md

---

## Overview

简单心理的界面气质是 **温和、可信、克制**。它服务的是需要安全感与长期陪伴的心理健康场景，而不是效率工具或营销落地页。

- **情绪基调：** 安静、被托住、不打断。用浅灰画布与柔和粉 / 咨询蓝点缀，避免高饱和堆叠与夸张动效。
- **密度：** 偏宽松。卡片内边距充足，列表与对话气泡留白清晰；避免仪表盘式信息轰炸。
- **主次：** 深蓝墨色（DB01）承担主操作与用户气泡；品牌粉（PK01）用于情感强调与录音进行态；咨询蓝（BL01）专属咨询相关入口。
- **模式策略：** 日常设计与实现以 **日间** 为准；夜间通过色组映射切换，不必为每页重画。图片、彩色图标、活动页等不进全局色组的特例，本地处理并标注。

当某一细节未写死 Token 时，优先选择更安静、对比更可读、圆角更柔和的方案，而不是更「花」的方案。

---

## Colors

色彩以 **色组名** 管理，设计稿名 = 开发 Token 名。日间 / 夜间同一色组名可映射不同色值；多数功能色日夜同色，**DB01** 与中性面色是主要反差点。

### 中性色（BK）

中性色承担文字层级、背景与卡片面。日间以近黑字 + 浅灰底 + 白卡片建立稳定阅读结构；夜间整体压到深蓝灰面，文字反相提亮。

| Token | 日间 | 夜间 | 角色 |
|-------|------|------|------|
| **BK00** | `#000000` | `#FFFFFF` | 纯黑 / 反相白 |
| **BK00-08** | `#000000` @ 8% | `#FFFFFF` @ 10% | 分割线 |
| **BK01** | `#191919` | `#FAFAFA` | 一级文字 |
| **BK02** | `#808080` | `#999999` | 二级文字 |
| **BK03-70** | `#999999` @ 70% | 同 | 三级 / 辅助 |
| **BK03-30** | `#999999` @ 30% | 同 | 不可点击文字 |
| **BK04** | `#F7F7F7` | `#20263B` | 页面背景 |
| **BK05** | `#FAFAFA` | `#FAFAFA` | 标签上文字 |
| **BK06** | `#FFFFFF` | `#171D33` | 白底 / 夜间深面 |
| **BK07** | `#FFFFFF` | `#2D3347` | 灰底上的卡片 |
| **BK08** | `#FFFFFF` | `#191919` | 有色按钮上文字 |
| **BK09** | `#FFFFFF` | `#252A3F` | 渐变底上的卡片 |
| **BK10** | `#F7F7F7` | `#171D33` | 灰色背景 |
| **BK11** | `#FFFFFF` | `#20263B` | 灰色卡片样式 |

透明度写法：`#RRGGBB @ xx%` 表示叠加透明度。

### 品牌与功能色

| Token | 色值（日/夜，除非注明） | 角色 |
|-------|-------------------------|------|
| **DB01** | 日 `#171D33` · 夜 `#FB89BE` | 主按钮、用户气泡、召唤 Anna；夜间偏粉 |
| **PK01** | `#E59097` | 品牌粉：强调、录音中、收藏心形描边 |
| **BL01** | `#628BDB` | 咨询相关、选中工具栏、语音 idle |
| **GD01** | `#D6A75C` | 课程相关 |
| **YE01** | `#FF9D4D` | 细节点缀 |
| **RE01** | `#E64C4C` | 价格 / 警示 / 未读点 |
| **GR01** | `#29AB91` | 成功态 |
| **BL02** | `#108EE9` | 链接（hover 可回 BL01） |

### 渐变（Linear）

| Token | 日间 | 夜间 | 角色 |
|-------|------|------|------|
| **Linear01** | `#DE9B9B`（约 40%）→ `#3988D1`（约 40%）等多停点 | 同色相，停点透明度约 70% | 品牌渐变 |
| **Linear02** | `#FFFFFF` → `#F7F7F7` | `#171D33` 实色 | 灰白渐变背景 |

Linear01 落地请对照 Figma 精确色标与角度。发送按钮激活态使用菱形渐变资产 `assets/send-btn-bg.png`（深色箭头 `#191919`）。

### 心情六色（局部）

用于心情日记表情与 soft 背景，**不进入**全局日夜色组映射：粉 `#EDB4C0` / soft `#FCEEF2`，黄 `#EDC990` / `#FBF4E8`，绿 `#9CC6BD` / `#EBF5F2`，蓝 `#93C3D8` / `#EAF4F8`，珊瑚 `#FCB4A5` / `#FFF0EC`，紫 `#AEAEDB` / `#EDEDF7`。

```yaml
# 完整 colors Token 已置于文首 YAML（含 light / dark 与 mood-*）
```

### 使用规则

**设计**

1. 色组名与开发 Token 一致，禁止各写各的。
2. 优先日间；夜间关键页与特例标清即可。
3. 稿面尽量绑色组，便于日→夜批量映射。
4. 图片、彩色图标 / 标签、活动页等特例单独标注。
5. 色组变更是全局事，设计与开发同步改。

**开发**

1. 三端共用日/夜映射（iOS / Android / Web）。
2. 新页面只引用色组；散装 hex 仅限标注特例。
3. 改老页面时顺手迁入色组。
4. 业务侧写日间语义；夜间由映射自动转换（`prefers-color-scheme` 或 `data-theme="dark"`）。

4.0 起需同时遵守：更新后色板、夜间组件、以及本色彩文档。

---

## Typography

字体栈以 **PingFang SC** 为主，**Noto Sans SC** 为回退，保证中文阅读的干净与熟悉感。不加装饰性衬线，不在同一屏堆叠过多字重。

- **Display / 长日记标题：** 约 38px、Bold，近黑（BK01），承担「这一篇」的重量。
- **页面主标题：** 约 30px、Bold（如「日日变更好」）。
- **区块标题：** 17–18px、Bold。
- **正文：** 14–16px、Regular；长日记编辑区约 17px、行高约 2.1，偏书写节奏。
- **说明 / 元数据：** 12–13px，BK02 或 BK03-70。
- **字重：** 常规屏以 400 / 500 / 700 三档即可；选中菜单项可用 600。

避免全大写英文标签；中文界面用句内大小写习惯（按钮多为动宾短句）。

---

## Layout

布局是 **侧栏导航 + 中栏主内容 + 可选右栏（Anna / 洞察）** 的桌面阅读结构。

- **节奏：** 以 8px 为隐式基线；常用间距 4 / 6 / 10 / 14 / 16 / 18 / 22 / 24。
- **顶栏：** 高 64px，透明叠在内容上，不遮挡也不抢视觉。
- **中栏：** 纵向 gap 约 16–18px；列表卡片可 `card-min-fill` 最短撑满侧栏底，内容更长则增高并滚动。
- **Anna 栏：** 约 360px 宽；写长日记时与纸张顶对齐。
- **长日记纸张：** A4 比例（210:297），圆角卡片感，内边距偏大（约 64×96），像一张安静的纸，而不是表单。
- **月/周记录：** 七列网格，今日列用咨询蓝浅底描边强调，未来日降低透明度。

不要把首屏做成统计仪表盘；每个区块一件事、一个标题、一句说明。

---

## Elevation & Depth

层次主要靠 **色面差与轻阴影**，不用厚重拟物。

- **页面底：** BK04 浅灰；内容卡片 BK06/BK09 白面。
- **卡片阴影：** 低对比、偏蓝灰，例如 `0 8px 24px rgba(23,29,51,0.06–0.12)`；纸张可用更轻的紫蓝阴影。
- **描边：** 1–1.5px 浅灰边（`#ECEEF4` / `#E4E7F0`）定义边界，替代重阴影。
- **浮动：** 全局页切换条、召唤 Anna 可用更深投影以「浮在内容之上」；录音停止钮等内嵌控件 **不加** 投影。
- **选中态：** 咨询蓝浅底 `rgba(98,139,219,.10–.16)`，而不是描边加粗炫光。

扁平但不廉价：靠圆角、留白与一处明确主色建立焦点。

---

## Shapes

形状语言是 **柔和圆角 + 胶囊操作**。

- **大卡片 / 纸张 / 侧栏模块：** 约 20px（`rounded.card`）。
- **输入框、小块：** 10–12px。
- **菜单项、小按钮：** 8px。
- **筛选、标签、主 CTA、语音录音条：** 全圆胶囊（`9999px`）。
- **语音 idle：** 圆形图标钮；录音中拉长为胶囊，左侧白底粉心停止方块，右侧波形。
- **对话气泡：** Anna 左上小圆角（约 `4 16 16 16`），用户右上小圆角（约 `16 4 16 16`）。

同一视图内不要混用尖角与大圆角；图标描边圆帽，与容器圆角气质一致。

---

## Motion & Micro-interaction

动效克制，服务反馈而非装饰。

- **状态切换：** 约 200ms ease（按钮底色、工具栏选中）。
- **导航显隐：** 约 280ms ease。
- **录音条展开：** 约 220ms，宽度 / 圆角 / 内边距同步过渡。
- **列表加载：** 细环旋转约 650ms linear；三点跳动提示仍在加载。
- **禁止：** 循环装饰动画、大面积位移、强弹跳。尊重 `prefers-reduced-motion` 时应弱化非必要动效。

优先动画 `opacity` / `transform` / 颜色；避免触发布局抖动的宽高动画（录音条展开是明确的功能反馈例外）。

---

## Voice & Content Strategy

- **语气：** 平静、陪伴、具体。少感叹号，少营销腔；可以说「帮我添加」「不用了」，不要「立即体验神奇 AI」。
- **大小写：** 中文界面；英文专名保持既有写法（Anna、Pleasant / Mastery / Meaningful）。
- **术语：** 「心情日记」「长日记」「想带进咨询室」「日日变更好」「人生脚本」；Anna 是写作 / 整理伙伴，不称「机器人」。
- **按钮文案：** 动宾结果导向——「完成」「确认发送」「帮我总结」「再记一条」；避免空泛的「确定」「提交」。
- **空态 / 错误：** 说明这里会有什么，并给下一步（如「这里还没有你的记录」）；语音识别失败说明原因与重试。
- **数字与日期：** 列表与周视图用 `M/D` 或「11月19日」；相对时间慎用，日记场景更偏绝对日期。

---

## Components

### Buttons

- **Primary：** DB01 底 + BK08 字；高 40–44px；矩形圆角 12px 或胶囊。
- **Secondary：** 白底浅描边 + 深字。
- **咨询 / 选中工具：** BL01 或浅蓝底。
- **发送（对话激活）：** 菱形渐变资产 + 深色箭头；禁用态灰底灰箭头。录音确认发送同款激活样式，无 hover 变色。

### Cards & Paper

白卡片、浅描边、轻阴影；长日记纸张更大内边距与 A4 比例。心情流程卡片可用情绪 soft 渐变顶 + 白底过渡。

### Chips & Tags

胶囊高约 44px；未选白底灰字浅边，选中用当前心情 soft 底 + 情绪色字/边。话题/词芯片同规则。

### Inputs

白底、1px `#E4E7F0` 边、10–12px 圆角；placeholder 用 BK03-70。对话输入区可无大圆角容器包住 textarea + 发送钮。

### Anna

头像圆形资源统一；气泡浅灰底；召唤条 DB01 胶囊 + 头像。提示气泡（如日记提炼「要我帮你添加吗？」）在周视图中 **有未处理就持续展示**，不随当前选中日期/周消失。

### Voice

Idle：淡蓝底圆钮 + BL01 麦标。Recording：PK01 胶囊，左白底粉停止方块（无投影），右约 3× 宽波形。Review：关闭 + 渐变发送。

### Lists

日记行 hover / 选中浅灰底；底部分页「加载中」与「已经到底啦」。特殊列表（想带进咨询室 / Anna / 回收站）用「返回」而非关闭叉。

组件 Token 详见文首 YAML `components`；实现参考 `@zhima-prototype.html`。

---

## Do's and Don'ts

- **Do** 用色组名（BK / DB / PK…）而不是随手 hex；日夜成对想清楚。
- **Don't** 把 DB01 的夜间映射漏做成仍是深蓝。
- **Do** 一屏一个主操作色焦点（通常 DB01 或一个情绪色）。
- **Don't** 紫雾玻璃、多重霓虹光晕、默认 Inter 营销风盖过品牌。
- **Do** 卡片靠留白与轻边分层；阴影保持低对比。
- **Don't** 给内嵌小控件乱加厚投影（尤其录音停止钮）。
- **Do** 保持圆角体系统一（卡 20 / 控件 8–12 / 胶囊 full）。
- **Don't** 首屏堆统计条、促销 chip、多段营销文案。
- **Do** 文案平静具体；空态给下一步。
- **Don't** 用惊吓式错误文案或过度拟人夸张。
- **Do** 特例（图片、活动页、心情六色）隔离标注。
- **Don't** 为单页临时色去改公共色板。

---

## 工程对照（Web）

| 用途 | Token |
|------|-------|
| 主文案 | BK01 |
| 次级说明 | BK02 / BK03-70 |
| 页面灰底 | BK04 / BK10 |
| 卡片白底 | BK06 / BK07 / BK09 |
| 主按钮深色 | DB01 |
| 品牌粉强调 | PK01 |
| 咨询入口 | BL01 |
| 链接 | BL02 |
| 成功 / 警示 | GR01 / RE01 |
| 分割线 | BK00-08 |

```css
:root {
  --jd-bk01: #191919;
  --jd-bk04: #F7F7F7;
  --jd-bk06: #FFFFFF;
  --jd-db01: #171D33;
  --jd-pk01: #E59097;
  --jd-bl01: #628BDB;
  /* …完整变量见 zhima-prototype.html :root */
}
```

---

## 变更记录

| 日期 | 版本 | 说明 |
|------|------|------|
| 2026-11-30 | 0.1 | 根据 Figma「色组映射关系」整理色彩初版 |
| 2026-11-30 | 0.2 | 原型对齐色组；心情六色按 Figma 落地 |
| 2026-12-01 | 1.0 | 按 Google/Stitch DESIGN.md 规范重排：YAML Token + Overview→Do's and Don'ts；补字体/布局/圆角/动效/文案/组件 |
