// pages/album/index.js
const photoStore = require('../../utils/photo')
const petStore = require('../../utils/pet')
const util = require('../../utils/util')

Page({
  data: {
    pets: [],
    allPhotos: [],
    filterPetId: '',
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
