'use client';

import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="text-text mt-24 flex flex-col items-center justify-center space-y-10 px-5 text-center">
      <h1 className="text-3xl">Oops!</h1>
      <p className="text-xl">{t('page')}</p>
      <Link href="/" className="text-text/50 hover:text-text/75 flex flex-row items-center space-x-3">
        <i className="pi pi-arrow-left" />
        <span>{t('back_home')}</span>
      </Link>
    </div>
  );
}
