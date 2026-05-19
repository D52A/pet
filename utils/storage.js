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
