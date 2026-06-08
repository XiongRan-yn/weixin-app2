function getCart() { try { return wx.getStorageSync('cart') || [] } catch (e) { return [] } }
function saveCart(cart) { try { wx.setStorageSync('cart', cart) } catch (e) {} }
function getOrders() { try { return wx.getStorageSync('orders') || [] } catch (e) { return [] } }
function saveOrder(order) { try { const orders = getOrders(); orders.unshift(order); wx.setStorageSync('orders', orders) } catch (e) {} }
function getUserInfo() { try { return wx.getStorageSync('userInfo') || null } catch (e) { return null } }
function saveUserInfo(userInfo) { try { wx.setStorageSync('userInfo', userInfo) } catch (e) {} }
function clearCart() { try { wx.setStorageSync('cart', []) } catch (e) {} }
module.exports = { getCart, saveCart, getOrders, saveOrder, getUserInfo, saveUserInfo, clearCart };
