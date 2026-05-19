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
    takenDate: data.takenDate || util.formatDate(new Date()),
    createdAt: now
  }
  return storage.add(KEY, photo)
}

function remove(id) {
  return storage.remove(KEY, id)
}

/**
 * 更新照片备注
 */
function updateNote(id, note) {
  const list = getAll()
  const target = list.find(p => p.id === id)
  if (target) {
    target.note = note
    storage.setAll(KEY, list)
  }
  return target
}

module.exports = {
  getAll,
  getByPetId,
  getByPetIdGroupedByMonth,
  add,
  remove,
  updateNote
}
