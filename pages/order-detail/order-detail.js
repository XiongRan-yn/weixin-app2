const storage = require('../../utils/storage');
Page({data: {order: null}, onLoad(options) { const orderId = parseInt(options.orderId); const orders = storage.getOrders(); const order = orders.find(o => o.id === orderId); this.setData({order}) }, goBack() { wx.navigateBack() }});
