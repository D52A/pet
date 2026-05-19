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
