// pages/photo/view.js
const photoStore = require('../../utils/photo')

Page({
  data: {
    photo: null,
    petId: '',
    allPhotos: [],
    currentIndex: 0
  },

  onLoad(options) {
    const petId = options.petId || ''
    const photoId = options.photoId || ''
    const allPhotos = photoStore.getByPetId(petId)
    const currentIndex = allPhotos.findIndex(p => p.id === photoId)
    this.setData({
      petId,
      allPhotos,
      currentIndex: currentIndex >= 0 ? currentIndex : 0,
      photo: allPhotos[currentIndex] || null
    })
  },

  onSwiperChange(e) {
    const index = e.detail.current
    this.setData({
      currentIndex: index,
      photo: this.data.allPhotos[index]
    })
  }
})
