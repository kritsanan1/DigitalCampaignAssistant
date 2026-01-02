import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ContentGenerator from './components/ContentGenerator';
import FAQSystem from './components/FAQSystem';
import LocalIssuesInfo from './components/LocalIssuesInfo';
import SpeechGenerator from './components/SpeechGenerator';
import ActivityManager from './components/ActivityManager';
import Analytics from './components/Analytics';

function App() {
  const [activeTab, setActiveTab] = useState('content');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'content':
        return <ContentGenerator />;
      case 'faq':
        return <FAQSystem />;
      case 'speech':
        return <SpeechGenerator />;
      case 'activities':
        return <ActivityManager />;
      case 'local':
        return <LocalIssuesInfo />;
      case 'analytics':
        return <Analytics />;
      default:
        return <ContentGenerator />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderActiveTab()}
      </main>
    </div>
  );
}

export default App;