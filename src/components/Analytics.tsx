import React from 'react';
import { BarChart3, TrendingUp, Users, MessageSquare, Calendar, Eye } from 'lucide-react';

export default function Analytics() {
  const stats = [
    {
      title: 'เนื้อหาที่สร้าง',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: MessageSquare,
      color: 'blue'
    },
    {
      title: 'การมีส่วนร่วม',
      value: '2,847',
      change: '+8%',
      trend: 'up',
      icon: Users,
      color: 'green'
    },
    {
      title: 'กิจกรรมที่จัด',
      value: '24',
      change: '+3',
      trend: 'up',
      icon: Calendar,
      color: 'purple'
    },
    {
      title: 'การเข้าถึง',
      value: '12,456',
      change: '+15%',
      trend: 'up',
      icon: Eye,
      color: 'orange'
    }
  ];

  const platformData = [
    { platform: 'Facebook', posts: 45, engagement: '2,340', color: 'bg-blue-500' },
    { platform: 'Twitter', posts: 32, engagement: '1,890', color: 'bg-sky-500' },
    { platform: 'Instagram', posts: 28, engagement: '1,567', color: 'bg-pink-500' },
    { platform: 'TikTok', posts: 15, engagement: '890', color: 'bg-gray-800' }
  ];

  const recentActivities = [
    { action: 'สร้างโพสต์ Facebook', time: '2 ชั่วโมงที่แล้ว', status: 'success' },
    { action: 'ตอบคำถามประชาชน', time: '4 ชั่วโมงที่แล้ว', status: 'success' },
    { action: 'จัดกิจกรรมพบปะ', time: '1 วันที่แล้ว', status: 'completed' },
    { action: 'สร้างสุนทรพจน์', time: '2 วันที่แล้ว', status: 'success' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-100 rounded-lg p-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">สถิติและการวิเคราะห์</h2>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600'
          };

          return (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.title}</div>
            </div>
          );
        })}
      </div>

      {/* Platform Performance */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">ประสิทธิภาพแต่ละแพลตฟอร์ม</h3>
        <div className="space-y-4">
          {platformData.map((platform, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-4 h-4 rounded-full ${platform.color}`}></div>
                <span className="font-medium text-gray-900">{platform.platform}</span>
              </div>
              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div>
                  <span className="font-medium">{platform.posts}</span> โพสต์
                </div>
                <div>
                  <span className="font-medium">{platform.engagement}</span> การมีส่วนร่วม
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">กิจกรรมล่าสุด</h3>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  activity.status === 'success' ? 'bg-green-500' : 
                  activity.status === 'completed' ? 'bg-blue-500' : 'bg-gray-500'
                }`}></div>
                <span className="text-gray-900">{activity.action}</span>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">แนวโน้มการมีส่วนร่วม</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">กราฟแสดงแนวโน้มการมีส่วนร่วม</p>
            <p className="text-sm text-gray-500">ฟีเจอร์นี้กำลังพัฒนา</p>
          </div>
        </div>
      </div>
    </div>
  );
}