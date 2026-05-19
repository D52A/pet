# 宠物档案 · 微信小程序实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一款个人宠物档案微信小程序，支持不限类型宠物的信息记录、照片时间线相册、健康追踪和日常记录，纯本地存储离线可用。

**Architecture:** 微信原生框架 + 3 Tab 结构（宠物列表/相册汇总/我的）。核心数据流：页面 → utils 数据操作层 → wx.Storage 本地存储。照片通过 wx API 存入本地文件系统，Storage 仅存路径引用。每个页面独立 `.js/.wxml/.wxss/.json` 四件套。

**Tech Stack:** 微信原生框架、wx.Storage API、wx.chooseImage/wx.saveFile、纯 CSS（无组件库）

---

### Task 1: 项目脚手架

**Files:**
- Create: `app.js`
- Create: `app.json`
- Create: `app.wxss`
- Create: `project.config.json`

- [ ] **Step 1: 创建 project.config.json**

```json
{
  "description": "宠物档案",
  "packOptions": { "ignore": [".superpowers", "docs", ".gitignore", ".claude"] },
  "setting": {
    "urlCheck": true,
    "es6": true,
    "enhance": true,
    "postcss": true,
    "preloadBackgroundData": false,
    "minified": true,
    "newFeature": false,
    "coverView": true,
    "nodeModules": false,
    "autoAudits": false,
    "showShadowRootInWxmlPanel": true,
    "scopeDataCheck": false,
    "uglifyFileName": false,
    "checkInvalidKey": true,
    "checkSiteMap": true,
    "uploadWithSourceMap": true,
    "compileHotReLoad": false,
    "lazyloadPlaceholderEnable": false,
    "useMultiFrameRuntime": true,
    "useApiHook": true,
    "useApiHostProcess": true,
    "babelSetting": {
      "ignore": [],
      "disablePlugins": [],
      "outputPath": ""
    },
    "condition": false
  },
  "compileType": "miniprogram",
  "libVersion": "3.6.0",
  "appid": "",
  "projectname": "pet-archive",
  "condition": {}
}
```

- [ ] **Step 2: 创建 app.js — 应用入口**

```javascript
App({
  onLaunch() {
    // 初始化：检查存储中是否有数据，没有则创建空数组
    const pets = wx.getStorageSync('pets')
    if (!pets) wx.setStorageSync('pets', [])
    const photos = wx.getStorageSync('photos')
    if (!photos) wx.setStorageSync('photos', [])
    const records = wx.getStorageSync('records')
    if (!records) wx.setStorageSync('records', [])
  }
})
```

- [ ] **Step 3: 创建 app.json — 页面路由与 Tab 配置**

```json
{
  "pages": [
    "pages/index/index",
    "pages/album/index",
    "pages/mine/index",
    "pages/pet/detail",
    "pages/pet/edit",
    "pages/photo/upload",
    "pages/photo/view",
    "pages/record/edit"
  ],
  "window": {
    "backgroundTextStyle": "light",
    "navigationBarBackgroundColor": "#fff",
    "navigationBarTitleText": "宠物档案",
    "navigationBarTextStyle": "black"
  },
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#f8b500",
    "backgroundColor": "#ffffff",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "宠物",
        "iconPath": "images/tab-pet.png",
        "selectedIconPath": "images/tab-pet-active.png"
      },
      {
        "pagePath": "pages/album/index",
        "text": "相册",
        "iconPath": "images/tab-album.png",
        "selectedIconPath": "images/tab-album-active.png"
      },
      {
        "pagePath": "pages/mine/index",
        "text": "我的",
        "iconPath": "images/tab-mine.png",
        "selectedIconPath": "images/tab-mine-active.png"
      }
    ]
  },
  "style": "v2",
  "sitemapLocation": "sitemap.json"
}
```

- [ ] **Step 4: 创建 app.wxss — 全局样式**

```css
page {
  --color-dog: #f8b500;
  --color-dog-light: #fceabb;
  --color-cat: #4ecdc4;
  --color-cat-light: #a1c4fd;
  --color-other: #a29bfe;
  --color-other-light: #dfe6e9;
  --color-danger: #ff6b6b;
  --color-text: #333333;
  --color-text-light: #888888;
  --color-bg: #f5f5f5;
  --color-white: #ffffff;
  --radius: 12px;

  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 14px;
  color: var(--color-text);
  background-color: var(--color-bg);
  box-sizing: border-box;
}

.container {
  padding: 16px;
  min-height: 100vh;
  box-sizing: border-box;
}
```

- [ ] **Step 5: 创建 Tab 图标占位目录和 sitemap.json**

```bash
mkdir -p images
```

创建 `sitemap.json`:

```json
{
  "rules": [{
    "action": "allow",
    "page": "*"
  }]
}
```

- [ ] **Step 6: 创建所有页面的骨架文件**

每个页面目录需包含 4 个文件（.js, .wxml, .wxss, .json），先用最小内容占位。为以下目录各创建骨架：

```
pages/index/index
pages/album/index
pages/mine/index
pages/pet/detail
pages/pet/edit
pages/photo/upload
pages/photo/view
pages/record/edit
```

每个 `.js` 文件最小骨架：

```javascript
Page({
  data: {},
  onLoad(options) {}
})
```

每个 `.wxml` 文件最小骨架：

```xml
<view class="container">
  <text>placeholder</text>
</view>
```

每个 `.wxss` 文件留空，每个 `.json` 文件：

```json
{
  "usingComponents": {}
}
```

- [ ] **Step 7: 验证项目可在微信开发者工具中打开**

在微信开发者工具中导入项目目录 `D:/pet`，确认：
- 项目编译无报错
- Tab 栏显示 3 个标签
- 各页面可正常切换

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: scaffold WeChat mini program project structure"
```

---

### Task 2: 工具层 — storage.js 存储封装

**Files:**
- Create: `utils/storage.js`

- [ ] **Step 1: 编写 storage.js — 本地存储 CRUD 封装**

```javascript
// utils/storage.js
// 本地存储封装：统一管理 wx.Storage 的读写

const KEYS = {
  PETS: 'pets',
  PHOTOS: 'photos',
  RECORDS: 'records'
}

/**
 * 获取全部数据
 */
function getAll(key) {
  try {
    const data = wx.getStorageSync(key)
    return data || []
  } catch (e) {
    console.error(`storage.getAll(${key}) failed:`, e)
    return []
  }
}

/**
 * 保存全部数据（覆盖写入）
 */
function setAll(key, data) {
  try {
    wx.setStorageSync(key, data)
  } catch (e) {
    console.error(`storage.setAll(${key}) failed:`, e)
  }
}

/**
 * 根据 ID 获取单条
 */
function getById(key, id) {
  const list = getAll(key)
  return list.find(item => item.id === id) || null
}

/**
 * 新增一条记录
 */
function add(key, item) {
  const list = getAll(key)
  list.push(item)
  setAll(key, list)
  return item
}

/**
 * 更新一条记录
 */
function update(key, id, updates) {
  const list = getAll(key)
  const index = list.findIndex(item => item.id === id)
  if (index === -1) return null
  list[index] = { ...list[index], ...updates, updatedAt: new Date().toISOString() }
  setAll(key, list)
  return list[index]
}

/**
 * 删除一条记录
 */
function remove(key, id) {
  const list = getAll(key)
  const filtered = list.filter(item => item.id !== id)
  setAll(key, filtered)
}

/**
 * 导出全部数据为 JSON 字符串
 */
function exportAll() {
  return JSON.stringify({
    pets: getAll(KEYS.PETS),
    photos: getAll(KEYS.PHOTOS),
    records: getAll(KEYS.RECORDS)
  }, null, 2)
}

/**
 * 导入 JSON 数据（覆盖现有数据）
 */
function importAll(jsonStr) {
  try {
    const data = JSON.parse(jsonStr)
    if (data.pets) setAll(KEYS.PETS, data.pets)
    if (data.photos) setAll(KEYS.PHOTOS, data.photos)
    if (data.records) setAll(KEYS.RECORDS, data.records)
    return true
  } catch (e) {
    console.error('storage.importAll failed:', e)
    return false
  }
}

module.exports = {
  KEYS,
  getAll,
  setAll,
  getById,
  add,
  update,
  remove,
  exportAll,
  importAll
}
```

- [ ] **Step 2: 验证 — 在微信开发者工具确认编译无错误**

打开项目，确认 Console 无报错。

- [ ] **Step 3: Commit**

```bash
git add utils/storage.js
git commit -m "feat: add local storage CRUD wrapper"
```

---

### Task 3: 工具层 — util.js 工具函数

**Files:**
- Create: `utils/util.js`

- [ ] **Step 1: 编写 util.js — 工具函数**

```javascript
// utils/util.js
// 通用工具函数

/**
 * 生成简易唯一 ID
 */
function generateId() {
  return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
}

/**
 * 格式化日期为 YYYY-MM-DD
 */
function formatDate(date) {
  if (!date) return ''
  const d = date instanceof Date ? date : new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 格式化日期为 YYYY年M月
 */
function formatYearMonth(date) {
  if (!date) return ''
  const d = date instanceof Date ? date : new Date(date)
  return `${d.getFullYear()}年${d.getMonth() + 1}月`
}

/**
 * 计算年龄（从生日算起）
 */
function calculateAge(birthday) {
  if (!birthday) return ''
  const birth = new Date(birthday)
  const now = new Date()
  const years = now.getFullYear() - birth.getFullYear()
  const months = now.getMonth() - birth.getMonth()
  if (months < 0) return `${years - 1}岁`
  if (years === 0) {
    const totalMonths = (now.getFullYear() - birth.getFullYear()) * 12 + months
    return `${totalMonths}个月`
  }
  return `${years}岁${months}个月`
}

/**
 * 根据宠物类型获取卡片配色
 * 返回 { gradient, tag } 配色信息
 */
function getPetTheme(type) {
  const typeName = (type || '').toLowerCase()
  if (typeName.includes('狗') || typeName.includes('dog')) {
    return {
      gradient: 'linear-gradient(135deg, #fceabb, #f8b500)',
      color: '#f8b500'
    }
  }
  if (typeName.includes('猫') || typeName.includes('cat')) {
    return {
      gradient: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
      color: '#4ecdc4'
    }
  }
  return {
    gradient: 'linear-gradient(135deg, #e0c3fc, #8ec5fc)',
    color: '#a29bfe'
  }
}

/**
 * 健康记录类型映射
 */
const HEALTH_TYPES = {
  vaccine: '💉 疫苗',
  deworming: '🐛 驱虫',
  weight: '⚖️ 体重',
  medical: '🏥 就诊',
  other: '📋 其他'
}

/**
 * 日常记录类型映射
 */
const DAILY_TYPES = {
  feeding: '🍖 饮食',
  activity: '🏃 活动',
  expense: '💰 花费',
  note: '📝 备注'
}

module.exports = {
  generateId,
  formatDate,
  formatYearMonth,
  calculateAge,
  getPetTheme,
  HEALTH_TYPES,
  DAILY_TYPES
}
```

- [ ] **Step 2: Commit**

```bash
git add utils/util.js
git commit -m "feat: add utility functions (ID, date, age, theme)"
```

---

### Task 4: 工具层 — pet.js 宠物数据操作

**Files:**
- Create: `utils/pet.js`

- [ ] **Step 1: 编写 pet.js — 宠物 CRUD**

```javascript
// utils/pet.js
// 宠物数据操作

const storage = require('./storage')
const util = require('./util')

const KEY = storage.KEYS.PETS

function getAll() {
  return storage.getAll(KEY)
}

function getById(id) {
  return storage.getById(KEY, id)
}

function add(data) {
  const now = new Date().toISOString()
  const pet = {
    id: util.generateId(),
    name: data.name || '',
    type: data.type || '',
    breed: data.breed || '',
    gender: data.gender || '',
    birthday: data.birthday || '',
    avatar: data.avatar || '',
    coverPhoto: data.coverPhoto || '',
    joinDate: data.joinDate || util.formatDate(new Date()),
    notes: data.notes || '',
    createdAt: now,
    updatedAt: now
  }
  return storage.add(KEY, pet)
}

function update(id, data) {
  return storage.update(KEY, id, data)
}

function remove(id) {
  // 同时删除关联的照片和记录
  const photos = storage.getAll(storage.KEYS.PHOTOS)
  const filteredPhotos = photos.filter(p => p.petId !== id)
  storage.setAll(storage.KEYS.PHOTOS, filteredPhotos)

  const records = storage.getAll(storage.KEYS.RECORDS)
  const filteredRecords = records.filter(r => r.petId !== id)
  storage.setAll(storage.KEYS.RECORDS, filteredRecords)

  return storage.remove(KEY, id)
}

module.exports = {
  getAll,
  getById,
  add,
  update,
  remove
}
```

- [ ] **Step 2: Commit**

```bash
git add utils/pet.js
git commit -m "feat: add pet data CRUD operations"
```

---

### Task 5: 工具层 — photo.js 照片数据操作

**Files:**
- Create: `utils/photo.js`

- [ ] **Step 1: 编写 photo.js — 照片 CRUD + 文件管理**

```javascript
// utils/photo.js
// 照片数据操作

const storage = require('./storage')
const util = require('./util')

const KEY = storage.KEYS.PHOTOS

function getAll() {
  return storage.getAll(KEY).sort((a, b) => new Date(b.takenDate) - new Date(a.takenDate))
}

function getByPetId(petId) {
  return getAll().filter(p => p.petId === petId)
}

/**
 * 按月份分组，用于时间线展示
 * 返回 [{ month: '2026年5月', photos: [...] }]
 */
function getByPetIdGroupedByMonth(petId) {
  const photos = getByPetId(petId)
  const groups = {}
  photos.forEach(p => {
    const month = util.formatYearMonth(p.takenDate)
    if (!groups[month]) groups[month] = []
    groups[month].push(p)
  })
  return Object.entries(groups).map(([month, items]) => ({ month, photos: items }))
}

function add(data, filePath) {
  const now = new Date().toISOString()
  const photo = {
    id: util.generateId(),
    petId: data.petId,
    path: filePath,
    note: data.note || '',
    isCover: data.isCover || false,
    takenDate: data.takenDate || util.formatDate(new Date()),
    createdAt: now
  }
  return storage.add(KEY, photo)
}

function remove(id) {
  return storage.remove(KEY, id)
}

/**
 * 设为封面照：将指定照片的 isCover 设为 true，同宠物的其他封面照取消
 */
function setCover(photoId, petId) {
  const list = getAll()
  list.forEach(p => {
    if (p.petId === petId) {
      p.isCover = (p.id === photoId)
    }
  })
  storage.setAll(KEY, list)

  // 同步更新宠物的 coverPhoto 字段
  const coverPhoto = list.find(p => p.id === photoId)
  if (coverPhoto) {
    const petStorage = require('./pet')
    petStorage.update(petId, { coverPhoto: coverPhoto.path })
  }
}

module.exports = {
  getAll,
  getByPetId,
  getByPetIdGroupedByMonth,
  add,
  remove,
  setCover
}
```

- [ ] **Step 2: Commit**

```bash
git add utils/photo.js
git commit -m "feat: add photo data operations with month grouping"
```

---

### Task 6: 工具层 — record.js 记录数据操作

**Files:**
- Create: `utils/record.js`

- [ ] **Step 1: 编写 record.js — 健康与日常记录 CRUD**

```javascript
// utils/record.js
// 健康与日常记录数据操作

const storage = require('./storage')
const util = require('./util')

const KEY = storage.KEYS.RECORDS

function getAll() {
  return storage.getAll(KEY).sort((a, b) => new Date(b.date) - new Date(a.date))
}

function getByPetId(petId) {
  return getAll().filter(r => r.petId === petId)
}

/**
 * 按类型筛选：'health' 返回健康记录（vaccine/deworming/weight/medical/other）
 *             'daily' 返回日常记录（feeding/activity/expense/note）
 */
function getByPetIdAndCategory(petId, category) {
  const healthTypes = ['vaccine', 'deworming', 'weight', 'medical', 'other']
  const all = getByPetId(petId)
  if (category === 'health') {
    return all.filter(r => healthTypes.includes(r.type))
  }
  return all.filter(r => !healthTypes.includes(r.type))
}

function add(data) {
  const now = new Date().toISOString()
  const record = {
    id: util.generateId(),
    petId: data.petId,
    type: data.type,
    title: data.title || '',
    date: data.date || util.formatDate(new Date()),
    detail: data.detail || '',
    nextDate: data.nextDate || '',
    amount: data.amount || null,
    createdAt: now
  }
  return storage.add(KEY, record)
}

function update(id, data) {
  return storage.update(KEY, id, data)
}

function remove(id) {
  return storage.remove(KEY, id)
}

module.exports = {
  getAll,
  getByPetId,
  getByPetIdAndCategory,
  add,
  update,
  remove
}
```

- [ ] **Step 2: Commit**

```bash
git add utils/record.js
git commit -m "feat: add health and daily record CRUD operations"
```

---

### Task 7: 宠物列表页 — 卡片首页

**Files:**
- Create: `pages/index/index.js`
- Create: `pages/index/index.wxml`
- Create: `pages/index/index.wxss`
- Modify: `pages/index/index.json`

- [ ] **Step 1: 编写 index.js — 页面逻辑**

```javascript
// pages/index/index.js
const petStore = require('../../utils/pet')
const photoStore = require('../../utils/photo')
const recordStore = require('../../utils/record')
const util = require('../../utils/util')

Page({
  data: {
    pets: []
  },

  onShow() {
    this.loadPets()
  },

  loadPets() {
    const raw = petStore.getAll()
    const pets = raw.map(pet => {
      const photos = photoStore.getByPetId(pet.id)
      const healthRecords = recordStore.getByPetIdAndCategory(pet.id, 'health')
      const hasVaccineAlert = healthRecords.some(r => r.nextDate && new Date(r.nextDate) <= new Date())
      return {
        ...pet,
        age: util.calculateAge(pet.birthday),
        photoCount: photos.length,
        theme: util.getPetTheme(pet.type),
        hasVaccineAlert
      }
    })
    this.setData({ pets })
  },

  onAddPet() {
    wx.navigateTo({ url: '/pages/pet/edit' })
  },

  onTapPet(e) {
    const petId = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/pet/detail?id=${petId}` })
  },

  onLongPressPet(e) {
    const petId = e.currentTarget.dataset.id
    const pet = petStore.getById(petId)
    wx.showActionSheet({
      itemList: ['编辑', '删除'],
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.navigateTo({ url: `/pages/pet/edit?id=${petId}` })
        } else if (res.tapIndex === 1) {
          wx.showModal({
            title: '确认删除',
            content: `确定要删除「${pet.name}」的所有数据吗？`,
            success: (modalRes) => {
              if (modalRes.confirm) {
                petStore.remove(petId)
                this.loadPets()
              }
            }
          })
        }
      }
    })
  }
})
```

- [ ] **Step 2: 编写 index.wxml — 卡片列表模板**

```xml
<!-- pages/index/index.wxml -->
<view class="container">
  <view class="header">
    <text class="header-title">🐾 我的宠物</text>
    <text class="header-count" wx:if="{{pets.length}}">{{pets.length}}只</text>
  </view>

  <view wx:if="{{pets.length === 0}}" class="empty">
    <text class="empty-icon">🐾</text>
    <text class="empty-text">还没有添加宠物</text>
    <text class="empty-hint">点击下方按钮添加你的第一只宠物吧</text>
  </view>

  <view wx:for="{{pets}}" wx:key="id" class="pet-card"
    style="background:{{item.theme.gradient}}"
    data-id="{{item.id}}"
    bindtap="onTapPet"
    bindlongpress="onLongPressPet">

    <view class="card-bg-circle card-bg-circle-1"></view>
    <view class="card-bg-circle card-bg-circle-2"></view>

    <view class="card-main">
      <view class="card-info">
        <text class="card-name">{{item.name}}</text>
        <text class="card-desc">{{item.breed}} · {{item.gender}} · {{item.age}}</text>
      </view>
      <view class="card-avatar">
        <image wx:if="{{item.avatar}}" src="{{item.avatar}}" mode="aspectFill" class="avatar-img" />
        <text wx:else class="avatar-placeholder">{{item.type === '猫' ? '🐱' : (item.type === '狗' ? '🐕' : '🐾')}}</text>
      </view>
    </view>

    <view class="card-tags">
      <text class="tag">📸 {{item.photoCount}}张</text>
      <text wx:if="{{item.hasVaccineAlert}}" class="tag tag-alert">💉 疫苗到期</text>
      <text wx:if="{{item.joinDate}}" class="tag">{{item.joinDate}} 来家</text>
    </view>
  </view>

  <view class="add-btn" bindtap="onAddPet">
    <text class="add-icon">+</text>
    <text>添加新宠物</text>
  </view>
</view>
```

- [ ] **Step 3: 编写 index.wxss — 卡片样式**

```css
/* pages/index/index.wxss */
.header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
}
.header-title {
  font-size: 22px;
  font-weight: 700;
}
.header-count {
  font-size: 12px;
  color: var(--color-text-light);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 0;
}
.empty-icon { font-size: 64px; margin-bottom: 16px; opacity: 0.5; }
.empty-text { font-size: 16px; color: var(--color-text-light); margin-bottom: 8px; }
.empty-hint { font-size: 13px; color: #bbb; }

.pet-card {
  border-radius: var(--radius);
  padding: 18px;
  margin-bottom: 14px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}
.pet-card:active { transform: scale(0.98); }

.card-bg-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.18);
}
.card-bg-circle-1 { width: 120px; height: 120px; right: -30px; top: -30px; }
.card-bg-circle-2 { width: 70px; height: 70px; right: 40px; bottom: -25px; }

.card-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  position: relative;
  z-index: 1;
}
.card-info { flex: 1; }
.card-name { font-size: 20px; font-weight: 700; color: var(--color-text); }
.card-desc { font-size: 12px; color: #666; margin-top: 4px; display: block; }

.card-avatar {
  width: 56px; height: 56px;
  border-radius: 50%;
  background: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.avatar-img { width: 56px; height: 56px; border-radius: 50%; }
.avatar-placeholder { font-size: 28px; }

.card-tags { display: flex; gap: 6px; margin-top: 14px; position: relative; z-index: 1; flex-wrap: wrap; }
.tag {
  font-size: 10px;
  background: rgba(255,255,255,0.65);
  border-radius: 10px;
  padding: 3px 8px;
  color: #555;
}
.tag-alert { background: rgba(255,107,107,0.2); color: #d63031; }

.add-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 16px;
  border: 2px dashed #ccc;
  border-radius: var(--radius);
  color: #999;
  font-size: 15px;
  margin-top: 8px;
}
.add-icon { font-size: 20px; }
```

- [ ] **Step 4: Commit**

```bash
git add pages/index/
git commit -m "feat: add pet list page with gradient cards"
```

---

### Task 8: 宠物编辑页 — 添加/编辑表单

**Files:**
- Create: `pages/pet/edit.js`
- Create: `pages/pet/edit.wxml`
- Create: `pages/pet/edit.wxss`

- [ ] **Step 1: 编写 edit.js — 表单逻辑**

```javascript
// pages/pet/edit.js
const petStore = require('../../utils/pet')

Page({
  data: {
    isEdit: false,
    editId: '',
    form: {
      name: '',
      type: '',
      breed: '',
      gender: '',
      birthday: '',
      joinDate: '',
      avatar: '',
      notes: ''
    }
  },

  onLoad(options) {
    if (options.id) {
      const pet = petStore.getById(options.id)
      if (pet) {
        this.setData({
          isEdit: true,
          editId: pet.id,
          form: {
            name: pet.name,
            type: pet.type,
            breed: pet.breed,
            gender: pet.gender,
            birthday: pet.birthday,
            joinDate: pet.joinDate,
            avatar: pet.avatar,
            notes: pet.notes
          }
        })
        wx.setNavigationBarTitle({ title: '编辑宠物' })
      }
    }
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: e.detail.value })
  },

  onSelectGender(e) {
    const value = e.currentTarget.dataset.value
    this.setData({ 'form.gender': value })
  },

  onPickAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempPath = res.tempFilePaths[0]
        const savedPath = wx.saveFileSync ? wx.saveFileSync(tempPath) : tempPath
        this.setData({ 'form.avatar': savedPath })
      }
    })
  },

  onPickBirthday(e) {
    this.setData({ 'form.birthday': e.detail.value })
  },

  onPickJoinDate(e) {
    this.setData({ 'form.joinDate': e.detail.value })
  },

  onSave() {
    const { form, isEdit, editId } = this.data
    if (!form.name.trim()) {
      wx.showToast({ title: '请输入宠物名字', icon: 'none' })
      return
    }
    if (isEdit) {
      petStore.update(editId, form)
    } else {
      petStore.add(form)
    }
    wx.showToast({ title: isEdit ? '已更新' : '已添加', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 800)
  }
})
```

- [ ] **Step 2: 编写 edit.wxml — 表单模板**

```xml
<!-- pages/pet/edit.wxml -->
<view class="container">
  <!-- Avatar -->
  <view class="avatar-section" bindtap="onPickAvatar">
    <image wx:if="{{form.avatar}}" src="{{form.avatar}}" mode="aspectFill" class="avatar-preview" />
    <view wx:else class="avatar-placeholder">
      <text class="avatar-placeholder-icon">📷</text>
      <text class="avatar-placeholder-text">点击选择头像</text>
    </view>
  </view>

  <!-- Form fields -->
  <view class="form-group">
    <text class="form-label">名字 *</text>
    <input class="form-input" value="{{form.name}}" data-field="name" bindinput="onInput" placeholder="宠物名字" />
  </view>

  <view class="form-group">
    <text class="form-label">类型</text>
    <input class="form-input" value="{{form.type}}" data-field="type" bindinput="onInput" placeholder="如：狗、猫、兔子..." />
  </view>

  <view class="form-group">
    <text class="form-label">品种</text>
    <input class="form-input" value="{{form.breed}}" data-field="breed" bindinput="onInput" placeholder="如：金毛、英短..." />
  </view>

  <view class="form-group">
    <text class="form-label">性别</text>
    <view class="gender-row">
      <view class="gender-option {{form.gender === '公' ? 'active' : ''}}" data-value="公" bindtap="onSelectGender">公</view>
      <view class="gender-option {{form.gender === '母' ? 'active' : ''}}" data-value="母" bindtap="onSelectGender">母</view>
    </view>
  </view>

  <view class="form-group">
    <text class="form-label">生日</text>
    <picker mode="date" value="{{form.birthday}}" bindchange="onPickBirthday">
      <view class="form-input form-picker">{{form.birthday || '选择日期'}}</view>
    </picker>
  </view>

  <view class="form-group">
    <text class="form-label">到家日期</text>
    <picker mode="date" value="{{form.joinDate}}" bindchange="onPickJoinDate">
      <view class="form-input form-picker">{{form.joinDate || '选择日期'}}</view>
    </picker>
  </view>

  <view class="form-group">
    <text class="form-label">备注</text>
    <textarea class="form-textarea" value="{{form.notes}}" data-field="notes" bindinput="onInput" placeholder="性格、习惯等..." />
  </view>

  <button class="save-btn" bindtap="onSave">{{isEdit ? '保存修改' : '添加宠物'}}</button>
</view>
```

- [ ] **Step 3: 编写 edit.wxss — 表单样式**

```css
/* pages/pet/edit.wxss */
.container { padding-bottom: 40px; }

.avatar-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}
.avatar-preview {
  width: 100px; height: 100px; border-radius: 50%;
  background: #e0e0e0;
}
.avatar-placeholder {
  width: 100px; height: 100px; border-radius: 50%;
  background: #f0f0f0; border: 2px dashed #ccc;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
}
.avatar-placeholder-icon { font-size: 28px; }
.avatar-placeholder-text { font-size: 10px; color: #999; margin-top: 4px; }

.form-group { margin-bottom: 18px; }
.form-label { font-size: 13px; color: var(--color-text-light); margin-bottom: 6px; display: block; }
.form-input {
  background: var(--color-white); border-radius: 8px;
  padding: 12px; font-size: 15px; border: 1px solid #eee; width: 100%; box-sizing: border-box;
}
.form-picker { color: var(--color-text); }
.form-textarea {
  background: var(--color-white); border-radius: 8px;
  padding: 12px; font-size: 15px; border: 1px solid #eee; width: 100%;
  box-sizing: border-box; min-height: 80px;
}

.gender-row { display: flex; gap: 12px; }
.gender-option {
  flex: 1; text-align: center; padding: 10px;
  border-radius: 8px; border: 1px solid #eee;
  background: var(--color-white); font-size: 14px;
}
.gender-option.active { background: #f8b500; color: #fff; border-color: #f8b500; font-weight: 600; }

.save-btn {
  margin-top: 24px; background: #333; color: #fff;
  border-radius: var(--radius); padding: 14px;
  font-size: 16px; font-weight: 600; border: none;
}
.save-btn:active { opacity: 0.8; }
```

- [ ] **Step 4: Commit**

```bash
git add pages/pet/edit/
git commit -m "feat: add pet edit form page"
```

---

### Task 9: 宠物详情页 — 档案标签

**Files:**
- Create: `pages/pet/detail.js`
- Create: `pages/pet/detail.wxml`
- Create: `pages/pet/detail.wxss`

- [ ] **Step 1: 编写 detail.js — 4标签页切换逻辑**

```javascript
// pages/pet/detail.js
const petStore = require('../../utils/pet')
const photoStore = require('../../utils/photo')
const recordStore = require('../../utils/record')
const util = require('../../utils/util')

Page({
  data: {
    pet: null,
    activeTab: 'info',
    tabs: [
      { key: 'info', label: '📋 档案' },
      { key: 'photo', label: '📸 照片' },
      { key: 'health', label: '❤️ 健康' },
      { key: 'daily', label: '📝 日常' }
    ],
    // Archive data
    fields: [],
    // Photo data
    photoGroups: [],
    // Health data
    healthRecords: [],
    // Daily data
    dailyRecords: []
  },

  onLoad(options) {
    if (options.id) {
      this.petId = options.id
    }
  },

  onShow() {
    this.loadAll()
  },

  loadAll() {
    const pet = petStore.getById(this.petId)
    if (!pet) {
      wx.showToast({ title: '宠物不存在', icon: 'none' })
      return
    }

    const theme = util.getPetTheme(pet.type)
    const age = util.calculateAge(pet.birthday)

    // Archive fields
    const fields = [
      { label: '类型', value: pet.type || '-' },
      { label: '品种', value: pet.breed || '-' },
      { label: '性别', value: pet.gender || '-' },
      { label: '生日', value: pet.birthday || '-' },
      { label: '年龄', value: age || '-' },
      { label: '到家日期', value: pet.joinDate || '-' },
      { label: '备注', value: pet.notes || '-' }
    ]

    // Photos grouped by month
    const photoGroups = photoStore.getByPetIdGroupedByMonth(pet.id)
    const photoCount = photoStore.getByPetId(pet.id).length

    // Health & Daily records
    const healthRecords = recordStore.getByPetIdAndCategory(pet.id, 'health')
    const dailyRecords = recordStore.getByPetIdAndCategory(pet.id, 'daily')

    this.setData({
      pet: { ...pet, age, theme, photoCount },
      fields,
      photoGroups,
      healthRecords,
      dailyRecords
    })
  },

  onSwitchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })
  },

  onAddRecord(e) {
    const category = e.currentTarget.dataset.category
    wx.navigateTo({ url: `/pages/record/edit?petId=${this.petId}&category=${category}` })
  },

  onTapPhoto(e) {
    const photoId = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/photo/view?photoId=${photoId}&petId=${this.petId}` })
  },

  onLongPressPhoto(e) {
    const photoId = e.currentTarget.dataset.id
    wx.showActionSheet({
      itemList: ['设为封面', '编辑备注', '删除'],
      success: (res) => {
        if (res.tapIndex === 0) {
          photoStore.setCover(photoId, this.petId)
          this.loadAll()
          wx.showToast({ title: '已设为封面', icon: 'success' })
        } else if (res.tapIndex === 1) {
          // Edit note — navigate or inline
          this.editPhotoNote(photoId)
        } else if (res.tapIndex === 2) {
          this.deletePhoto(photoId)
        }
      }
    })
  },

  editPhotoNote(photoId) {
    const photos = photoStore.getByPetId(this.petId)
    const photo = photos.find(p => p.id === photoId)
    wx.showModal({
      title: '编辑备注',
      editable: true,
      placeholderText: '照片备注',
      content: photo ? photo.note : '',
      success: (res) => {
        if (res.confirm && res.content !== undefined) {
          const allPhotos = photoStore.getAll()
          const target = allPhotos.find(p => p.id === photoId)
          if (target) {
            const storage = require('../../utils/storage')
            target.note = res.content
            storage.setAll(storage.KEYS.PHOTOS, allPhotos)
            this.loadAll()
          }
        }
      }
    })
  },

  deletePhoto(photoId) {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这张照片吗？',
      success: (res) => {
        if (res.confirm) {
          photoStore.remove(photoId)
          this.loadAll()
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  onDeleteRecord(e) {
    const recordId = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          recordStore.remove(recordId)
          this.loadAll()
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  onUploadPhoto() {
    wx.navigateTo({ url: `/pages/photo/upload?petId=${this.petId}` })
  }
})
```

- [ ] **Step 2: 编写 detail.wxml — 详情页模板**

```xml
<!-- pages/pet/detail.wxml -->
<view class="container" wx:if="{{pet}}">
  <!-- Pet header card -->
  <view class="detail-header" style="background:{{pet.theme.gradient}}">
    <view class="detail-avatar">
      <image wx:if="{{pet.avatar}}" src="{{pet.avatar}}" mode="aspectFill" class="detail-avatar-img" />
      <text wx:else class="detail-avatar-emoji">{{pet.type === '猫' ? '🐱' : (pet.type === '狗' ? '🐕' : '🐾')}}</text>
    </view>
    <text class="detail-name">{{pet.name}}</text>
    <text class="detail-desc">{{pet.breed}} · {{pet.gender}} · {{pet.age}}</text>
  </view>

  <!-- Tab bar -->
  <view class="tab-bar">
    <view wx:for="{{tabs}}" wx:key="key"
      class="tab-item {{activeTab === item.key ? 'tab-active' : ''}}"
      data-tab="{{item.key}}" bindtap="onSwitchTab">
      {{item.label}}
    </view>
  </view>

  <!-- Tab: 档案 -->
  <view wx:if="{{activeTab === 'info'}}" class="tab-content">
    <view class="info-list">
      <view wx:for="{{fields}}" wx:key="label" class="info-row">
        <text class="info-label">{{item.label}}</text>
        <text class="info-value">{{item.value}}</text>
      </view>
    </view>
    <view class="tab-action" bindtap="onEditPet">
      <text>✏️ 编辑档案</text>
    </view>
  </view>

  <!-- Tab: 照片 -->
  <view wx:if="{{activeTab === 'photo'}}" class="tab-content">
    <view class="photo-header">
      <text class="photo-count">共 {{pet.photoCount || 0}} 张</text>
      <view class="upload-btn" bindtap="onUploadPhoto">+ 上传照片</view>
    </view>
    <view wx:if="{{photoGroups.length === 0}}" class="empty-small">
      <text>还没有照片，点击上传吧</text>
    </view>
    <view wx:for="{{photoGroups}}" wx:key="month" class="photo-month">
      <text class="month-title">{{item.month}}</text>
      <view class="photo-grid">
        <view wx:for="{{item.photos}}" wx:key="id" wx:for-item="photo"
          class="photo-cell" data-id="{{photo.id}}"
          bindtap="onTapPhoto" bindlongpress="onLongPressPhoto">
          <image src="{{photo.path}}" mode="aspectFill" class="photo-img" />
          <view wx:if="{{photo.isCover}}" class="cover-badge">封面</view>
        </view>
      </view>
    </view>
    <!-- Growth comparison hint -->
    <view wx:if="{{photoGroups.length > 0}}" class="growth-hint">
      💡 长按两张照片可生成<text class="hint-link">成长对比图</text>
    </view>
  </view>

  <!-- Tab: 健康 -->
  <view wx:if="{{activeTab === 'health'}}" class="tab-content">
    <view class="record-header">
      <text class="record-count">{{healthRecords.length}} 条记录</text>
      <view class="add-record-btn" data-category="health" bindtap="onAddRecord">+ 添加</view>
    </view>
    <view wx:if="{{healthRecords.length === 0}}" class="empty-small">
      <text>还没有健康记录</text>
    </view>
    <view wx:for="{{healthRecords}}" wx:key="id" class="record-card">
      <view class="record-left">
        <text class="record-type">
          {{item.type === 'vaccine' ? '💉' : (item.type === 'deworming' ? '🐛' : (item.type === 'weight' ? '⚖️' : (item.type === 'medical' ? '🏥' : '📋')))}}
        </text>
      </view>
      <view class="record-body">
        <text class="record-title">{{item.title}}</text>
        <text class="record-date">{{item.date}}</text>
        <text wx:if="{{item.detail}}" class="record-detail">{{item.detail}}</text>
        <text wx:if="{{item.nextDate}}" class="record-next">📅 下次: {{item.nextDate}}</text>
      </view>
      <view class="record-delete" data-id="{{item.id}}" bindtap="onDeleteRecord">×</view>
    </view>
  </view>

  <!-- Tab: 日常 -->
  <view wx:if="{{activeTab === 'daily'}}" class="tab-content">
    <view class="record-header">
      <text class="record-count">{{dailyRecords.length}} 条记录</text>
      <view class="add-record-btn" data-category="daily" bindtap="onAddRecord">+ 添加</view>
    </view>
    <view wx:if="{{dailyRecords.length === 0}}" class="empty-small">
      <text>还没有日常记录</text>
    </view>
    <view wx:for="{{dailyRecords}}" wx:key="id" class="record-card">
      <view class="record-left">
        <text class="record-type">
          {{item.type === 'feeding' ? '🍖' : (item.type === 'activity' ? '🏃' : (item.type === 'expense' ? '💰' : '📝'))}}
        </text>
      </view>
      <view class="record-body">
        <text class="record-title">{{item.title}}</text>
        <text class="record-date">{{item.date}}</text>
        <text wx:if="{{item.detail}}" class="record-detail">{{item.detail}}</text>
        <text wx:if="{{item.amount}}" class="record-amount">¥{{item.amount}}</text>
      </view>
      <view class="record-delete" data-id="{{item.id}}" bindtap="onDeleteRecord">×</view>
    </view>
  </view>
</view>
```

- [ ] **Step 3: 编写 detail.wxss — 详情页样式**

```css
/* pages/pet/detail.wxss */
.container { padding: 0; }

.detail-header {
  padding: 24px 16px;
  text-align: center;
  border-radius: 0 0 20px 20px;
}
.detail-avatar {
  width: 72px; height: 72px; border-radius: 50%;
  background: var(--color-white); margin: 0 auto 10px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 3px 12px rgba(0,0,0,0.1);
}
.detail-avatar-img { width: 72px; height: 72px; border-radius: 50%; }
.detail-avatar-emoji { font-size: 36px; }
.detail-name { font-size: 22px; font-weight: 700; display: block; }
.detail-desc { font-size: 12px; color: #666; margin-top: 4px; display: block; }

/* Tab bar */
.tab-bar {
  display: flex; background: var(--color-white);
  margin: 12px 16px; border-radius: 10px; padding: 4px;
}
.tab-item { flex: 1; text-align: center; padding: 10px 0; font-size: 13px; color: var(--color-text-light); border-radius: 8px; }
.tab-item.tab-active { background: #333; color: #fff; font-weight: 600; }

.tab-content { padding: 0 16px 40px; }

/* Archive tab */
.info-list { background: var(--color-white); border-radius: var(--radius); overflow: hidden; }
.info-row { display: flex; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #f5f5f5; font-size: 14px; }
.info-row:last-child { border-bottom: none; }
.info-label { color: var(--color-text-light); }
.info-value { color: var(--color-text); text-align: right; max-width: 60%; }
.tab-action {
  margin-top: 16px; text-align: center; font-size: 14px;
  color: #f8b500; padding: 12px; background: var(--color-white); border-radius: var(--radius);
}

/* Photo tab */
.photo-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.photo-count { font-size: 13px; color: var(--color-text-light); }
.upload-btn { font-size: 13px; background: #333; color: #fff; padding: 6px 14px; border-radius: 20px; }
.photo-month { margin-bottom: 16px; }
.month-title { font-size: 14px; font-weight: 600; margin-bottom: 8px; display: block; }
.photo-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px; }
.photo-cell { aspect-ratio: 1; border-radius: 6px; overflow: hidden; position: relative; }
.photo-img { width: 100%; height: 100%; }
.cover-badge {
  position: absolute; top: 4px; left: 4px;
  background: rgba(0,0,0,0.5); color: #fff;
  font-size: 10px; padding: 1px 6px; border-radius: 4px;
}
.growth-hint {
  margin-top: 16px; padding: 14px; background: #fffbe6;
  border-radius: 10px; font-size: 13px; color: #666;
  border: 1px solid #ffe082;
}
.hint-link { color: #f8b500; font-weight: 600; }

/* Health & Daily tabs */
.record-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.record-count { font-size: 13px; color: var(--color-text-light); }
.add-record-btn { font-size: 13px; background: #333; color: #fff; padding: 6px 14px; border-radius: 20px; }
.record-card {
  display: flex; align-items: flex-start; gap: 10px;
  background: var(--color-white); border-radius: var(--radius);
  padding: 14px; margin-bottom: 10px;
}
.record-left { padding-top: 2px; }
.record-type { font-size: 20px; }
.record-body { flex: 1; }
.record-title { font-size: 15px; font-weight: 600; display: block; }
.record-date { font-size: 12px; color: var(--color-text-light); margin-top: 2px; display: block; }
.record-detail { font-size: 13px; color: #555; margin-top: 4px; display: block; }
.record-next { font-size: 12px; color: #f8b500; margin-top: 4px; display: block; }
.record-amount { font-size: 14px; color: #ff6b6b; font-weight: 600; margin-top: 4px; display: block; }
.record-delete { color: #ccc; font-size: 20px; padding: 0 4px; }

.empty-small { text-align: center; padding: 40px 0; color: var(--color-text-light); font-size: 14px; }
```

- [ ] **Step 4: 在 detail.js 中添加编辑跳转方法**

在 `detail.js` 的 `Page()` 对象中添加：

```javascript
onEditPet() {
  wx.navigateTo({ url: `/pages/pet/edit?id=${this.petId}` })
}
```

- [ ] **Step 5: 更新 detail.json — 允许页面滚动**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "宠物详情"
}
```

- [ ] **Step 6: Commit**

```bash
git add pages/pet/detail/
git commit -m "feat: add pet detail page with 4-tab layout"
```

---

### Task 10: 照片上传页

**Files:**
- Create: `pages/photo/upload.js`
- Create: `pages/photo/upload.wxml`
- Create: `pages/photo/upload.wxss`

- [ ] **Step 1: 编写 upload.js**

```javascript
// pages/photo/upload.js
const photoStore = require('../../utils/photo')

Page({
  data: {
    petId: '',
    imagePath: '',
    note: '',
    takenDate: ''
  },

  onLoad(options) {
    this.setData({
      petId: options.petId || '',
      takenDate: this.getToday()
    })
  },

  getToday() {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  },

  onChooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ imagePath: res.tempFilePaths[0] })
      }
    })
  },

  onInputNote(e) {
    this.setData({ note: e.detail.value })
  },

  onPickDate(e) {
    this.setData({ takenDate: e.detail.value })
  },

  onSave() {
    const { petId, imagePath, note, takenDate } = this.data
    if (!imagePath) {
      wx.showToast({ title: '请先选择照片', icon: 'none' })
      return
    }
    // 保存到本地文件系统
    let savedPath = imagePath
    try {
      savedPath = wx.saveFileSync ? wx.saveFileSync(imagePath) : imagePath
    } catch (e) {
      console.warn('saveFileSync not available, using temp path')
    }
    photoStore.add({ petId, note, takenDate }, savedPath)
    wx.showToast({ title: '照片已保存', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 800)
  }
})
```

- [ ] **Step 2: 编写 upload.wxml**

```xml
<!-- pages/photo/upload.wxml -->
<view class="container">
  <view class="image-picker" bindtap="onChooseImage">
    <image wx:if="{{imagePath}}" src="{{imagePath}}" mode="aspectFill" class="picked-image" />
    <view wx:else class="picker-placeholder">
      <text class="picker-icon">📷</text>
      <text class="picker-text">点击选择照片或拍照</text>
    </view>
  </view>

  <view class="form-group">
    <text class="form-label">备注</text>
    <input class="form-input" value="{{note}}" bindinput="onInputNote" placeholder="给照片加个备注..." />
  </view>

  <view class="form-group">
    <text class="form-label">拍摄日期</text>
    <picker mode="date" value="{{takenDate}}" bindchange="onPickDate">
      <view class="form-input">{{takenDate || '选择日期'}}</view>
    </picker>
  </view>

  <button class="save-btn" bindtap="onSave">保存照片</button>
</view>
```

- [ ] **Step 3: 编写 upload.wxss**

```css
/* pages/photo/upload.wxss */
.image-picker {
  width: 100%; aspect-ratio: 1;
  border-radius: var(--radius); overflow: hidden;
  background: #f0f0f0; margin-bottom: 20px;
  display: flex; align-items: center; justify-content: center;
}
.picked-image { width: 100%; height: 100%; }
.picker-placeholder {
  display: flex; flex-direction: column; align-items: center; color: #999;
}
.picker-icon { font-size: 48px; margin-bottom: 8px; }
.picker-text { font-size: 14px; }

.form-group { margin-bottom: 18px; }
.form-label { font-size: 13px; color: var(--color-text-light); margin-bottom: 6px; display: block; }
.form-input {
  background: var(--color-white); border-radius: 8px;
  padding: 12px; font-size: 15px; border: 1px solid #eee; width: 100%; box-sizing: border-box;
}
.save-btn {
  margin-top: 24px; background: #333; color: #fff;
  border-radius: var(--radius); padding: 14px; font-size: 16px; font-weight: 600; border: none;
}
```

- [ ] **Step 4: Commit**

```bash
git add pages/photo/upload/
git commit -m "feat: add photo upload page"
```

---

### Task 11: 照片浏览页

**Files:**
- Create: `pages/photo/view.js`
- Create: `pages/photo/view.wxml`
- Create: `pages/photo/view.wxss`

- [ ] **Step 1: 编写 view.js**

```javascript
// pages/photo/view.js
const photoStore = require('../../utils/photo')

Page({
  data: {
    photo: null,
    petId: '',
    allPhotos: [],
    currentIndex: 0
  },

  onLoad(options) {
    const petId = options.petId || ''
    const photoId = options.photoId || ''
    const allPhotos = photoStore.getByPetId(petId)
    const currentIndex = allPhotos.findIndex(p => p.id === photoId)
    this.setData({
      petId,
      allPhotos,
      currentIndex: currentIndex >= 0 ? currentIndex : 0,
      photo: allPhotos[currentIndex] || null
    })
  },

  onSwiperChange(e) {
    const index = e.detail.current
    this.setData({
      currentIndex: index,
      photo: this.data.allPhotos[index]
    })
  }
})
```

- [ ] **Step 2: 编写 view.wxml**

```xml
<!-- pages/photo/view.wxml -->
<view class="viewer" wx:if="{{photo}}">
  <swiper current="{{currentIndex}}" bindchange="onSwiperChange" class="swiper">
    <swiper-item wx:for="{{allPhotos}}" wx:key="id">
      <image src="{{item.path}}" mode="aspectFit" class="viewer-image" />
    </swiper-item>
  </swiper>

  <view class="viewer-footer">
    <text class="viewer-count">{{currentIndex + 1}} / {{allPhotos.length}}</text>
    <text wx:if="{{photo.note}}" class="viewer-note">{{photo.note}}</text>
    <text class="viewer-date">{{photo.takenDate}}</text>
  </view>
</view>
```

- [ ] **Step 3: 编写 view.wxss**

```css
/* pages/photo/view.wxss */
page { background: #000; }
.viewer { width: 100vw; height: 100vh; position: relative; }
.swiper { width: 100%; height: calc(100vh - 80px); }
.viewer-image { width: 100%; height: 100%; }
.viewer-footer {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 16px; text-align: center; color: #fff;
  background: linear-gradient(transparent, rgba(0,0,0,0.5));
}
.viewer-count { font-size: 14px; display: block; }
.viewer-note { font-size: 15px; margin-top: 8px; display: block; }
.viewer-date { font-size: 12px; color: #aaa; margin-top: 4px; display: block; }
```

- [ ] **Step 4: Commit**

```bash
git add pages/photo/view/
git commit -m "feat: add photo viewer with swipe navigation"
```

---

### Task 12: 记录编辑页 — 健康/日常共用

**Files:**
- Create: `pages/record/edit.js`
- Create: `pages/record/edit.wxml`
- Create: `pages/record/edit.wxss`

- [ ] **Step 1: 编写 edit.js**

```javascript
// pages/record/edit.js
const recordStore = require('../../utils/record')

Page({
  data: {
    petId: '',
    category: 'health', // 'health' or 'daily'
    form: {
      type: 'other',
      title: '',
      date: '',
      detail: '',
      nextDate: '',
      amount: ''
    },
    // Health type options
    healthTypes: [
      { value: 'vaccine', label: '💉 疫苗' },
      { value: 'deworming', label: '🐛 驱虫' },
      { value: 'weight', label: '⚖️ 体重' },
      { value: 'medical', label: '🏥 就诊' },
      { value: 'other', label: '📋 其他' }
    ],
    // Daily type options
    dailyTypes: [
      { value: 'feeding', label: '🍖 饮食' },
      { value: 'activity', label: '🏃 活动' },
      { value: 'expense', label: '💰 花费' },
      { value: 'note', label: '📝 备注' }
    ]
  },

  onLoad(options) {
    const category = options.category || 'health'
    const petId = options.petId || ''
    const today = this.getToday()
    this.setData({
      petId,
      category,
      'form.date': today
    })
    wx.setNavigationBarTitle({
      title: category === 'health' ? '添加健康记录' : '添加日常记录'
    })
  },

  getToday() {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  },

  onSelectType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ 'form.type': type })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: e.detail.value })
  },

  onPickDate(e) {
    this.setData({ 'form.date': e.detail.value })
  },

  onPickNextDate(e) {
    this.setData({ 'form.nextDate': e.detail.value })
  },

  onSave() {
    const { petId, category, form } = this.data
    if (!form.title.trim()) {
      wx.showToast({ title: '请输入标题', icon: 'none' })
      return
    }
    recordStore.add({
      petId,
      type: form.type,
      title: form.title.trim(),
      date: form.date,
      detail: form.detail,
      nextDate: category === 'health' ? form.nextDate : '',
      amount: form.type === 'expense' ? parseFloat(form.amount) || 0 : null
    })
    wx.showToast({ title: '已添加', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 800)
  }
})
```

- [ ] **Step 2: 编写 edit.wxml**

```xml
<!-- pages/record/edit.wxml -->
<view class="container">
  <!-- Type selector -->
  <view class="form-group">
    <text class="form-label">类型</text>
    <view class="type-grid">
      <block wx:if="{{category === 'health'}}">
        <view wx:for="{{healthTypes}}" wx:key="value"
          class="type-item {{form.type === item.value ? 'type-active' : ''}}"
          data-type="{{item.value}}" bindtap="onSelectType">
          {{item.label}}
        </view>
      </block>
      <block wx:else>
        <view wx:for="{{dailyTypes}}" wx:key="value"
          class="type-item {{form.type === item.value ? 'type-active' : ''}}"
          data-type="{{item.value}}" bindtap="onSelectType">
          {{item.label}}
        </view>
      </block>
    </view>
  </view>

  <view class="form-group">
    <text class="form-label">标题 *</text>
    <input class="form-input" value="{{form.title}}" data-field="title" bindinput="onInput" placeholder="记录标题" />
  </view>

  <view class="form-group">
    <text class="form-label">日期</text>
    <picker mode="date" value="{{form.date}}" bindchange="onPickDate">
      <view class="form-input">{{form.date || '选择日期'}}</view>
    </picker>
  </view>

  <view class="form-group">
    <text class="form-label">详情</text>
    <textarea class="form-textarea" value="{{form.detail}}" data-field="detail" bindinput="onInput" placeholder="详细描述..." />
  </view>

  <view wx:if="{{category === 'health'}}" class="form-group">
    <text class="form-label">下次提醒日期（可选）</text>
    <picker mode="date" value="{{form.nextDate}}" bindchange="onPickNextDate">
      <view class="form-input">{{form.nextDate || '选择日期'}}</view>
    </picker>
  </view>

  <view wx:if="{{form.type === 'expense'}}" class="form-group">
    <text class="form-label">金额</text>
    <input class="form-input" type="digit" value="{{form.amount}}" data-field="amount" bindinput="onInput" placeholder="0.00" />
  </view>

  <button class="save-btn" bindtap="onSave">保存记录</button>
</view>
```

- [ ] **Step 3: 编写 edit.wxss**

```css
/* pages/record/edit.wxss */
.container { padding-bottom: 40px; }

.form-group { margin-bottom: 18px; }
.form-label { font-size: 13px; color: var(--color-text-light); margin-bottom: 6px; display: block; }
.form-input {
  background: var(--color-white); border-radius: 8px;
  padding: 12px; font-size: 15px; border: 1px solid #eee; width: 100%; box-sizing: border-box;
}
.form-textarea {
  background: var(--color-white); border-radius: 8px;
  padding: 12px; font-size: 15px; border: 1px solid #eee; width: 100%;
  box-sizing: border-box; min-height: 80px;
}

.type-grid { display: flex; flex-wrap: wrap; gap: 8px; }
.type-item {
  padding: 8px 14px; border-radius: 20px;
  background: var(--color-white); border: 1px solid #eee; font-size: 13px;
}
.type-item.type-active {
  background: #333; color: #fff; border-color: #333;
}

.save-btn {
  margin-top: 24px; background: #333; color: #fff;
  border-radius: var(--radius); padding: 14px; font-size: 16px; font-weight: 600; border: none;
}
```

- [ ] **Step 4: Commit**

```bash
git add pages/record/edit/
git commit -m "feat: add health/daily record edit page"
```

---

### Task 13: 相册汇总页 — Tab 2

**Files:**
- Create: `pages/album/index.js`
- Create: `pages/album/index.wxml`
- Create: `pages/album/index.wxss`

- [ ] **Step 1: 编写 album/index.js**

```javascript
// pages/album/index.js
const photoStore = require('../../utils/photo')
const petStore = require('../../utils/pet')
const util = require('../../utils/util')

Page({
  data: {
    pets: [],
    allPhotos: [],
    filterPetId: '', // '' means all
    photoGrid: []
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const pets = petStore.getAll()
    const allPhotos = photoStore.getAll()
    this.setData({ pets, allPhotos })
    this.applyFilter()
  },

  onFilter(e) {
    const petId = e.currentTarget.dataset.id || ''
    this.setData({ filterPetId: petId })
    this.applyFilter()
  },

  applyFilter() {
    const { allPhotos, filterPetId } = this.data
    const filtered = filterPetId
      ? allPhotos.filter(p => p.petId === filterPetId)
      : allPhotos
    this.setData({ photoGrid: filtered })
  },

  onTapPhoto(e) {
    const photoId = e.currentTarget.dataset.id
    const petId = e.currentTarget.dataset.petid
    wx.navigateTo({ url: `/pages/photo/view?photoId=${photoId}&petId=${petId}` })
  }
})
```

- [ ] **Step 2: 编写 album/index.wxml**

```xml
<!-- pages/album/index.wxml -->
<view class="container">
  <view class="album-header">
    <text class="album-title">📸 相册</text>
  </view>

  <!-- Pet filter -->
  <scroll-view scroll-x class="filter-bar">
    <view class="filter-item {{filterPetId === '' ? 'filter-active' : ''}}" data-id="" bindtap="onFilter">全部</view>
    <view wx:for="{{pets}}" wx:key="id"
      class="filter-item {{filterPetId === item.id ? 'filter-active' : ''}}"
      data-id="{{item.id}}" bindtap="onFilter">
      {{item.type === '猫' ? '🐱' : (item.type === '狗' ? '🐕' : '🐾')}} {{item.name}}
    </view>
  </scroll-view>

  <view wx:if="{{photoGrid.length === 0}}" class="empty">
    <text class="empty-icon">📸</text>
    <text class="empty-text">还没有照片</text>
    <text class="empty-hint">在宠物详情页中上传照片吧</text>
  </view>

  <view class="photo-grid-large">
    <view wx:for="{{photoGrid}}" wx:key="id"
      class="photo-cell" data-id="{{item.id}}" data-petid="{{item.petId}}" bindtap="onTapPhoto">
      <image src="{{item.path}}" mode="aspectFill" class="photo-img" />
    </view>
  </view>
</view>
```

- [ ] **Step 3: 编写 album/index.wxss**

```css
/* pages/album/index.wxss */
.album-header { margin-bottom: 16px; }
.album-title { font-size: 22px; font-weight: 700; }

.filter-bar { display: flex; gap: 8px; margin-bottom: 16px; white-space: nowrap; }
.filter-item {
  display: inline-block; padding: 6px 14px; border-radius: 20px;
  background: var(--color-white); font-size: 13px; border: 1px solid #eee;
}
.filter-item.filter-active { background: #333; color: #fff; border-color: #333; }

.photo-grid-large { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px; }
.photo-cell { aspect-ratio: 1; border-radius: 6px; overflow: hidden; }
.photo-img { width: 100%; height: 100%; }

.empty {
  display: flex; flex-direction: column; align-items: center; padding: 80px 0;
}
.empty-icon { font-size: 64px; margin-bottom: 16px; opacity: 0.5; }
.empty-text { font-size: 16px; color: var(--color-text-light); margin-bottom: 8px; }
.empty-hint { font-size: 13px; color: #bbb; }
```

- [ ] **Step 4: Commit**

```bash
git add pages/album/
git commit -m "feat: add album gallery page with pet filter"
```

---

### Task 14: 我的页面 — Tab 3

**Files:**
- Create: `pages/mine/index.js`
- Create: `pages/mine/index.wxml`
- Create: `pages/mine/index.wxss`

- [ ] **Step 1: 编写 mine/index.js**

```javascript
// pages/mine/index.js
const storage = require('../../utils/storage')
const petStore = require('../../utils/pet')
const photoStore = require('../../utils/photo')
const recordStore = require('../../utils/record')

Page({
  data: {
    petCount: 0,
    photoCount: 0,
    recordCount: 0
  },

  onShow() {
    this.setData({
      petCount: petStore.getAll().length,
      photoCount: photoStore.getAll().length,
      recordCount: recordStore.getAll().length
    })
  },

  onExport() {
    const json = storage.exportAll()
    wx.setClipboardData({
      data: json,
      success: () => {
        wx.showModal({
          title: '导出成功',
          content: '数据已复制到剪贴板，请粘贴到安全的地方保存。',
          showCancel: false
        })
      }
    })
  },

  onImport() {
    wx.showModal({
      title: '导入数据',
      content: '将从剪贴板读取 JSON 数据并覆盖当前所有数据，确定继续？',
      success: (res) => {
        if (res.confirm) {
          wx.getClipboardData({
            success: (res) => {
              const success = storage.importAll(res.data)
              if (success) {
                wx.showToast({ title: '导入成功', icon: 'success' })
                this.onShow()
              } else {
                wx.showToast({ title: '数据格式错误', icon: 'none' })
              }
            },
            fail: () => {
              wx.showToast({ title: '读取剪贴板失败', icon: 'none' })
            }
          })
        }
      }
    })
  },

  onClearAll() {
    wx.showModal({
      title: '危险操作',
      content: '确定要删除所有宠物、照片和记录吗？此操作不可撤销！',
      success: (res) => {
        if (res.confirm) {
          storage.setAll(storage.KEYS.PETS, [])
          storage.setAll(storage.KEYS.PHOTOS, [])
          storage.setAll(storage.KEYS.RECORDS, [])
          wx.showToast({ title: '已清除', icon: 'success' })
          this.onShow()
        }
      }
    })
  }
})
```

- [ ] **Step 2: 编写 mine/index.wxml**

```xml
<!-- pages/mine/index.wxml -->
<view class="container">
  <view class="mine-header">
    <text class="mine-title">👤 我的</text>
    <text class="mine-subtitle">宠物档案</text>
  </view>

  <!-- Stats -->
  <view class="stats-row">
    <view class="stat-item">
      <text class="stat-value">{{petCount}}</text>
      <text class="stat-label">宠物</text>
    </view>
    <view class="stat-item">
      <text class="stat-value">{{photoCount}}</text>
      <text class="stat-label">照片</text>
    </view>
    <view class="stat-item">
      <text class="stat-value">{{recordCount}}</text>
      <text class="stat-label">记录</text>
    </view>
  </view>

  <!-- Actions -->
  <view class="menu-list">
    <view class="menu-item" bindtap="onExport">
      <text class="menu-icon">📤</text>
      <text class="menu-label">导出数据</text>
      <text class="menu-hint">复制到剪贴板</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item" bindtap="onImport">
      <text class="menu-icon">📥</text>
      <text class="menu-label">导入数据</text>
      <text class="menu-hint">从剪贴板恢复</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-divider"></view>
    <view class="menu-item menu-item-danger" bindtap="onClearAll">
      <text class="menu-icon">🗑️</text>
      <text class="menu-label menu-label-danger">清除所有数据</text>
      <text class="menu-hint">不可恢复</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>
</view>
```

- [ ] **Step 3: 编写 mine/index.wxss**

```css
/* pages/mine/index.wxss */
.mine-header { margin-bottom: 24px; }
.mine-title { font-size: 22px; font-weight: 700; display: block; }
.mine-subtitle { font-size: 13px; color: var(--color-text-light); margin-top: 4px; display: block; }

.stats-row { display: flex; background: var(--color-white); border-radius: var(--radius); padding: 20px; margin-bottom: 20px; }
.stat-item { flex: 1; text-align: center; }
.stat-value { font-size: 28px; font-weight: 700; display: block; }
.stat-label { font-size: 12px; color: var(--color-text-light); margin-top: 4px; display: block; }

.menu-list { background: var(--color-white); border-radius: var(--radius); overflow: hidden; }
.menu-item {
  display: flex; align-items: center; gap: 12px;
  padding: 16px; border-bottom: 1px solid #f5f5f5;
}
.menu-item:last-child { border-bottom: none; }
.menu-icon { font-size: 20px; }
.menu-label { font-size: 15px; flex: 1; }
.menu-label-danger { color: var(--color-danger); }
.menu-hint { font-size: 12px; color: #ccc; }
.menu-arrow { color: #ccc; font-size: 18px; }
.menu-divider { height: 8px; background: var(--color-bg); }
```

- [ ] **Step 4: Commit**

```bash
git add pages/mine/
git commit -m "feat: add settings page with data export/import"
```

---

### Task 15: Tab 图标

**Files:**
- Create: `images/tab-pet.png`
- Create: `images/tab-pet-active.png`
- Create: `images/tab-album.png`
- Create: `images/tab-album-active.png`
- Create: `images/tab-mine.png`
- Create: `images/tab-mine-active.png`

- [ ] **Step 1: 生成 Tab 图标**

由于图标需要实际 PNG 文件，先用 emoji 文字替代方案。更新 `app.json` 的 tabBar 配置，移除 iconPath 依赖，改用纯文字 Tab：

更新 `app.json` 中 tabBar 部分：

```json
"tabBar": {
  "color": "#999999",
  "selectedColor": "#f8b500",
  "backgroundColor": "#ffffff",
  "borderStyle": "black",
  "list": [
    {
      "pagePath": "pages/index/index",
      "text": "🐾 宠物"
    },
    {
      "pagePath": "pages/album/index",
      "text": "📸 相册"
    },
    {
      "pagePath": "pages/mine/index",
      "text": "👤 我的"
    }
  ]
}
```

- [ ] **Step 2: 更新 app.json 确认 Tab 编译正确**

在微信开发者工具中确认 Tab 栏文字显示正常。

- [ ] **Step 3: Commit**

```bash
git add app.json
git commit -m "feat: configure tab bar with emoji text labels"
```

---

### Task 16: 端到端验证与收尾

- [ ] **Step 1: 完整功能验证**

在微信开发者工具中按以下流程验证：

1. **添加宠物**: Tab1 → 点击"+ 添加新宠物" → 填写表单 → 保存 → 卡片出现在列表中
2. **编辑宠物**: 长按卡片 → 编辑 → 修改信息 → 保存
3. **上传照片**: 进入宠物详情 → 照片标签 → 上传照片 → 选择相册/拍照 → 保存 → 照片出现在网格中
4. **照片浏览**: 点击照片 → 大图浏览 → 左右滑动
5. **封面设置**: 长按照片 → 设为封面
6. **添加健康记录**: 健康标签 → 添加 → 选择类型 → 填写 → 保存
7. **添加日常记录**: 日常标签 → 添加 → 选择类型 → 填写 → 保存
8. **相册汇总**: Tab2 → 按宠物筛选 → 查看所有照片
9. **数据导出**: Tab3 → 导出数据 → 确认剪贴板有 JSON
10. **数据导入**: 复制导出的 JSON → 导入
11. **删除宠物**: 长按宠物卡片 → 删除 → 确认清理

- [ ] **Step 2: 修复发现的问题**

根据验证结果修复任何错误。

- [ ] **Step 3: 最终 Commit**

```bash
git add -A
git commit -m "feat: complete pet archive mini program v1.0"
```
