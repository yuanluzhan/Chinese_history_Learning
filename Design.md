# Design PRD: 中国古代历史编年志 - 互动地图网站

## 1. Overview

### Project Summary
中国古代历史编年志是一个展示中国从夏朝到清朝五千年历史的互动地图网站。网站通过精美的视觉设计、交互式地图和时间轴，让用户能够直观地探索各个朝代的历史事件、重要人物和都城变迁。

### Purpose & Goals
- 以视觉化方式呈现中国五千年朝代更迭
- 通过互动地图展示各朝代都城位置
- 提供详细的历史事件和人物信息
- 创造沉浸式的历史文化体验

### Target Audience
- 历史爱好者和学生
- 对中国文化感兴趣的国际用户
- 教育工作者和研究人员

### Language
中文 (Chinese)

---

## 2. Page Manifest

| Page ID | Page Name | File Name | Is Entry | SubAgent Notes |
|---------|-----------|-----------|----------|----------------|
| index | 首页 | index.html | Yes | Hero区域含互动地图预览、朝代时间轴概览、精选朝代卡片 |
| timeline | 历史时间轴 | timeline.html | No | 垂直时间轴展示所有朝代，可点击展开详情 |
| map | 互动地图 | map.html | No | 完整中国地图，标记各朝代都城，支持筛选 |
| dynasties | 朝代大全 | dynasties.html | No | 朝代卡片网格布局，快速浏览所有朝代 |
| about | 关于我们 | about.html | No | 项目介绍、中国历史简介、联系方式 |

---

## 3. Global Design System

### 3.1 Color Palette

#### Primary Colors (主色调)
| Color Name | Hex Value | Usage |
|------------|-----------|-------|
| Imperial Yellow (帝王黄) | #C9A227 | 主强调色、按钮、高亮 |
| Vermilion (朱砂红) | #C9372C | 次要强调、重要标记、悬停状态 |
| Ink Black (墨黑) | #1A1A1A | 主要文字、标题 |

#### Secondary Colors (辅助色)
| Color Name | Hex Value | Usage |
|------------|-----------|-------|
| Jade Green (翡翠绿) | #2D6E46 | 成功状态、装饰元素 |
| Porcelain Blue (青花瓷蓝) | #1E4A6E | 链接、信息提示 |
| Gold Accent (金箔色) | #D4AF37 | 装饰边框、图标 |

#### Neutral Colors (中性色)
| Color Name | Hex Value | Usage |
|------------|-----------|-------|
| Rice Paper (宣纸白) | #F7F3E9 | 页面背景 |
| Warm Gray (暖灰) | #8B8680 | 次要文字、边框 |
| Light Gray (浅灰) | #E8E4DC | 卡片背景、分隔线 |
| Charcoal (炭灰) | #3D3D3D | 深色区域背景 |

#### Dynasty Accent Colors (朝代主题色)
| Dynasty | Color Name | Hex Value |
|---------|------------|-----------|
| 夏朝 | Bronze Bronze | #8B7355 |
| 商朝 | Oracle Bone | #A0522D |
| 周朝 | Jade Green | #2D6E46 |
| 秦朝 | Black Qin | #2C2C2C |
| 汉朝 | Vermilion Han | #C9372C |
| 三国 | Iron Gray | #4A4A4A |
| 晋朝 | Ink Wash | #5C5C5C |
| 南北朝 | Amber | #D4A574 |
| 隋朝 | Sui Gold | #B8860B |
| 唐朝 | Tang Red | #8B0000 |
| 宋朝 | Song Celadon | #7D9B76 |
| 元朝 | Mongol Blue | #2F4F4F |
| 明朝 | Ming Yellow | #DAA520 |
| 清朝 | Qing Indigo | #1A3A5C |

### 3.2 Typography

#### Font Families
| Type | Font Family | Fallback |
|------|-------------|----------|
| Heading (标题) | Noto Serif SC, Source Han Serif SC | serif |
| Body (正文) | Noto Sans SC, Source Han Sans SC | sans-serif |
| Decorative (装饰) | ZCOOL XiaoWei, Ma Shan Zheng | cursive |

#### Type Scale
| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| H1 (Hero) | 3.5rem (56px) | 700 | 1.2 | 0.05em |
| H2 (Section) | 2.5rem (40px) | 600 | 1.3 | 0.03em |
| H3 (Card Title) | 1.5rem (24px) | 600 | 1.4 | 0.02em |
| H4 (Subtitle) | 1.25rem (20px) | 500 | 1.5 | 0.01em |
| Body Large | 1.125rem (18px) | 400 | 1.8 | 0 |
| Body | 1rem (16px) | 400 | 1.7 | 0 |
| Small | 0.875rem (14px) | 400 | 1.6 | 0 |
| Caption | 0.75rem (12px) | 400 | 1.5 | 0.02em |

### 3.3 Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| space-xs | 0.25rem (4px) | 微小间距 |
| space-sm | 0.5rem (8px) | 紧凑间距 |
| space-md | 1rem (16px) | 标准间距 |
| space-lg | 1.5rem (24px) | 组件间距 |
| space-xl | 2rem (32px) | 区块间距 |
| space-2xl | 3rem (48px) | 大区块间距 |
| space-3xl | 4rem (64px) | 区域分隔 |
| space-4xl | 6rem (96px) | 主要区域 |
| space-5xl | 8rem (128px) | Hero区域 |

### 3.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| radius-sm | 4px | 小按钮、标签 |
| radius-md | 8px | 卡片、输入框 |
| radius-lg | 12px | 大卡片、模态框 |
| radius-xl | 16px | 特色卡片 |
| radius-full | 9999px | 圆形元素、头像 |

### 3.5 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| shadow-sm | 0 1px 2px rgba(0,0,0,0.05) | 轻微阴影 |
| shadow-md | 0 4px 6px -1px rgba(0,0,0,0.1) | 卡片阴影 |
| shadow-lg | 0 10px 15px -3px rgba(0,0,0,0.1) | 悬停阴影 |
| shadow-xl | 0 20px 25px -5px rgba(0,0,0,0.1) | 模态框阴影 |
| shadow-gold | 0 4px 20px rgba(201,162,39,0.3) | 金色光晕 |

### 3.6 Animation System

#### Timing Functions
| Name | Value | Usage |
|------|-------|-------|
| ease-smooth | cubic-bezier(0.4, 0, 0.2, 1) | 标准过渡 |
| ease-bounce | cubic-bezier(0.68, -0.55, 0.265, 1.55) | 弹性效果 |
| ease-elegant | cubic-bezier(0.25, 0.1, 0.25, 1) | 优雅过渡 |
| ease-dramatic | cubic-bezier(0.87, 0, 0.13, 1) | 戏剧性效果 |

#### Duration Scale
| Token | Value | Usage |
|-------|-------|-------|
| duration-fast | 150ms | 微交互 |
| duration-normal | 300ms | 标准过渡 |
| duration-slow | 500ms | 重要动画 |
| duration-dramatic | 800ms | 入场动画 |
| duration-epic | 1200ms | Hero动画 |

#### Animation Presets

**Fade In Up (淡入上滑)**
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
/* duration: 600ms, easing: ease-elegant */
```

**Scale In (缩放入场)**
```css
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
/* duration: 500ms, easing: ease-bounce */
```

**Slide In Left (左侧滑入)**
```css
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
}
/* duration: 600ms, easing: ease-elegant */
```

**Gold Glow (金色光晕)**
```css
@keyframes goldGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(201,162,39,0.3); }
  50% { box-shadow: 0 0 40px rgba(201,162,39,0.6); }
}
/* duration: 2000ms, easing: ease-in-out, infinite */
```

### 3.7 Scroll-Triggered Animations

**Scroll Reveal (滚动显示)**
- Trigger: 元素进入视口 20%
- Animation: fadeInUp
- Duration: 600ms
- Stagger: 100ms between siblings
- Easing: ease-elegant

**Counter Animation (数字计数)**
- Trigger: 元素进入视口
- Duration: 2000ms
- Easing: ease-out

---

## 4. Page Specifications

### 4.1 Page: index (首页)

#### Purpose
网站入口页面，展示项目核心价值主张，提供朝代概览和导航入口。

#### Sections

**Section 1: Hero (主视觉区)**
- **Layout**: 全屏高度 (100vh)，内容居中
- **Background**: 渐变叠加 + 中国古地图水墨风格背景图
- **Content**:
  - 主标题: 中国古代历史编年志 (H1, 3.5rem, 金色)
  - 副标题: 五千年文明 · 二十四朝兴衰 (H2, 1.5rem, 白色)
  - CTA按钮: 探索历史 (金色边框按钮)
  - 向下滚动指示器 (动画箭头)
- **Animations**:
  - 标题: fadeInUp, duration: 800ms, delay: 200ms
  - 副标题: fadeInUp, duration: 800ms, delay: 400ms
  - CTA按钮: scaleIn, duration: 500ms, delay: 600ms

**Section 2: Map Preview (地图预览)**
- **Layout**: 两栏布局 (左: 文字 40%, 右: 地图 60%)
- **Background**: #F7F3E9 (宣纸白)
- **Content**: 区域标题、描述文字、简化版中国地图、查看完整地图链接
- **Animations**: 左侧文字 slideInLeft, 地图 scaleIn

**Section 3: Timeline Preview (时间轴预览)**
- **Layout**: 水平时间轴，展示主要朝代
- **Background**: #1A1A1A (墨黑)
- **Content**: 区域标题、水平时间轴线、朝代节点
- **Animations**: 时间轴线条绘制动画, 节点依次弹出

**Section 4: Featured Dynasties (精选朝代)**
- **Layout**: 4列网格卡片
- **Background**: #F7F3E9 (宣纸白)
- **Content**: 唐朝、宋朝、明朝、清朝精选卡片
- **Animations**: 卡片 fadeInUp, stagger: 100ms

**Section 5: Statistics (数据统计)**
- **Layout**: 4列统计数字
- **Background**: 金色渐变
- **Content**: 5000+年历史、24个朝代、100+位帝王、500+历史事件
- **Animations**: 数字计数动画

**Section 6: Footer CTA (页脚引导)**
- **Layout**: 居中内容
- **Background**: #1A1A1A (墨黑)
- **Content**: 开始您的历史之旅、按钮组、社交媒体图标

---

### 4.2 Page: timeline (历史时间轴)

#### Purpose
详细展示所有朝代的垂直时间轴页面，用户可以按时间顺序浏览历史。

#### Sections

**Section 1: Page Header (页面标题)**
- **Layout**: 全宽，内容居中
- **Background**: #1A1A1A (墨黑)
- **Content**: 页面标题、副标题、朝代筛选标签

**Section 2: Vertical Timeline (垂直时间轴)**
- **Layout**: 中央时间轴线，左右交替排列
- **Background**: #F7F3E9 (宣纸白)
- **Content**: 中央垂直线、朝代节点、朝代卡片
- **Card Structure**: 朝代名称、起止年份、都城、关键事件、重要人物

**Section 3: Dynasty Detail Modal (朝代详情模态框)**
- **Layout**: 居中模态框，max-width: 800px
- **Content**: 朝代名称、基本信息、详细事件、重要人物、相关图片

---

### 4.3 Page: map (互动地图)

#### Purpose
完整的中国互动地图，标记所有朝代都城，支持按朝代筛选和查看详情。

#### Sections

**Section 1: Page Header (页面标题)**
- **Layout**: 全宽，内容居中
- **Background**: #1A1A1A (墨黑)
- **Content**: 页面标题、副标题、地图图例说明

**Section 2: Interactive Map (互动地图)**
- **Layout**: 全宽地图容器，height: calc(100vh - 200px)
- **Map Library**: Leaflet.js
- **Content**: 中国地图轮廓、都城标记点、信息弹窗
- **Controls**: 朝代筛选侧边栏、缩放控制、重置视图按钮

**Section 3: Dynasty Filter Sidebar (朝代筛选栏)**
- **Layout**: 左侧固定侧边栏，宽度280px
- **Background**: #FFFFFF (白色)
- **Content**: 筛选标题、朝代复选框列表、全选/取消全选按钮

**Section 4: Capital Info Panel (都城信息面板)**
- **Layout**: 底部固定面板，高度200px
- **Background**: #FFFFFF (白色)
- **Content**: 选中都城名称、所属朝代、历史时期、相关事件

---

### 4.4 Page: dynasties (朝代大全)

#### Purpose
以卡片网格形式展示所有朝代，提供快速浏览和搜索功能。

#### Sections

**Section 1: Page Header (页面标题)**
- **Layout**: 全宽，内容居中
- **Background**: #1A1A1A (墨黑)
- **Content**: 页面标题、副标题、搜索框、排序选项

**Section 2: Dynasty Grid (朝代网格)**
- **Layout**: 响应式网格，4列(桌面) | 2列(平板) | 1列(手机)
- **Gap**: 24px
- **Background**: #F7F3E9 (宣纸白)
- **Content**: 24张朝代卡片

**Section 3: Pagination (分页)**
- **Layout**: 居中分页控件
- **Content**: 上一页/下一页按钮、页码数字、每页显示数量选择

---

### 4.5 Page: about (关于我们)

#### Purpose
介绍项目背景、中国历史概述和联系方式。

#### Sections

**Section 1: Page Header (页面标题)**
- **Layout**: 全宽，内容居中
- **Background**: #1A1A1A (墨黑)
- **Content**: 页面标题、副标题

**Section 2: Project Introduction (项目介绍)**
- **Layout**: 两栏布局 (左: 图片 45%, 右: 文字 55%)
- **Background**: #F7F3E9 (宣纸白)
- **Content**: 项目背景、开发目的、数据来源、技术栈

**Section 3: Chinese History Overview (中国历史概述)**
- **Layout**: 单栏，文字内容
- **Background**: #FFFFFF (白色)
- **Content**: 中华文明概览、中国历史简介、重要历史时期、文化成就

**Section 4: Team/Contributors (团队介绍)**
- **Layout**: 3列网格
- **Background**: #F7F3E9 (宣纸白)
- **Content**: 贡献者卡片

**Section 5: Contact (联系方式)**
- **Layout**: 两栏布局
- **Background**: #1A1A1A (墨黑)
- **Content**: 联系表单、社交媒体链接、邮箱地址

**Section 6: Footer (页脚)**
- **Layout**: 全宽，多列布局
- **Background**: #0F0F0F (深黑)
- **Content**: Logo和简介、快速链接、社交媒体、版权信息

---

## 5. Technical Requirements

### 5.1 CDN Dependencies

```html
<!-- Tailwind CSS v4 -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Lucide Icons -->
<script src="https://unpkg.com/lucide@latest"></script>

<!-- Leaflet.js for Map -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### 5.2 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 5.3 Performance Requirements
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

### 5.4 Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatible
- Alt text for all images
- Color contrast ratio: 4.5:1 minimum

---

## 6. Image Requirements

### 6.1 Global Images

| Image Name | Description | Search Keywords |
|------------|-------------|-----------------|
| hero-bg.jpg | Hero背景图 | ancient China map, ink wash painting, traditional Chinese art, historical atlas, watercolor landscape, parchment texture, vintage cartography, oriental brush painting, sepia tones, antique map |
| pattern-paper.png | 宣纸纹理背景 | rice paper texture, traditional Chinese paper, parchment background, subtle grain, off-white paper, aged paper texture, seamless pattern |
| pattern-cloud.png | 祥云图案 | Chinese cloud pattern, auspicious clouds, traditional motif, gold outline, decorative element, oriental design, seamless pattern |

### 6.2 Page-Specific Images

#### index Page
| Image Name | Description | Search Keywords |
|------------|-------------|-----------------|
| map-preview.jpg | 地图预览图 | China historical map, ancient capitals marked, traditional cartography, ink style map, dynasty locations, vintage atlas, sepia map |
| dynasty-tang.jpg | 唐朝卡片图 | Tang Dynasty, Chang'an city, ancient Chinese architecture, golden age, imperial palace, traditional painting, prosperity |
| dynasty-song.jpg | 宋朝卡片图 | Song Dynasty, cultural renaissance, ancient scholars, traditional art, porcelain, literati painting, elegant scene |
| dynasty-ming.jpg | 明朝卡片图 | Ming Dynasty, Forbidden City, Beijing, imperial architecture, red walls, golden roofs, majestic palace |
| dynasty-qing.jpg | 清朝卡片图 | Qing Dynasty, imperial court, traditional ceremony, ancient China, historical scene, palace interior |

### 6.3 Dynasty Images (朝代图片)

| Dynasty | Image Name | Search Keywords |
|---------|------------|-----------------|
| 夏朝 | xia-dynasty.jpg | Xia Dynasty, ancient China, Yu the Great, flood control, bronze age, archaeological site, early civilization |
| 商朝 | shang-dynasty.jpg | Shang Dynasty, oracle bones, bronze vessels, ancient ritual, Yin Ruins, Anyang, archaeological artifacts |
| 西周 | western-zhou.jpg | Western Zhou, bronze ware, ritual vessels, ancient ceremony, Zhou Dynasty artifacts, historical relics |
| 东周 | eastern-zhou.jpg | Eastern Zhou, Spring Autumn period, Warring States, ancient philosophers, Confucius, philosophical debate |
| 秦朝 | qin-dynasty.jpg | Qin Dynasty, Terracotta Warriors, Xian, ancient army, clay soldiers, archaeological wonder, first emperor |
| 西汉 | western-han.jpg | Western Han, Silk Road, Zhang Qian, ancient trade, camel caravan, desert journey, cultural exchange |
| 东汉 | eastern-han.jpg | Eastern Han, ancient technology, papermaking, Zhang Heng, seismograph, scientific invention |
| 三国 | three-kingdoms.jpg | Three Kingdoms, ancient battlefield, warrior, Red Cliff, military strategy, historical drama |
| 西晋 | western-jin.jpg | Western Jin, ancient calligraphy, Wang Xizhi, artistic achievement, traditional art |
| 东晋 | eastern-jin.jpg | Eastern Jin, ancient garden, scholar, refined culture, literati lifestyle, elegant scene |
| 南北朝 | northern-southern.jpg | Northern and Southern Dynasties, Buddhist art, cave temples, Longmen Grottoes, religious sculpture |
| 隋朝 | sui-dynasty.jpg | Sui Dynasty, Grand Canal, ancient engineering, waterway, construction, infrastructure |
| 唐朝 | tang-dynasty.jpg | Tang Dynasty, Chang'an, cosmopolitan city, Silk Road, golden age, prosperity, cultural flourishing |
| 五代十国 | five-dynasties.jpg | Five Dynasties, ancient painting, landscape art, traditional Chinese painting, artistic expression |
| 北宋 | northern-song.jpg | Northern Song, Kaifeng, ancient city, bustling market, urban life, prosperity |
| 南宋 | southern-song.jpg | Southern Song, Hangzhou, West Lake, scenic beauty, poetic landscape, cultural center |
| 元朝 | yuan-dynasty.jpg | Yuan Dynasty, Mongol Empire, Kublai Khan, ancient Beijing, Dadu, multicultural |
| 明朝 | ming-dynasty.jpg | Ming Dynasty, Forbidden City, Beijing, imperial palace, grand architecture, red walls |
| 清朝 | qing-dynasty.jpg | Qing Dynasty, Summer Palace, imperial garden, traditional architecture, historical Beijing |

---

## 7. Navigation Structure

### 7.1 Main Navigation

| Link Text | Target | Position | Icon |
|-----------|--------|----------|------|
| 首页 | index.html | left | home |
| 时间轴 | timeline.html | left | clock |
| 历史地图 | map.html | left | map |
| 朝代大全 | dynasties.html | left | crown |
| 关于我们 | about.html | right | info |

### 7.2 Navigation Style
- **Position**: 固定顶部
- **Height**: 64px
- **Background**: 滚动后显示 rgba(26,26,26,0.95) with backdrop-blur
- **Logo**: 左侧，金色文字 历史编年志
- **Mobile**: 汉堡菜单，侧边抽屉导航

### 7.3 Footer Navigation

| Column | Links |
|--------|-------|
| 探索 | 首页, 时间轴, 历史地图, 朝代大全 |
| 关于 | 关于我们, 联系我们, 隐私政策 |
| 资源 | 历史资料, 参考文献, 相关链接 |
| 社交 | 微博, 微信, B站 |

---

## 8. Component Library

### 8.1 Buttons

**Primary Button (主按钮)**
- Background: #C9A227
- Text: #1A1A1A
- Padding: 12px 32px
- Border-radius: 8px
- Font-weight: 600
- Hover: background darken 10%, shadow-gold
- Transition: all 300ms ease-smooth

**Secondary Button (次按钮)**
- Background: transparent
- Border: 2px solid #C9A227
- Text: #C9A227
- Padding: 12px 32px
- Border-radius: 8px
- Font-weight: 600
- Hover: background #C9A227, text #1A1A1A
- Transition: all 300ms ease-smooth

### 8.2 Cards

**Dynasty Card (朝代卡片)**
- Background: #FFFFFF
- Border-radius: 12px
- Padding: 24px
- Shadow: shadow-md
- Hover: translateY(-8px), shadow-lg
- Border-top: 4px solid [dynasty-color]
- Transition: all 300ms ease-smooth

### 8.3 Tags

**Dynasty Tag (朝代标签)**
- Background: rgba([dynasty-color], 0.1)
- Text: [dynasty-color]
- Padding: 4px 12px
- Border-radius: 9999px
- Font-size: 0.75rem
- Font-weight: 500

### 8.4 Form Elements

**Input Field (输入框)**
- Background: #FFFFFF
- Border: 1px solid #E8E4DC
- Border-radius: 8px
- Padding: 12px 16px
- Font-size: 1rem
- Focus: border-color #C9A227, shadow-gold
- Transition: all 200ms ease-smooth

### 8.5 Icons

**Icon Library**: Lucide Icons
**Icon Size**: Small: 16px, Medium: 24px, Large: 32px, XL: 48px

**Common Icons**:
- 首页: home
- 时间轴: clock
- 地图: map
- 朝代: crown
- 关于: info
- 搜索: search
- 菜单: menu
- 关闭: x
- 箭头: chevron-down, chevron-right
- 链接: external-link
- 人物: user
- 事件: calendar
- 地点: map-pin
- 书籍: book-open

---

## 9. Responsive Design

### 9.1 Breakpoints

| Breakpoint | Width | Description |
|------------|-------|-------------|
| sm | 640px | 手机横屏 |
| md | 768px | 平板竖屏 |
| lg | 1024px | 平板横屏/小笔记本 |
| xl | 1280px | 桌面 |
| 2xl | 1536px | 大屏桌面 |

### 9.2 Responsive Patterns

**Navigation**:
- Desktop: 水平导航栏
- Mobile: 汉堡菜单 + 侧边抽屉

**Grid Layouts**:
- 4 columns: xl+
- 3 columns: lg
- 2 columns: md
- 1 column: sm

**Typography**:
- H1: 3.5rem (xl) → 2.5rem (md) → 2rem (sm)
- H2: 2.5rem (xl) → 2rem (md) → 1.75rem (sm)
- Body: 1rem (all)

**Spacing**:
- Section padding: 6rem (xl) → 4rem (md) → 3rem (sm)
- Container padding: 3rem (xl) → 2rem (md) → 1rem (sm)

---

## 10. Design Principles

### 10.1 Visual Hierarchy
1. 使用大小、颜色、间距建立清晰的层次
2. 重要内容使用金色强调
3. 标题使用衬线字体，正文使用无衬线字体

### 10.2 Color Usage
1. 主色调(帝王黄)用于CTA和强调
2. 辅助色(朱砂红)用于重要标记
3. 中性色用于背景和边框
4. 每个朝代有独特的主题色

### 10.3 Typography
1. 标题使用Noto Serif SC，体现传统韵味
2. 正文使用Noto Sans SC，保证可读性
3. 保持适当的行高和字间距
4. 中文内容避免使用过小的字号

### 10.4 Animation Principles
1. 动画应该有意义，增强用户体验
2. 保持动画时长在合理范围(300-800ms)
3. 使用缓动函数创造自然感
4. 尊重用户的减少动画偏好设置

### 10.5 Cultural Aesthetics
1. 融入中国传统设计元素
2. 使用宣纸纹理和祥云图案
3. 色彩参考传统中国色彩体系
4. 整体风格典雅庄重，符合历史主题

---

## 11. File Structure

```
/output/
├── index.html
├── timeline.html
├── map.html
├── dynasties.html
├── about.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── map.js
│   └── timeline.js
├── images/
│   ├── hero-bg.jpg
│   ├── pattern-paper.png
│   ├── pattern-cloud.png
│   ├── dynasties/
│   │   ├── xia-dynasty.jpg
│   │   ├── shang-dynasty.jpg
│   │   └── ...
│   └── ...
└── data/
    └── dynasties.json
```

---

## 12. Data Structure

### Dynasty Data Schema
```json
{
  "id": "tang",
  "name": "唐朝",
  "nameEn": "Tang Dynasty",
  "period": "618-907年",
  "startYear": 618,
  "endYear": 907,
  "capital": "长安(今西安)",
  "capitalLocation": {
    "lat": 34.3416,
    "lng": 108.9398
  },
  "color": "#8B0000",
  "overview": "中国历史上最强盛的朝代之一...",
  "keyEvents": [
    {
      "year": "627-649",
      "name": "贞观之治",
      "description": "唐太宗李世民治下的盛世"
    }
  ],
  "keyFigures": [
    {
      "name": "李世民",
      "title": "唐太宗",
      "contribution": "开创贞观之治"
    }
  ],
  "image": "images/dynasties/tang-dynasty.jpg"
}
```

---

*Design Document Version: 1.0*
*Created: 2024*
*Project: 中国古代历史编年志*
