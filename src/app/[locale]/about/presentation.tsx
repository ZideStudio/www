import { Tag } from '@components/Tag';
import { Title } from '@components/Title';
import { MEMBERS } from '@constants/members.data';
import { useTranslations } from 'next-intl';

export const Presentation = () => {
  const t = useTranslations('about.presentation');

  return (
    <div className="flex flex-row items-center justify-around gap-12 px-10 lg:px-20">
      <div
        className="border-activeprimary hidden h-52 w-52 shrink-0 rounded-lg border-5 bg-cover bg-center lg:block xl:h-96 xl:w-96"
        style={{ backgroundImage: "url('/assets/logo/zide_square.png')" }}
      />
      <div className="flex max-w-2xl flex-col space-y-3">
        <Tag>{t('tag')}</Tag>
        <div className="flex flex-row items-end space-x-3">
          <div
            className="border-activeprimary block h-24 w-24 rounded-lg border-5 bg-cover bg-center lg:hidden"
            style={{ backgroundImage: "url('/assets/logo/zide_square.png')" }}
          />
          <Title>Zide Studio</Title>
        </div>
        <div className="flex flex-col space-y-5">
          <h2 className="text-text">{t('zide')}</h2>
          <p className="text-text">{t('team', { count: MEMBERS.length })}</p>
          <p className="text-text">{t('product')}</p>
          <p className="border-text/10 bg-secondary text-text/75 flex items-start gap-3 rounded-xl border p-4 text-sm">
            <i className="pi pi-language text-activesecondary mt-0.5 shrink-0 text-lg" />
            <span>{t('language')}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
