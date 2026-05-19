# 宠物档案 · 微信小程序设计文档

## 概述

一款个人使用的微信小程序，用于记录和管理宠物档案。支持不限类型的宠物（猫、狗、兔子、鸟等），核心功能包括基本信息记录、照片管理、健康追踪和日常记录。采用纯本地存储，无需网络，数据完全离线。

## 核心设计

### 方案选择：B+C 融合

- **卡片首页**：每只宠物一张视觉卡片（渐变背景、品种配色、头像、关键标签）
- **时间线详情**：进入宠物后，用时间线叙事方式展示它的所有动态

### 信息架构

```
Tab 1: 宠物列表（首页）
  ├─ 宠物卡片列表（按加入时间排列）
  ├─ 点击卡片 → 宠物详情页
  │   ├─ 顶部宠物小卡片（头像、名字、品种、年龄）
  │   ├─ 标签页：档案 | 照片 | 健康 | 日常
  │   └─ 各标签页内支持增删改
  └─ 底部固定按钮 "+" 添加新宠物

Tab 2: 相册汇总
  ├─ 全部宠物照片按时间排列
  ├─ 按宠物筛选
  └─ 点击照片 → 大图浏览

Tab 3: 我的
  ├─ 数据导出 / 导入备份
  └─ 提醒设置
```

### 页面清单

| 页面 | 路由 | 说明 |
|------|------|------|
| 宠物列表 | pages/index/index | Tab1 首页，卡片列表 |
| 宠物详情 | pages/pet/detail | 4标签页切换 |
| 添加/编辑宠物 | pages/pet/edit | 表单页 |
| 照片上传 | pages/photo/upload | 选择照片+备注 |
| 照片浏览 | pages/photo/view | 大图查看 |
| 添加记录 | pages/record/edit | 健康/日常记录表单 |
| 相册汇总 | pages/album/index | Tab2 |
| 我的 | pages/mine/index | Tab3 |

## 数据模型

### Pet（宠物）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | UUID |
| name | string | 名字 |
| type | string | 类型（自定义，如"狗"、"猫"） |
| breed | string | 品种 |
| gender | string | 公/母 |
| birthday | string | 生日 (YYYY-MM-DD) |
| avatar | string | 头像本地路径 |
| coverPhoto | string | 封面照本地路径 |
| joinDate | string | 加入家庭日期 |
| notes | string | 备注 |
| createdAt | string | 创建时间 |
| updatedAt | string | 更新时间 |

### Photo（照片）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | UUID |
| petId | string | 所属宠物ID |
| path | string | 本地文件路径 |
| note | string | 备注 |
| isCover | boolean | 是否封面照 |
| takenDate | string | 拍摄日期 |
| createdAt | string | 创建时间 |

### HealthRecord（健康记录）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | UUID |
| petId | string | 所属宠物ID |
| type | enum | vaccine / deworming / weight / medical / other |
| title | string | 标题 |
| date | string | 日期 |
| detail | string | 详情 |
| nextDate | string? | 下次提醒日期（可选） |
| createdAt | string | 创建时间 |

### DailyRecord（日常记录）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | UUID |
| petId | string | 所属宠物ID |
| type | enum | feeding / activity / expense / note |
| title | string | 标题 |
| date | string | 日期 |
| detail | string | 详情 |
| amount | number? | 花费金额（仅expense类型） |
| createdAt | string | 创建时间 |

## 技术选型

| 项 | 选型 | 理由 |
|----|------|------|
| 框架 | 微信原生框架 | 无需跨端，保持轻量 |
| 存储 | wx.Storage (local) | 纯离线，数据存手机 |
| 图片存储 | wx.saveFile (本地文件系统) | Storage 只存文件路径引用 |
| UI 样式 | 纯 CSS 手写 | 无组件库依赖，灵活定制卡片风格 |
| 项目结构 | 小程序标准结构 | pages / utils / app.json |

## 关键交互设计

### 宠物卡片
- 每种宠物类型有不同渐变配色（狗暖色、猫冷色、其他中性色）
- 卡片上显示：名字、品种、性别、年龄、头像、照片数、待办提醒标签
- 支持长按删除/编辑

### 照片功能
- 从相册选择或拍照上传
- 照片按月份分组，3列网格展示
- 支持设为封面照
- 长按照片可删除/编辑备注
- 成长对比：选择两张不同时间的照片叠加对比

### 健康与日常记录
- 列表按时间倒序排列
- 健康记录支持设置"下次提醒日期"
- 日常花费支持输入金额

## 文件结构

```
pet/
├── app.js              # 应用入口
├── app.json            # 应用配置
├── app.wxss            # 全局样式
├── pages/
│   ├── index/          # 宠物列表（Tab1）
│   ├── pet/
│   │   ├── detail/     # 宠物详情（4标签页）
│   │   └── edit/       # 添加/编辑宠物
│   ├── photo/
│   │   ├── upload/     # 上传照片
│   │   └── view/       # 大图浏览
│   ├── record/
│   │   └── edit/       # 添加/编辑记录（健康+日常共用）
│   ├── album/          # 相册汇总（Tab2）
│   └── mine/           # 我的（Tab3）
└── utils/
    ├── storage.js      # 本地存储封装
    ├── pet.js          # 宠物数据操作
    ├── photo.js        # 照片数据操作
    ├── record.js       # 记录数据操作
    └── util.js         # 工具函数
```
