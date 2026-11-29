import { Text } from '@umami/react-zen';
import { EmptyPlaceholder } from '@/components/common/EmptyPlaceholder';
import { LoadingPanel } from '@/components/common/LoadingPanel';
import { useDateRange, useMessages, useTimezone } from '@/components/hooks';
import { useGoalDefinitionQuery } from '@/components/hooks/queries/useSavedDefinitionsQuery';
import { Link2Off } from '@/components/icons';
import { Goal } from './Goal';

export function BoardGoal({
  websiteId,
  reportId,
  isPreview,
}: {
  websiteId: string;
  reportId?: string;
  isPreview?: boolean;
}) {
  const { timezone } = useTimezone();
  const {
    dateRange: { startDate, endDate },
  } = useDateRange({ timezone });
  const { data, isLoading, error, isFetching } = useGoalDefinitionQuery(websiteId, reportId || '');
  const { t } = useMessages();

  if (!reportId) {
    return (
      <EmptyPlaceholder
        {...(isPreview
          ? {
              title: t('label.select-goal'),
              description: t('label.select-goal-description'),
            }
          : {
              icon: <Link2Off />,
              title: t('label.reconnect-goal'),
              description: t('label.reconnect-goal-description'),
            })}
      />
    );
  }

  if (data && (data.type !== 'goal' || data.websiteId !== websiteId)) {
    return (
      <EmptyPlaceholder
        title={t('label.goal-unavailable')}
        description={t('label.goal-unavailable-description')}
      />
    );
  }

  return (
    <LoadingPanel data={data} isLoading={isLoading} isFetching={isFetching} error={error}>
      {data ? (
        <Goal
          id={data.id}
          name={data.name}
          type={data.type}
          parameters={data.parameters}
          websiteId={websiteId}
          startDate={startDate}
          endDate={endDate}
          allowEdit={false}
        />
      ) : (
        <Text color="muted">{t('label.goal-unavailable')}</Text>
      )}
    </LoadingPanel>
  );
}
