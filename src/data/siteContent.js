import { projects } from './projects';

export const navItems = [
  { id: 'works', href: '/darbai' },
  { id: 'about', href: '/apie' }
];

export const skillTags = ['BLENDER', 'UNITY', 'ADOBE AI', 'CODEX'];

export const contactEmail = 'artem.lobkov@stud.vilniustech.lt';

export const socialHandles = {
  instagram: 'imnot_skylo',
  telegram: 'zavod27'
};

export const socialLinks = {
  instagram: `https://www.instagram.com/${socialHandles.instagram}/`,
  facebook: 'https://www.facebook.com/artem.lobkov/',
  telegram: `https://t.me/${socialHandles.telegram}`
};

export const statItems = [
  { value: projects.length, id: 'projects' },
  { value: skillTags.length, id: 'tools' },
  { value: '3', id: 'experience' }
];

