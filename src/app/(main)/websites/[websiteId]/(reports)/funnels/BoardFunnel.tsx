import { Text } from '@umami/react-zen';
import { EmptyPlaceholder } from '@/components/common/EmptyPlaceholder';
import { LoadingPanel } from '@/components/common/LoadingPanel';
import { useMessages } from '@/components/hooks';
import { useFunnelDefinitionQuery } from '@/components/hooks/queries/useSavedDefinitionsQuery';
import { Link2Off } from '@/components/icons';
import { Funnel } from './Funnel';

export function BoardFunnel({
  websiteId,
  reportId,
  isPreview,
}: {
  websiteId: string;
  reportId?: string;
  isPreview?: boolean;
}) {
  const { data, isLoading, error, isFetching } = useFunnelDefinitionQuery(
    websiteId,
    reportId || '',
  );
  const { t } = useMessages();

  if (!reportId) {
    return (
      <EmptyPlaceholder
        {...(isPreview
          ? {
              title: t('label.select-funnel'),
              description: t('label.select-funnel-description'),
            }
          : {
              icon: <Link2Off />,
              title: t('label.reconnect-funnel'),
              description: t('label.reconnect-funnel-description'),
            })}
      />
    );
  }

  if (data && (data.type !== 'funnel' || data.websiteId !== websiteId)) {
    return (
      <EmptyPlaceholder
        title={t('label.funnel-unavailable')}
        description={t('label.funnel-unavailable-description')}
      />
    );
  }

  return (
    <LoadingPanel data={data} isLoading={isLoading} isFetching={isFetching} error={error}>
      {data ? (
        <Funnel
          id={data.id}
          name={data.name}
          type={data.type}
          parameters={data.parameters}
          websiteId={websiteId}
          allowEdit={false}
        />
      ) : (
        <Text color="muted">{t('label.funnel-unavailable')}</Text>
      )}
    </LoadingPanel>
  );
}
