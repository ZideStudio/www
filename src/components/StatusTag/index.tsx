import { Tag, TagPlainType } from '@components/Tag';
import { ProjectStatus } from '@models/project.model';
import { useTranslations } from 'next-intl';

type StatusTagProps = {
  status: ProjectStatus;
};

export const StatusTag = ({ status }: StatusTagProps) => {
  const t = useTranslations('projects.status');
  const isReleased = status === ProjectStatus.RELEASED;

  return (
    <Tag plain={isReleased ? TagPlainType.SUCCESS : TagPlainType.DARK} className={`text-xs ${isReleased ? 'font-bold' : 'bg-text/10 font-semibold'}`}>
      {t(status.toLowerCase())}
    </Tag>
  );
};
