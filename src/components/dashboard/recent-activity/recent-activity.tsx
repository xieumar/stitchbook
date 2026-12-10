import { router } from 'expo-router';
import { View } from 'react-native';

import { activityIcon } from '@/components/clients';
import { IconBadge, ListCard, ListRow, SectionTitle } from '@/components/ui';
import { formatRelativeTime } from '@/lib';

export type RecentActivityProps = {
  entries: readonly ActivityEntry[];
};

/** What happened lately across all clients. Rows about a client open their profile. */
export function RecentActivity({ entries }: RecentActivityProps) {
  if (entries.length === 0) return null;

  return (
    <View className="gap-3">
      <SectionTitle title="Recent activity" />
      <ListCard>
        {entries.map((entry) => {
          const clientId = entry.clientId;
          return (
            <ListRow
              key={entry.id}
              title={entry.message}
              detail={formatRelativeTime(entry.createdAt)}
              leading={<IconBadge name={activityIcon(entry.type)} tone="sky" />}
              onPress={
                clientId
                  ? () => router.push({ pathname: '/client/[id]', params: { id: clientId } })
                  : undefined
              }
            />
          );
        })}
      </ListCard>
    </View>
  );
}
