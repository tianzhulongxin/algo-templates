# 算法模板库

在线浏览 / 搜索 / 新建 / 编辑 / 删除 C++ 算法模板。

## 功能
- 分类筛选 + 关键词搜索
- 模板增删改查，数据持久化（SQLite）
- 一键复制代码
- 文件导入（seed）与网页录入分开标记，互不覆盖

## 技术栈
NestJS · TypeORM · SQLite · 原生 HTML/CSS/JS

## 本地运行
npm install
npm run build && node dist/seed.js   # 首次灌入种子数据
npm run start:dev                    # 打开 http://localhost:3000
