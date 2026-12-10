import { router } from 'expo-router';
import { View } from 'react-native';

import { RecordHistoryList } from '@/components/measurements';
import { SectionTitle } from '@/components/ui';

export type UpdatedMeasurementsProps = {
  records: readonly MeasurementRecord[];
  clientNames: Readonly<Record<string, string>>;
};

/** Measurements saved or edited most recently, across all clients. Hidden until there is one. */
export function UpdatedMeasurements({ records, clientNames }: UpdatedMeasurementsProps) {
  if (records.length === 0) return null;

  return (
    <View className="gap-3">
      <SectionTitle
        title="Latest measurements"
        actionLabel="See all"
        onActionPress={() => router.push('/measures')}
      />
      <RecordHistoryList records={records} clientNames={clientNames} />
    </View>
  );
}
