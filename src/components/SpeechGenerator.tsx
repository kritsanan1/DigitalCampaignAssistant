import React, { useState } from 'react';
import { FileText, Clock, Users, Copy, CheckCircle, Mic } from 'lucide-react';
import { speechTemplates } from '../data/speechTemplates';
import { candidate } from '../data/candidate';

export default function SpeechGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [templateVariables, setTemplateVariables] = useState<Record<string, string>>({});
  const [generatedSpeech, setGeneratedSpeech] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentTemplate = speechTemplates.find(t => t.id === selectedTemplate);

  const generateSpeech = async () => {
    if (!currentTemplate) return;

    setIsGenerating(true);
    
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    let speech = currentTemplate.template;
    
    // Replace template variables
    currentTemplate.variables.forEach(variable => {
      const value = templateVariables[variable] || '';
      speech = speech.replace(new RegExp(`{${variable}}`, 'g'), value);
    });

    // Replace default candidate info
    speech = speech.replace(/{candidateName}/g, candidate.name);
    speech = speech.replace(/{nickname}/g, candidate.nickname);
    speech = speech.replace(/{party}/g, candidate.party);
    speech = speech.replace(/{partyNumber}/g, candidate.partyNumber.toString());
    speech = speech.replace(/{district}/g, candidate.district);

    setGeneratedSpeech(speech);
    setIsGenerating(false);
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
          <div className="bg-purple-100 rounded-lg p-2">
            <Mic className="w-6 h-6 text-purple-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">เครื่องมือสร้างสุนทรพจน์</h2>
        </div>
        
        {/* Template Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            เลือกประเภทสุนทรพจน์
          </label>
          <div className="space-y-3">
            {speechTemplates.map(template => (
              <div
                key={template.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedTemplate === template.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{template.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{template.occasion}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{template.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    selectedTemplate === template.id
                      ? 'border-purple-500 bg-purple-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedTemplate === template.id && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Template Variables */}
        {currentTemplate && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              กรอกข้อมูลสำหรับสุนทรพจน์
            </label>
            <div className="space-y-4">
              {currentTemplate.variables.map(variable => (
                <div key={variable}>
                  <label className="block text-sm text-gray-600 mb-1 capitalize">
                    {variable}
                  </label>
                  <textarea
                    value={templateVariables[variable] || ''}
                    onChange={(e) => setTemplateVariables({
                      ...templateVariables,
                      [variable]: e.target.value
                    })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    placeholder={`ใส่ ${variable}`}
                    rows={variable.includes('solutions') || variable.includes('description') ? 4 : 2}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={generateSpeech}
          disabled={!selectedTemplate || isGenerating}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-lg hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>กำลังสร้าง...</span>
            </div>
          ) : (
            'สร้างสุนทรพจน์'
          )}
        </button>
      </div>

      {/* Generated Speech */}
      {generatedSpeech && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>สุนทรพจน์ที่สร้าง</span>
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => copyToClipboard(generatedSpeech)}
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

          {currentTemplate && (
            <div className="mb-4 p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <div className="flex items-center space-x-4 text-sm text-purple-800">
                <div className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>{currentTemplate.title}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{currentTemplate.duration}</span>
                </div>
              </div>
            </div>
          )}

          <div className="mb-6 p-4 bg-gray-50 rounded-lg border-l-4 border-purple-500">
            <pre className="whitespace-pre-wrap text-gray-800 font-medium leading-relaxed">
              {generatedSpeech}
            </pre>
          </div>

          {copied && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 text-green-800">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">คัดลอกสุนทรพจน์แล้ว!</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}