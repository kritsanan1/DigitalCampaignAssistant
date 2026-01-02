import React from 'react';
import { Vote, User, MapPin } from 'lucide-react';
import { candidate } from '../data/candidate';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-full p-3 text-green-600 shadow-lg">
              <Vote className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">ผู้ช่วยหาเสียงดิจิทัล</h1>
              <p className="text-green-100">Digital Campaign Assistant</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center space-x-3 mb-2">
              <User className="w-5 h-5" />
              <span className="text-lg font-semibold">{candidate.name}</span>
            </div>
            <div className="text-sm text-green-100 mb-1">
              {candidate.nickname} • พรรค{candidate.party} หมายเลข {candidate.partyNumber}
            </div>
            <div className="flex items-center space-x-2 text-sm text-green-100">
              <MapPin className="w-4 h-4" />
              <span>{candidate.district}</span>
            </div>
            <div className="text-xs text-green-200 mt-1">
              {candidate.provinces.join(' • ')}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}