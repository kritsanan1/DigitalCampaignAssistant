import { SpeechTemplate } from '../types';

export const speechTemplates: SpeechTemplate[] = [
  {
    id: '1',
    title: 'สุนทรพจน์เปิดงาน',
    occasion: 'งานเปิดกิจกรรม/โครงการ',
    duration: '3-5 นาที',
    template: 'สวัสดีครับพี่น้องชาว{location} ทุกท่าน\n\nวันนี้ผมรู้สึกยินดีและเป็นเกียรติอย่างยิ่งที่ได้มาร่วม{eventName} ในครั้งนี้\n\n{eventDescription}\n\nผมเชื่อมั่นว่า{eventBenefit}\n\nในฐานะผู้สมัคร ส.ส. อุดรธานี เขต 6 ผมพร้อมที่จะ{commitment}\n\nขอให้งานในวันนี้เป็นไปด้วยความเรียบร้อย และขอบคุณทุกท่านที่ให้การสนับสนุน\n\nขอบคุณครับ',
    variables: ['location', 'eventName', 'eventDescription', 'eventBenefit', 'commitment']
  },
  {
    id: '2',
    title: 'สุนทรพจน์นโยบาย',
    occasion: 'การนำเสนอนโยบาย',
    duration: '5-7 นาที',
    template: 'เรียนพี่น้องประชาชนที่เคารพทุกท่าน\n\nวันนี้ผมขอนำเสนอ{policyTopic} ที่จะเป็นประโยชน์ต่อพี่น้องใน{targetArea}\n\nปัญหาที่เราเผชิญอยู่คือ {currentProblem}\n\nผมมีแนวทางแก้ไข {solutionCount} ประการ:\n\n{solutions}\n\nเมื่อได้รับเลือกเป็น ส.ส. ผมจะ{actionPlan}\n\nผมต้องการความร่วมมือจากพี่น้องทุกคนใน{cooperation}\n\nขอบคุณครับ',
    variables: ['policyTopic', 'targetArea', 'currentProblem', 'solutionCount', 'solutions', 'actionPlan', 'cooperation']
  },
  {
    id: '3',
    title: 'สุนทรพจน์ปิดงาน',
    occasion: 'งานปิดกิจกรรม',
    duration: '2-3 นาที',
    template: 'พี่น้องที่รักทุกท่าน\n\nเมื่อสิ้นสุด{eventName} ในวันนี้ ผมขอขอบคุณ{thankYou}\n\n{eventSuccess}\n\nผมหวังว่า{hope}\n\nสุดท้ายนี้ ผมขอฝากพี่น้องทุกท่าน{finalMessage}\n\nขอบคุณมากครับ',
    variables: ['eventName', 'thankYou', 'eventSuccess', 'hope', 'finalMessage']
  }
];