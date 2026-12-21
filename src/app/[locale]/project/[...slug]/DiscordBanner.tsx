import { DISCORD_URL } from '@constants/discord';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';

type DiscordBannerProps = {
  description: string;
  url?: string;
  iconSrc?: string;
};

export const DiscordBanner = ({ description, url = DISCORD_URL, iconSrc }: DiscordBannerProps) => {
  const t = useTranslations('projects.discord');

  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-discord text-text group focus-visible:outline-text relative flex cursor-pointer flex-col items-center gap-3 overflow-hidden rounded-xl p-4 text-center shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 md:flex-row md:gap-5 md:p-5 md:text-left"
    >
      <i aria-hidden="true" className="pi pi-discord absolute -right-4 -bottom-8 text-[8rem] opacity-10" />
      <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconSrc ? 'bg-text' : 'bg-text/15'}`}>
        {iconSrc ? <Image src={iconSrc} alt="" width={96} height={96} className="h-9 w-9" /> : <i aria-hidden="true" className="pi pi-discord text-3xl" />}
      </span>
      <span className="relative flex min-w-0 flex-1 flex-col space-y-1">
        <h2 className="text-lg font-bold md:text-xl">{t('title')}</h2>
        <span className="text-text/90 text-sm break-words md:text-base">{description}</span>
      </span>
      <span className="bg-text text-discord border-text relative inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border px-6 text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:scale-105 md:w-auto md:px-8">
        {t('join')}
        <i aria-hidden="true" className="pi pi-arrow-right" />
      </span>
    </Link>
  );
};
