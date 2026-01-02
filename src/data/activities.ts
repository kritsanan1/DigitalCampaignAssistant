import { Activity } from '../types';

export const activities: Activity[] = [
  {
    id: '1',
    title: 'พบปะประชาชนอำเภอศรีธาตุ',
    date: '2024-02-15',
    time: '09:00-12:00',
    location: 'ศาลาอำเภอศรีธาตุ',
    district: 'ศรีธาตุ',
    description: 'พบปะรับฟังปัญหาและข้อเสนอแนะจากประชาชน พร้อมนำเสนอนโยบายการพัฒนาพื้นที่',
    targetAudience: ['farmers', 'elderly', 'general'],
    status: 'planned'
  },
  {
    id: '2',
    title: 'เยี่ยมชมโครงการเกษตรอินทรีย์',
    date: '2024-02-18',
    time: '14:00-17:00',
    location: 'หมู่บ้านบ้านโนนสวรรค์ อ.ไชยวาน',
    district: 'ไชยวาน',
    description: 'เยี่ยมชมและเรียนรู้โครงการเกษตรอินทรีย์ที่ประสบความสำเร็จ',
    targetAudience: ['farmers', 'business'],
    status: 'completed'
  },
  {
    id: '3',
    title: 'สัมมนาการพัฒนาการศึกษา',
    date: '2024-02-22',
    time: '13:00-16:00',
    location: 'โรงเรียนวังสามหมอวิทยา',
    district: 'วังสามหมอ',
    description: 'สัมมนาแนวทางพัฒนาการศึกษาในพื้นที่ ร่วมกับครู ผู้ปกครอง และนักเรียน',
    targetAudience: ['youth', 'general'],
    status: 'ongoing'
  },
  {
    id: '4',
    title: 'ตรวจเยี่ยมศูนย์สาธารณสุข',
    date: '2024-02-25',
    time: '10:00-15:00',
    location: 'ศูนย์สาธารณสุขกู่แก้ว',
    district: 'กู่แก้ว',
    description: 'ตรวจเยี่ยมและรับฟังปัญหาการให้บริการสาธารณสุขในพื้นที่',
    targetAudience: ['elderly', 'general'],
    status: 'planned'
  }
];