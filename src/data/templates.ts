import { ContentTemplate } from '../types';

export const contentTemplates: ContentTemplate[] = [
  {
    id: '1',
    title: 'แนะนำตัวผู้สมัคร',
    platform: 'facebook',
    category: 'introduction',
    template: 'สวัสดีครับพี่น้องชาว{district} ผม{candidateName} ({nickname}) ผู้สมัคร ส.ส. จากพรรค{party} หมายเลข {partyNumber}\n\n{personalMessage}\n\nพร้อมเป็นตัวแทนของพี่น้องทุกคนในการพัฒนาพื้นที่ทั้ง 4 อำเภอ ให้มีความเจริญก้าวหน้า 🙏',
    variables: ['district', 'candidateName', 'nickname', 'party', 'partyNumber', 'personalMessage']
  },
  {
    id: '2',
    title: 'ประกาศนโยบายเกษตร',
    platform: 'facebook',
    category: 'policy',
    template: '🌾 นโยบายสำหรับเกษตรกรพี่น้อง {district}\n\n✅ {policy1}\n✅ {policy2}\n✅ {policy3}\n\nเกษตรกรคือรากฐานของประเทศ เราจะดูแลทุกคนอย่างเท่าเทียม 💚',
    variables: ['district', 'policy1', 'policy2', 'policy3']
  },
  {
    id: '3',
    title: 'ประชาสัมพันธ์กิจกรรม',
    platform: 'facebook',
    category: 'activity',
    template: '📢 เชิญพี่น้องชาว{location} มาร่วมกิจกรรม\n\n🎯 {activityName}\n📅 วันที่: {date}\n⏰ เวลา: {time}\n📍 สถานที่: {venue}\n\n{description}\n\nมาพบปะพูดคุยกับ {candidateName} กันครับ! 🤝',
    variables: ['location', 'activityName', 'date', 'time', 'venue', 'description', 'candidateName']
  },
  {
    id: '4',
    title: 'โพสต์ Twitter สั้น',
    platform: 'twitter',
    category: 'policy',
    template: '{message} สำหรับ #อุดรธานีเขต6\n\n{candidateName} #{party}หมายเลข{partyNumber} พร้อมทำงานเพื่อพี่น้อง 💪\n\n#{hashtag1} #{hashtag2}',
    variables: ['message', 'candidateName', 'party', 'partyNumber', 'hashtag1', 'hashtag2']
  },
  {
    id: '5',
    title: 'Instagram Story',
    platform: 'instagram',
    category: 'activity',
    template: '📸 {activity} วันนี้ที่ {location}\n\n{description}\n\n#ธนอนันต์ #{party} #อุดรธานีเขต6 #{customTag}',
    variables: ['activity', 'location', 'description', 'party', 'customTag']
  },
  {
    id: '6',
    title: 'TikTok สั้น',
    platform: 'tiktok',
    category: 'introduction',
    template: '{greeting} ผม {nickname} ผู้สมัคร ส.ส. อุดรธานี เขต 6\n\n{promise}\n\n#{party} #อุดรธานีเขต6 #เลือกตั้ง #ธนอนันต์',
    variables: ['greeting', 'nickname', 'promise', 'party']
  },
  {
    id: '7',
    title: 'ตอบคำถามประชาชน',
    platform: 'facebook',
    category: 'response',
    template: 'ขอบคุณพี่น้องที่ถาม "{question}"\n\n{answer}\n\nหากมีคำถามเพิ่มเติม สามารถติดต่อทีมงานได้ตลอดเวลาครับ 📞',
    variables: ['question', 'answer']
  },
  {
    id: '8',
    title: 'ประกาศข่าวสาร',
    platform: 'facebook',
    category: 'announcement',
    template: '📣 ประกาศสำคัญ\n\n{announcement}\n\n{details}\n\nขอบคุณพี่น้องทุกคนที่ให้การสนับสนุน 🙏',
    variables: ['announcement', 'details']
  }
];