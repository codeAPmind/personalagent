# 🤖 智能个人助理系统 (Personal Agent)

一个基于 Claude AI 的智能个人助理系统，帮助你管理日常生活的方方面面。

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Claude](https://img.shields.io/badge/AI-Claude%20Sonnet%204-purple)

## ✨ 功能特性

### 1. 📊 精力状态管理
- 实时天气监测（深圳）
- 睡眠质量建议（基于天气分析）
- 工作压力预警（月末自动提醒）
- 情绪管理（股票波动影响分析）
- 智能精力分配建议

### 2. 📈 股票实时监测
- 支持 TSLA、OPEN 等股票追踪
- 涨跌幅自动预警（±3%）
- 成交量异常检测
- AI 智能分析建议

### 3. 🌍 宏观环境雷达
- 黄金价格追踪
- IPO 动态监测
- 政策解读
- 风险事件提醒

### 4. 👶 女儿教育规划
- 按年龄自动定制建议（4岁6个月）
- 发展阶段分析
- 每周具体任务
- 绘本推荐

### 5. 💻 技术学习追踪
- AI 技术动态
- 图形技术更新
- 量化交易进展
- 个性化学习路径

## 🚀 快速开始

### 在线体验
直接在 Claude.ai 创建 Artifact 即可使用，无需安装。

### 本地部署

```bash
# 克隆仓库
git clone https://github.com/codeAPmind/personalagent.git
cd personalagent

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 📋 系统要求

- Node.js 16+
- React 18+
- 现代浏览器（Chrome, Firefox, Safari, Edge）

## 🔧 技术栈

- **前端框架**: React 18
- **UI 组件**: Lucide React Icons
- **样式**: Tailwind CSS
- **AI 引擎**: Claude Sonnet 4 API
- **数据获取**: Web Search API
- **存储**: Window Storage API

## 📖 使用说明

### 首次使用

1. 打开系统后，点击「刷新分析」按钮
2. 系统将自动：
   - 搜索深圳实时天气
   - 查询股票最新价格
   - 分析宏观经济环境
   - 生成教育建议
   - 推荐技术学习内容
3. 分析完成后，各模块卡片可点击展开/收起

### 数据刷新

- **手动刷新**: 点击右上角「刷新分析」按钮，强制获取最新数据
- **智能缓存**: 
  - 分析结果会自动保存到本地浏览器
  - 缓存有效期：1天（超过1天自动过期）
  - 刷新页面时会自动加载未过期的缓存数据
  - 点击「刷新分析」时会强制获取最新数据，不使用旧缓存
- **缓存策略**:
  - API 调用成功：自动更新缓存并保存时间戳
  - API 调用失败：仅在缓存未过期时使用缓存作为备用
  - 缓存过期：自动清除过期缓存，提示需要刷新
- **建议频率**: 每天早上使用一次即可

## 🛠️ 配置说明

### 个人信息配置

在代码中修改以下信息：

```javascript
// 位置
const location = '深圳';

// 女儿生日
const birthday = new Date('2021-07-12');

// 关注的股票
const stocks = ['TSLA', 'OPEN'];
```

### API 配置

系统默认使用 Claude.ai 内置的 API，无需额外配置。

如需在本地部署，需要：
1. 获取 Anthropic API Key
2. 在环境变量中配置 `ANTHROPIC_API_KEY`

## 📊 数据来源

- **天气数据**: 通过 Web Search 实时获取
- **股票数据**: Yahoo Finance / Google Finance
- **经济数据**: 主流财经媒体
- **技术动态**: Hacker News, GitHub, ArXiv

## 🔒 隐私说明

- 所有数据仅存储在本地浏览器
- 不会上传个人信息到第三方服务器
- API 调用仅用于获取公开信息

## 💾 缓存机制

系统采用智能缓存机制，提升用户体验：

- **缓存存储**: 使用浏览器本地存储（Window Storage API）
- **缓存有效期**: 1天（24小时）
- **自动过期**: 超过1天的缓存会自动清除
- **强制刷新**: 点击「刷新分析」按钮时，无论缓存是否过期都会获取最新数据
- **智能回退**: API 调用失败时，仅在缓存未过期时使用缓存作为备用方案
- **缓存内容**: 包含完整的分析数据和时间戳

### 缓存使用场景

1. **页面首次加载**: 自动加载未过期的缓存数据（如果有）
2. **手动刷新**: 强制获取最新数据，更新缓存
3. **网络异常**: API 调用失败时，使用未过期的缓存数据
4. **缓存过期**: 自动清除过期缓存，提示用户刷新

## 🗺️ 开发路线图

### V1.0 ✅（当前版本）
- [x] 五大核心功能模块
- [x] 实时数据获取
- [x] 智能缓存机制（1天有效期，自动过期检查）
- [x] 强制刷新功能（确保获取最新数据）
- [x] 响应式设计

### V1.1 🚧（规划中）
- [ ] 定时自动刷新
- [ ] 历史数据对比
- [ ] 数据可视化图表
- [ ] 自定义提醒阈值

### V2.0 💡（未来计划）
- [ ] Telegram Bot 推送
- [ ] 邮件每日报告
- [ ] 多用户支持
- [ ] 移动端 App

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👨‍💻 作者

**codeAPmind**
- GitHub: [@codeAPmind](https://github.com/codeAPmind)
- 项目地址: [personalagent](https://github.com/codeAPmind/personalagent)

## 🙏 致谢

- [Anthropic](https://www.anthropic.com/) - Claude AI
- [Lucide](https://lucide.dev/) - 图标库
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 [Issue](https://github.com/codeAPmind/personalagent/issues)
- 发起 [Discussion](https://github.com/codeAPmind/personalagent/discussions)

---

⭐ 如果这个项目对你有帮助，请给个 Star！