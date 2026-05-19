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
