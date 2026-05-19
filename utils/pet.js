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
