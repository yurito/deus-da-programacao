export const CONTACT = {
  email: 'yuri@zumbitech.com.br',
  github: 'https://github.com/yurito',
  linkedin: 'https://linkedin.com/in/yurito',
  instagram: 'https://www.instagram.com/_yurito/',
  phone: '+55 82 99172-0446',
  githubHandle: 'github.com/yurito',
  linkedinHandle: 'linkedin.com/in/yurito',
  instagramHandle: 'instagram.com/_yurito',
} as const;

const WHATSAPP_NUMBER = '5582991720446';

export const whatsappHref = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const COPY_FEEDBACK_MS = 2400;

export const CV_FILES = {
  'pt-BR': '/cv/yuri-farias-cv-pt-BR.pdf',
  en: '/cv/yuri-farias-cv-en.pdf',
} as const;

export const CV_PRINT = {
  fullMs: 3200,
  stillMs: 300,
} as const;
