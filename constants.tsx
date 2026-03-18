
import React from 'react';
import { 
  BookOpen, 
  Headphones, 
  PenTool, 
  LayoutDashboard, 
  GraduationCap, 
  Send,
  Zap
} from 'lucide-react';
import { WritingTask } from './types';

export const NAVIGATION_ITEMS = [
  { name: 'Bảng điều khiển', path: '/', icon: <LayoutDashboard size={20} /> },
  { name: 'Từ vựng', path: '/vocabulary', icon: <BookOpen size={20} /> },
  { name: 'Luyện nghe', path: '/practice', icon: <Headphones size={20} /> },
  { name: 'Luyện viết', path: '/writing', icon: <PenTool size={20} /> },
  { name: 'Thi thử VSTEP', path: '/exam', icon: <GraduationCap size={20} /> },
  { name: 'Nâng cấp Pro', path: '/pricing', icon: <Zap size={20} /> },
  { name: 'Đóng góp', path: '/contribute', icon: <Send size={20} /> },
];

export const MOCK_STATS = {
  listening: 65,
  reading: 80,
  writing: 45,
  vocabulary: 90,
  totalCompletion: 72
};

export const MOCK_WRITING_TASKS: WritingTask[] = [
  {
    id: 'w1',
    title: 'Task 1: Viết thư/Email',
    prompt: 'Viết một email cho một người bạn để mời họ đến bữa tiệc tân gia của bạn. Hãy cho họ biết khi nào và ở đâu, và họ nên mang theo gì.',
    type: 'TASK_1',
    minWords: 120
  },
  {
    id: 'w2',
    title: 'Task 2: Bài luận xã hội',
    prompt: 'Một số người cho rằng tốt hơn là nên giáo dục nam sinh và nữ sinh ở các trường riêng biệt. Tuy nhiên, những người khác lại tin rằng nam sinh và nữ sinh nên được giáo dục chung trường. Hãy thảo luận cả hai quan điểm và đưa ra ý kiến của bạn.',
    type: 'TASK_2',
    minWords: 250
  }
];
