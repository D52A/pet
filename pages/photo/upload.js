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
