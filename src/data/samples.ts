export interface SampleImage {
  id: string;
  nameEn: string;
  nameAr: string;
  categoryEn: string;
  categoryAr: string;
  url: string;
  descriptionEn: string;
  descriptionAr: string;
}

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'sample-1',
    nameEn: 'Eiffel Tower Sunset',
    nameAr: 'غروب برج إيفل',
    categoryEn: 'Landmark & Travel',
    categoryAr: 'معالم وسفر',
    url: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Famous landmark photo frequently shared across Instagram and Pinterest.',
    descriptionAr: 'صورة معمارية شهيرة تُتداول بكثرة على إنستغرام وبينتريست.'
  },
  {
    id: 'sample-2',
    nameEn: 'Playful Kitten',
    nameAr: 'قطة صغيرة مرحة',
    categoryEn: 'Viral Meme & Pets',
    categoryAr: 'حيوانات وتداول واسع',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Viral pet image widely reposted on Reddit, Twitter, and TikTok memes.',
    descriptionAr: 'صورة قطة واسعة الانتشار على ريديت وتويتر وتيك توك.'
  },
  {
    id: 'sample-3',
    nameEn: 'Futuristic Cyberpunk Girl',
    nameAr: 'فتاة سايبربانك مستقبلية',
    categoryEn: 'Digital Art & AI',
    categoryAr: 'فن رقمي وذكاء اصطناعي',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'High contrast portrait with color edits and crop variations on ArtStation & Instagram.',
    descriptionAr: 'بورتريه رقمي بتباين عالٍ مع تعديلات ألوان واقتصاصات مختلفة.'
  },
  {
    id: 'sample-4',
    nameEn: 'Minimalist Modern Workspace',
    nameAr: 'مساحة عمل حديثة وبسيطة',
    categoryEn: 'Tech & Business',
    categoryAr: 'تقنية وأعمال',
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    descriptionEn: 'Stock setup image used across tech blogs, LinkedIn articles, and Twitter posts.',
    descriptionAr: 'صورة مكتب تقني مستخدمة في مقالات لينكد إن وتغريدات تويتر.'
  }
];
