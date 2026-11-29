import { useLoginQuery, useMessages, useNavigation } from '@/components/hooks';
import { Copy } from '@/components/icons';
import { DialogButton } from '@/components/input/DialogButton';
import { ROLES } from '@/lib/constants';
import type { Board } from '@/lib/types';
import { BoardCloneForm } from './BoardCloneForm';

export function BoardCloneButton({
  boardId,
  showLabel = false,
}: {
  boardId: string;
  showLabel?: boolean;
}) {
  const { user } = useLoginQuery();
  const { router, renderUrl } = useNavigation();
  const { t } = useMessages();

  const handleSave = (board: Board) => {
    router.push(renderUrl(`/boards/${board.id}/design`, false));
  };

  if (user?.role === ROLES.viewOnly) {
    return null;
  }

  return (
    <DialogButton
      icon={<Copy />}
      label={showLabel ? t('label.clone') : undefined}
      title={t('label.clone-board')}
      aria-label={t('label.clone')}
      variant={showLabel ? undefined : 'quiet'}
      width="600px"
    >
      {({ close }) => <BoardCloneForm boardId={boardId} onSave={handleSave} onClose={close} />}
    </DialogButton>
  );
}
