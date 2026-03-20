# 本地资产计算 Web

一个移动端优先的 PWA 资产记录工具，支持：

- 手机浏览器直接拍照上传或从相册选择图片
- 桌面浏览器上传本地图片
- 录入购买金额、类型、购买时间、品牌型号和备注
- 使用 `IndexedDB` 在本地保存资产和图片
- 按规则计算当前估值，查看统计汇总
- 导出 / 导入 JSON 备份

## 技术栈

- Vue 3
- Vite
- TypeScript
- Vue Router
- IndexedDB

## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

构建产物位于 `dist/`，可部署到任意静态托管平台，例如 Vercel、Netlify、Nginx 或本地静态服务器。

## GitHub Pages 部署

这个项目已经适配 `GitHub Pages`：

- 使用 `Hash Router`，避免刷新子页面时 404
- 构建时自动根据仓库名生成正确的 `base path`
- 推送到 `main` 分支后可自动发布

使用步骤：

1. 把当前项目推到 GitHub 仓库
2. 在 GitHub 仓库里打开 `Settings -> Pages`
3. `Source` 选择 `GitHub Actions`
4. 把代码推送到 `main` 分支
5. 等待工作流 `Deploy to GitHub Pages` 完成
6. 打开生成的网址：`https://你的用户名.github.io/仓库名/`

### iPhone 自己使用

1. 在 iPhone 的 `Safari` 打开 GitHub Pages 地址
2. 点击分享按钮
3. 选择 `添加到主屏幕`
4. 以后就可以像普通网页 App 一样直接打开

注意：

- 数据依然保存在当前 iPhone 浏览器本地
- 清理 Safari 网站数据后，本地资产记录可能丢失
- 建议定期从应用设置页导出 JSON 备份

## 当前 MVP 功能

- 资产列表、搜索、筛选和排序
- 新增 / 编辑 / 删除资产
- 图片上传、预览和本地保存
- 直线折旧 / 不折旧 / 自定义年折旧率
- 统计总览
- 设置默认折旧规则
- JSON 导出与导入恢复

## 数据说明

- 所有数据默认只保存在当前浏览器
- 清理浏览器缓存可能导致数据丢失
- 建议定期从设置页导出 JSON 备份
