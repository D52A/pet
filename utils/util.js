// utils/util.js
// 通用工具函数

/**
 * 生成简易唯一 ID
 */
function generateId() {
  return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
}

/**
 * 格式化日期为 YYYY-MM-DD
 */
function formatDate(date) {
  if (!date) return ''
  const d = date instanceof Date ? date : new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 格式化日期为 YYYY年M月
 */
function formatYearMonth(date) {
  if (!date) return ''
  const d = date instanceof Date ? date : new Date(date)
  return `${d.getFullYear()}年${d.getMonth() + 1}月`
}

/**
 * 计算年龄（从生日算起）
 */
function calculateAge(birthday) {
  if (!birthday) return ''
  const birth = new Date(birthday)
  const now = new Date()
  const years = now.getFullYear() - birth.getFullYear()
  const months = now.getMonth() - birth.getMonth()
  if (months < 0) return `${years - 1}岁`
  if (years === 0) {
    const totalMonths = (now.getFullYear() - birth.getFullYear()) * 12 + months
    return `${totalMonths}个月`
  }
  return `${years}岁${months}个月`
}

/**
 * 根据宠物类型获取卡片配色
 * 返回 { gradient, color }
 */
function getPetTheme(type) {
  const typeName = (type || '').toLowerCase()
  if (typeName.includes('狗') || typeName.includes('dog')) {
    return {
      gradient: 'linear-gradient(135deg, #fceabb, #f8b500)',
      color: '#f8b500'
    }
  }
  if (typeName.includes('猫') || typeName.includes('cat')) {
    return {
      gradient: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
      color: '#4ecdc4'
    }
  }
  return {
    gradient: 'linear-gradient(135deg, #e0c3fc, #8ec5fc)',
    color: '#a29bfe'
  }
}

/**
 * 健康记录类型映射
 */
const HEALTH_TYPES = {
  vaccine: '💉 疫苗',
  deworming: '🐛 驱虫',
  weight: '⚖️ 体重',
  medical: '🏥 就诊',
  other: '📋 其他'
}

/**
 * 日常记录类型映射
 */
const DAILY_TYPES = {
  feeding: '🍖 饮食',
  activity: '🏃 活动',
  expense: '💰 花费',
  note: '📝 备注'
}

module.exports = {
  generateId,
  formatDate,
  formatYearMonth,
  calculateAge,
  getPetTheme,
  HEALTH_TYPES,
  DAILY_TYPES
}
