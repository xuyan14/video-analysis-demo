# 视频智能分析产品网页Demo

一个基于HTML、CSS、JavaScript的视频智能分析产品原型，专注于电商视频广告的结构化分析。

## 功能特性

### 🎯 核心功能
- **完整视频解析**：展示视频的全局信息、脚本结构、内容拆解
- **卖点镜头解析**：提取和展示视频中的关键卖点镜头
- **智能筛选**：支持按入库时间、商品品类、卖点进行筛选
- **视频上传**：支持本地文件、视频链接、抖音链接上传

### 🎨 用户体验
- **悬停播放**：鼠标悬停即可预览视频内容
- **响应式设计**：适配不同屏幕尺寸
- **简约蓝色主题**：现代化的UI设计
- **实时搜索**：快速查找特定卖点

### 🔗 联动功能
- **卖点与完整视频联动**：从卖点镜头快速跳转到完整视频解析
- **视频预览**：支持完整视频的模态框预览
- **编辑功能**：支持卖点的在线编辑

## 技术栈

- **前端**：HTML5、CSS3、JavaScript (ES6+)
- **样式**：CSS Grid、Flexbox、CSS动画
- **视频处理**：HTML5 Video API
- **文件上传**：File API、拖拽上传
- **部署**：GitHub Pages

## 快速开始

### 本地运行
```bash
# 克隆仓库
git clone https://github.com/xuyan14/video-analysis-demo.git

# 进入项目目录
cd video-analysis-demo

# 直接在浏览器中打开 index.html
open index.html
```

### 在线访问
🌐 **在线演示**：[https://xuyan14.github.io/video-analysis-demo/](https://xuyan14.github.io/video-analysis-demo/)

## 项目结构

```
video-analysis-demo/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 交互逻辑
└── README.md           # 项目说明
```

## 主要模块

### 1. 筛选系统
- 层级品类选择器（一级/二级/三级）
- 卖点搜索下拉框
- 时间范围筛选
- 重置功能

### 2. 视频展示
- 视频缩略图（首帧显示）
- 悬停自动播放
- 点击打开完整预览
- 商品信息展示

### 3. 数据分析
- 卖点分布饼图
- 视频统计信息
- 脚本结构分析
- 内容拆解展示

### 4. 上传系统
- 多格式文件支持
- 拖拽上传
- 进度显示
- 批量处理

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

- 项目链接：[https://github.com/xuyan14/video-analysis-demo](https://github.com/xuyan14/video-analysis-demo)
- 问题反馈：[Issues](https://github.com/xuyan14/video-analysis-demo/issues)

---

⭐ 如果这个项目对您有帮助，请给个Star支持一下！
