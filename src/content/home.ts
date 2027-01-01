import { NAV_ID, NAV_LABEL } from '@/constants/navigation';

export const homeSections = [
  { id: 'home', label: NAV_LABEL[NAV_ID.ABOUT] },
  { id: 'projects', label: NAV_LABEL[NAV_ID.WORK] },
  { id: 'contact', label: NAV_LABEL[NAV_ID.CONTACT] },
] as const;
