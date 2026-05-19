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
