// pages/record/edit.js
const recordStore = require('../../utils/record')

Page({
  data: {
    petId: '',
    category: 'health',
    form: {
      type: 'other',
      title: '',
      date: '',
      detail: '',
      nextDate: '',
      amount: ''
    },
    healthTypes: [
      { value: 'vaccine', label: '💉 疫苗' },
      { value: 'deworming', label: '🐛 驱虫' },
      { value: 'weight', label: '⚖️ 体重' },
      { value: 'medical', label: '🏥 就诊' },
      { value: 'other', label: '📋 其他' }
    ],
    dailyTypes: [
      { value: 'feeding', label: '🍖 饮食' },
      { value: 'activity', label: '🏃 活动' },
      { value: 'expense', label: '💰 花费' },
      { value: 'note', label: '📝 备注' }
    ]
  },

  onLoad(options) {
    const category = options.category || 'health'
    const petId = options.petId || ''
    const today = this.getToday()
    this.setData({
      petId,
      category,
      'form.date': today
    })
    wx.setNavigationBarTitle({
      title: category === 'health' ? '添加健康记录' : '添加日常记录'
    })
  },

  getToday() {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  },

  onSelectType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ 'form.type': type })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: e.detail.value })
  },

  onPickDate(e) {
    this.setData({ 'form.date': e.detail.value })
  },

  onPickNextDate(e) {
    this.setData({ 'form.nextDate': e.detail.value })
  },

  onSave() {
    const { petId, category, form } = this.data
    if (!form.title.trim()) {
      wx.showToast({ title: '请输入标题', icon: 'none' })
      return
    }
    recordStore.add({
      petId,
      type: form.type,
      title: form.title.trim(),
      date: form.date,
      detail: form.detail,
      nextDate: category === 'health' ? form.nextDate : '',
      amount: form.type === 'expense' ? parseFloat(form.amount) || 0 : null
    })
    wx.showToast({ title: '已添加', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 800)
  }
})
