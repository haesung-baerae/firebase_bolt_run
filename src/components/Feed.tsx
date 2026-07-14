import { useEffect, useState } from 'react';
import { subscribeRuns } from '../firestore';
import { RunRecord } from '../types';
import RecordCard from './RecordCard';
import { Footprints } from 'lucide-react';

export default function Feed() {
  const [records, setRecords] = useState<RunRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeRuns((recs) => {
      setRecords(recs);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-2xl border border-stone-800 bg-stone-900/40"
          />
        ))}
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-700 bg-stone-900/40 px-6 py-16 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-800">
          <Footprints className="h-7 w-7 text-stone-500" />
        </div>
        <p className="text-sm font-semibold text-stone-300">아직 기록이 없어요</p>
        <p className="mt-1 text-xs text-stone-500">첫 번째 러닝 기록을 등록해보세요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold text-stone-100">최근 기록</h2>
        <span className="text-xs text-stone-500">{records.length}개</span>
      </div>
      {records.map((r) => (
        <RecordCard key={r.id} record={r} />
      ))}
    </div>
  );
}
