import React, { useState } from 'react';
import { MapPin, AlertCircle, CheckCircle, TrendingUp, Filter } from 'lucide-react';
import { localIssues } from '../data/localIssues';
import { candidate } from '../data/candidate';

export default function LocalIssuesInfo() {
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const filteredIssues = selectedDistrict 
    ? localIssues.filter(issue => issue.district === selectedDistrict)
    : localIssues;

  const districts = [...new Set(localIssues.map(issue => issue.district))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-orange-100 rounded-lg p-2">
            <MapPin className="w-6 h-6 text-orange-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">ข้อมูลปัญหาและแนวทางแก้ไขในพื้นที่</h2>
        </div>
        <p className="text-gray-600 mb-6">
          ข้อมูลปัญหาท้องถิ่นและแนวทางการแก้ไขสำหรับพื้นที่ {candidate.district}
        </p>

        {/* District Filter */}
        <div className="max-w-sm">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Filter className="inline w-4 h-4 mr-1" />
            เลือกอำเภอ
          </label>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
          >
            <option value="">ทุกอำเภอ</option>
            {districts.map(district => (
              <option key={district} value={district}>อำเภอ{district}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Issues Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredIssues.map((issue) => (
          <div key={issue.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-200">
            {/* Issue Header */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 border-b">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-600 bg-white px-2 py-1 rounded-full">
                      อำเภอ{issue.district}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {issue.issue}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {issue.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Solutions */}
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h4 className="font-semibold text-gray-900">แนวทางแก้ไข</h4>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  {issue.solutions.length} วิธี
                </span>
              </div>
              
              <div className="space-y-3">
                {issue.solutions.map((solution, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {solution}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t">
                <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 text-sm font-medium shadow-lg">
                  สร้างเนื้อหาเกี่ยวกับปัญหานี้
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Statistics */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-purple-100 rounded-lg p-2">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">สรุปข้อมูลพื้นที่</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
            <div className="text-3xl font-bold text-blue-600 mb-2">{candidate.provinces.length}</div>
            <div className="text-sm text-blue-800 font-medium">อำเภอ</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200">
            <div className="text-3xl font-bold text-red-600 mb-2">{localIssues.length}</div>
            <div className="text-sm text-red-800 font-medium">ปัญหาหลัก</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {localIssues.reduce((sum, issue) => sum + issue.solutions.length, 0)}
            </div>
            <div className="text-sm text-green-800 font-medium">แนวทางแก้ไข</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
            <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
            <div className="text-sm text-purple-800 font-medium">ครอบคลุมพื้นที่</div>
          </div>
        </div>
      </div>

      {/* No Results */}
      {filteredIssues.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center border border-gray-100">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">ไม่พบข้อมูลในอำเภอที่เลือก</h3>
          <p className="text-gray-600">ลองเลือกอำเภออื่นหรือดูข้อมูลทุกอำเภอ</p>
        </div>
      )}
    </div>
  );
}