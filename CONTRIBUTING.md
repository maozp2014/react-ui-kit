# 贡献指南

感谢您对 React UI Kit 项目的关注！我们欢迎所有形式的贡献，包括但不限于：

- 🐛 报告 Bug
- 💡 提出新功能建议
- 📚 改进文档
- 🧪 编写测试
- 🔧 修复问题
- 🎨 改进设计

## 🚀 快速开始

### 1. Fork 项目

1. 访问 [React UI Kit GitHub 页面](https://github.com/你的用户名/react-ui-kit)
2. 点击右上角的 "Fork" 按钮
3. 选择您的 GitHub 账户

### 2. 克隆您的 Fork

```bash
git clone https://github.com/您的用户名/react-ui-kit.git
cd react-ui-kit
```

### 3. 添加上游仓库

```bash
git remote add upstream https://github.com/原始用户名/react-ui-kit.git
```

### 4. 创建功能分支

```bash
git checkout -b feature/your-feature-name
```

## 🔧 开发环境设置

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 运行测试

```bash
npm run test
```

### 启动 Storybook

```bash
npm run storybook
```

### 代码检查

```bash
npm run lint
npm run lint:fix
```

## 📝 开发规范

### 代码风格

- 使用 **TypeScript** 编写所有代码
- 遵循 **ESLint** 规则
- 使用 **Prettier** 格式化代码
- 遵循 **React Hooks** 最佳实践

### 组件开发规范

1. **文件结构**
   ```
   src/components/ComponentName/
   ├── ComponentName.tsx      # 组件实现
   ├── ComponentName.test.tsx # 测试文件
   ├── ComponentName.stories.tsx # Storybook故事
   └── index.ts               # 导出文件
   ```

2. **组件命名**
   - 使用 PascalCase 命名组件
   - 文件名与组件名保持一致
   - 使用描述性的 prop 名称

3. **类型定义**
   - 为所有 props 定义 TypeScript 接口
   - 使用 `React.forwardRef` 支持 ref 转发
   - 为事件处理器使用正确的类型

4. **样式规范**
   - 优先使用 Tailwind CSS 类名
   - 使用 `cn()` 工具函数合并类名
   - 支持自定义 className 覆盖

### 测试规范

1. **测试覆盖率**
   - 组件逻辑测试覆盖率 ≥80%
   - 包含正常情况、边界情况和错误情况
   - 测试用户交互和状态变化

2. **测试文件命名**
   - 测试文件以 `.test.tsx` 结尾
   - 测试描述清晰明确
   - 使用 `@testing-library/react` 进行测试

### 文档规范

1. **README 更新**
   - 新功能需要更新相关文档
   - 提供使用示例和代码片段
   - 更新组件列表和特性说明

2. **Storybook 故事**
   - 为每个组件创建故事
   - 展示不同的变体和状态
   - 包含交互测试

## 🐛 报告 Bug

### Bug 报告模板

```markdown
## Bug 描述
简要描述 Bug 的内容

## 重现步骤
1. 第一步
2. 第二步
3. 第三步

## 预期行为
描述您期望看到的行为

## 实际行为
描述实际发生的行为

## 环境信息
- 操作系统: [例如: macOS 12.0]
- 浏览器: [例如: Chrome 96.0.4664.110]
- React UI Kit 版本: [例如: 1.0.0]

## 截图
如果适用，请添加截图

## 额外信息
任何其他相关信息
```

## 💡 功能建议

### 功能建议模板

```markdown
## 功能描述
简要描述您希望添加的功能

## 使用场景
描述这个功能在什么情况下有用

## 实现建议
如果您有实现建议，请在这里描述

## 替代方案
是否有其他方式可以实现类似功能

## 优先级
- [ ] 高优先级
- [ ] 中优先级
- [ ] 低优先级
```

## 🔄 提交代码

### 提交信息规范

使用清晰的提交信息，格式如下：

```
类型(范围): 简短描述

详细描述（可选）

相关 Issue: #123
```

**类型说明**:
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

**示例**:
```
feat(Button): 添加 loading 状态支持

- 添加 loading 属性
- 实现加载动画
- 更新相关文档和测试

相关 Issue: #45
```

### 推送代码

```bash
git add .
git commit -m "您的提交信息"
git push origin feature/your-feature-name
```

### 创建 Pull Request

1. 访问您的 GitHub Fork 页面
2. 点击 "Compare & pull request"
3. 填写 PR 描述，使用以下模板：

```markdown
## 变更描述
简要描述这次变更的内容

## 变更类型
- [ ] Bug 修复
- [ ] 新功能
- [ ] 文档更新
- [ ] 代码重构
- [ ] 测试相关
- [ ] 其他

## 测试
- [ ] 本地测试通过
- [ ] 单元测试通过
- [ ] Storybook 测试通过

## 检查清单
- [ ] 代码遵循项目规范
- [ ] 添加了必要的测试
- [ ] 更新了相关文档
- [ ] 没有引入新的警告

## 相关 Issue
关闭 #123
```

## 📋 代码审查

### 审查要点

1. **功能完整性**
   - 功能是否按预期工作
   - 是否处理了边界情况
   - 是否有潜在的性能问题

2. **代码质量**
   - 代码是否清晰易读
   - 是否遵循项目规范
   - 是否有重复代码

3. **测试覆盖**
   - 测试是否覆盖了主要功能
   - 测试是否包含边界情况
   - 测试是否清晰易懂

4. **文档更新**
   - 是否更新了相关文档
   - 是否添加了使用示例
   - 是否更新了组件列表

## 🎉 贡献者名单

感谢以下贡献者的贡献：

<!-- 这里会自动更新贡献者列表 -->

## 📞 联系我们

如果您有任何问题或建议，请通过以下方式联系我们：

- 创建 [GitHub Issue](https://github.com/你的用户名/react-ui-kit/issues)
- 参与 [GitHub Discussions](https://github.com/你的用户名/react-ui-kit/discussions)

## 📄 许可证

通过贡献代码，您同意您的贡献将在 MIT 许可证下发布。

---

再次感谢您的贡献！您的参与让 React UI Kit 变得更好！ 🎉 