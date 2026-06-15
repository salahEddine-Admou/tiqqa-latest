const { defaultBottomNavTap } = require('../../utils/defaultNavTap.js');

Page({
  data: {
    messageCount: 6,
    statusBarHeight: 20
  },

  onLoad() {
    const sys = wx.getSystemInfoSync();
    this.setData({
      statusBarHeight: sys.statusBarHeight || 20
    });
  },

  onBack() {
    wx.navigateBack();
  },

  onDemandeTap() {
    wx.navigateTo({
      url: '/pages/medecin-garde-attente/medecin-garde-attente'
    });
  },


  onNavTap: defaultBottomNavTap
});
