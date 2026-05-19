App({
  onLaunch() {
    const pets = wx.getStorageSync('pets')
    if (!pets) wx.setStorageSync('pets', [])
    const photos = wx.getStorageSync('photos')
    if (!photos) wx.setStorageSync('photos', [])
    const records = wx.getStorageSync('records')
    if (!records) wx.setStorageSync('records', [])
  }
})
