import React from 'react';
import { 
  Share2, 
  MessageSquare, 
  FileText, 
  Calendar, 
  MapPin,
  BarChart3
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationItems = [
  { id: 'content', label: 'สร้างเนื้อหา', icon: Share2 },
  { id: 'faq', label: 'ตอบคำถาม', icon: MessageSquare },
  { id: 'speech', label: 'สุนทรพจน์', icon: FileText },
  { id: 'activities', label: 'กิจกรรม', icon: Calendar },
  { id: 'local', label: 'ข้อมูลพื้นที่', icon: MapPin },
  { id: 'analytics', label: 'สถิติ', icon: BarChart3 }
];

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex space-x-8 overflow-x-auto">
          {navigationItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === id
                  ? 'border-green-600 text-green-600 bg-green-50'
                  : 'border-transparent text-gray-600 hover:text-green-600 hover:border-green-300'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}