import { router } from 'expo-router';
import { View } from 'react-native';

import { ClientRow } from '@/components/clients';
import { ListCard, SectionTitle } from '@/components/ui';

export type RecentClientsProps = {
  clients: readonly ClientRecord[];
};

/** The latest clients you added, newest first. Hidden until there is at least one. */
export function RecentClients({ clients }: RecentClientsProps) {
  if (clients.length === 0) return null;

  return (
    <View className="gap-3">
      <SectionTitle title="Recent clients" actionLabel="See all" onActionPress={() => router.push('/clients')} />
      <ListCard>
        {clients.map((client) => (
          <ClientRow key={client.id} client={client} />
        ))}
      </ListCard>
    </View>
  );
}
