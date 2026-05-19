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
