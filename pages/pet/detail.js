// pages/pet/detail.js
const petStore = require('../../utils/pet')
const photoStore = require('../../utils/photo')
const recordStore = require('../../utils/record')
const storage = require('../../utils/storage')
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
    fields: [],
    photoGroups: [],
    healthRecords: [],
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

    const fields = [
      { label: '类型', value: pet.type || '-' },
      { label: '品种', value: pet.breed || '-' },
      { label: '性别', value: pet.gender || '-' },
      { label: '生日', value: pet.birthday || '-' },
      { label: '年龄', value: age || '-' },
      { label: '到家日期', value: pet.joinDate || '-' },
      { label: '备注', value: pet.notes || '-' }
    ]

    const photoGroups = photoStore.getByPetIdGroupedByMonth(pet.id)
    const photoCount = photoStore.getByPetId(pet.id).length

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

  onEditPet() {
    wx.navigateTo({ url: `/pages/pet/edit?id=${this.petId}` })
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
      itemList: ['编辑备注', '删除'],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.editPhotoNote(photoId)
        } else if (res.tapIndex === 1) {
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
          photoStore.updateNote(photoId, res.content)
          this.loadAll()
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
