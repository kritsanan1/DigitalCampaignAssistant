import React, { useState } from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Copy, 
  Clock,
  Users,
  Hash,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { contentTemplates } from '../data/templates';
import { candidate } from '../data/candidate';
import { Platform, TargetAudience, GeneratedContent } from '../types';

const platformIcons = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  tiktok: Hash
};

const platformNames = {
  facebook: 'Facebook',
  twitter: 'Twitter',
  instagram: 'Instagram',
  tiktok: 'TikTok'
};

const platformColors = {
  facebook: 'bg-blue-500 hover:bg-blue-600',
  twitter: 'bg-sky-500 hover:bg-sky-600',
  instagram: 'bg-pink-500 hover:bg-pink-600',
  tiktok: 'bg-gray-800 hover:bg-gray-900'
};

const audiences: TargetAudience[] = ['farmers', 'elderly', 'youth', 'general', 'women', 'business'];

const audienceNames = {
  farmers: 'เกษตรกร',
  elderly: 'ผู้สูงอายุ',
  youth: 'วัยรุ่น',
  general: 'ประชาชนทั่วไป',
  women: 'สตรี',
  business: 'ผู้ประกอบการ'
};

export default function ContentGenerator() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('facebook');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [templateVariables, setTemplateVariables] = useState<Record<string, string>>({});
  const [targetAudience, setTargetAudience] = useState<TargetAudience>('general');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const platformTemplates = contentTemplates.filter(t => t.platform === selectedPlatform);
  const currentTemplate = contentTemplates.find(t => t.id === selectedTemplate);

  const generateContent = async () => {
    if (!currentTemplate) return;

    setIsGenerating(true);
    
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    let content = currentTemplate.template;
    
    // Replace template variables
    currentTemplate.variables.forEach(variable => {
      const value = templateVariables[variable] || '';
      content = content.replace(new RegExp(`{${variable}}`, 'g'), value);
    });

    // Replace default candidate info
    content = content.replace(/{candidateName}/g, candidate.name);
    content = content.replace(/{nickname}/g, candidate.nickname);
    content = content.replace(/{party}/g, candidate.party);
    content = content.replace(/{partyNumber}/g, candidate.partyNumber.toString());
    content = content.replace(/{district}/g, candidate.district);

    // Generate hashtags based on platform and content
    const hashtags = generateHashtags(selectedPlatform, currentTemplate.category, targetAudience);
    
    // Generate suggested posting time
    const suggestedTime = generateSuggestedTime(selectedPlatform, targetAudience);

    const newContent: GeneratedContent = {
      id: Date.now().toString(),
      content,
      platform: selectedPlatform,
      hashtags,
      suggestedTime,
      targetAudience: audienceNames[targetAudience],
      createdAt: new Date()
    };

    setGeneratedContent(newContent);
    setIsGenerating(false);
  };

  const generateHashtags = (platform: Platform, category: string, audience: TargetAudience): string[] => {
    const baseHashtags = ['ธนอนันต์', 'กล้าธรรม', 'อุดรธานีเขต6'];
    const categoryHashtags: Record<string, string[]> = {
      introduction: ['แนะนำตัว', 'ผู้สมัคร'],
      policy: ['นโยบาย', 'พัฒนาพื้นที่'],
      activity: ['กิจกรรม', 'พบปะประชาชน'],
      announcement: ['ประกาศ', 'ข่าวสาร'],
      response: ['ตอบคำถาม', 'ชี้แจง']
    };

    const audienceHashtags = {
      farmers: ['เกษตรกร', 'เกษตรอินทรีย์'],
      elderly: ['ผู้สูงอายุ', 'สวัสดิการ'],
      youth: ['เยาวชน', 'การศึกษา'],
      general: ['ประชาชน', 'พัฒนาท้องถิ่น'],
      women: ['สตรี', 'สิทธิสตรี'],
      business: ['ผู้ประกอบการ', 'เศรษฐกิจ']
    };

    return [
      ...baseHashtags,
      ...(categoryHashtags[category] || []),
      ...(audienceHashtags[audience] || [])
    ];
  };

  const generateSuggestedTime = (platform: Platform, audience: TargetAudience): string => {
    const timeSlots = {
      facebook: {
        farmers: '06:00-08:00, 18:00-20:00',
        elderly: '08:00-10:00, 14:00-16:00',
        youth: '19:00-21:00',
        general: '12:00-14:00, 18:00-20:00',
        women: '10:00-12:00, 15:00-17:00',
        business: '07:00-09:00, 17:00-19:00'
      },
      twitter: {
        farmers: '06:00-08:00',
        elderly: '09:00-11:00',
        youth: '20:00-22:00',
        general: '12:00-13:00, 18:00-19:00',
        women: '11:00-13:00',
        business: '08:00-10:00'
      },
      instagram: {
        farmers: '07:00-09:00',
        elderly: '10:00-12:00',
        youth: '19:00-21:00',
        general: '17:00-19:00',
        women: '14:00-16:00',
        business: '08:00-10:00'
      },
      tiktok: {
        farmers: '19:00-21:00',
        elderly: '15:00-17:00',
        youth: '18:00-22:00',
        general: '19:00-21:00',
        women: '16:00-18:00',
        business: '18:00-20:00'
      }
    };

    return timeSlots[platform][audience] || '18:00-20:00';
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Generator Form */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-green-100 rounded-lg p-2">
            <Sparkles className="w-6 h-6 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">สร้างเนื้อหาโซเชียลมีเดีย</h2>
        </div>
        
        {/* Platform Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            เลือกแพลตฟอร์ม
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(Object.keys(platformIcons) as Platform[]).map(platform => {
              const Icon = platformIcons[platform];
              return (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`flex items-center justify-center space-x-2 p-3 rounded-lg border-2 transition-all duration-200 ${
                    selectedPlatform === platform
                      ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                      : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{platformNames[platform]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Target Audience */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            กลุ่มเป้าหมาย
          </label>
          <select
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value as TargetAudience)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
          >
            {audiences.map(audience => (
              <option key={audience} value={audience}>
                {audienceNames[audience]}
              </option>
            ))}
          </select>
        </div>

        {/* Template Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            เลือกเทมเพลต
          </label>
          <select
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
          >
            <option value="">เลือกเทมเพลต</option>
            {platformTemplates.map(template => (
              <option key={template.id} value={template.id}>
                {template.title}
              </option>
            ))}
          </select>
        </div>

        {/* Template Variables */}
        {currentTemplate && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              กรอกข้อมูล
            </label>
            <div className="space-y-4">
              {currentTemplate.variables
                .filter(variable => !['candidateName', 'nickname', 'party', 'partyNumber', 'district'].includes(variable))
                .map(variable => (
                <div key={variable}>
                  <label className="block text-sm text-gray-600 mb-1 capitalize">
                    {variable}
                  </label>
                  <input
                    type="text"
                    value={templateVariables[variable] || ''}
                    onChange={(e) => setTemplateVariables({
                      ...templateVariables,
                      [variable]: e.target.value
                    })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                    placeholder={`ใส่ ${variable}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={generateContent}
          disabled={!selectedTemplate || isGenerating}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-lg hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>กำลังสร้าง...</span>
            </div>
          ) : (
            'สร้างเนื้อหา'
          )}
        </button>
      </div>

      {/* Generated Content */}
      {generatedContent && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>เนื้อหาที่สร้าง</span>
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => copyToClipboard(generatedContent.content)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  copied 
                    ? 'text-green-600 bg-green-100' 
                    : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                }`}
                title="คัดลอก"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mb-6 p-4 bg-gray-50 rounded-lg border-l-4 border-green-500">
            <pre className="whitespace-pre-wrap text-gray-800 font-medium leading-relaxed">
              {generatedContent.content}
            </pre>
          </div>

          <div className="space-y-4">
            {/* Platform Badge */}
            <div className="flex items-center space-x-2">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-white text-sm ${platformColors[generatedContent.platform]}`}>
                {React.createElement(platformIcons[generatedContent.platform], { className: "w-4 h-4" })}
                <span>{platformNames[generatedContent.platform]}</span>
              </div>
            </div>

            {/* Hashtags */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Hash className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">แฮชแท็ก</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {generatedContent.hashtags.map((hashtag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
                  >
                    #{hashtag}
                  </span>
                ))}
              </div>
            </div>

            {/* Suggested Time */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">เวลาที่แนะนำ</span>
              </div>
              <span className="text-sm text-gray-600 bg-yellow-50 px-3 py-1 rounded-full">
                {generatedContent.suggestedTime}
              </span>
            </div>

            {/* Target Audience */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">กลุ่มเป้าหมาย</span>
              </div>
              <span className="text-sm text-gray-600 bg-purple-50 px-3 py-1 rounded-full">
                {generatedContent.targetAudience}
              </span>
            </div>
          </div>

          {copied && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 text-green-800">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">คัดลอกเนื้อหาแล้ว!</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}