import { useState } from 'react';
import { useAuth } from '../AuthContext';
import { addRun } from '../firestore';
import { Calendar, MapPin, Clock, PencilLine, Plus, Lock } from 'lucide-react';

const today = () => new Date().toISOString().split('T')[0];

export default function RecordForm() {
  const { user } = useAuth();
  const [date, setDate] = useState(today());
  const [distance, setDistance] = useState('');
  const [duration, setDuration] = useState('');
  const [memo, setMemo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-700 bg-stone-900/40 px-6 py-10 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-stone-800">
          <Lock className="h-5 w-5 text-stone-500" />
        </div>
        <p className="text-sm font-semibold text-stone-300">로그인 후 기록을 작성할 수 있어요</p>
        <p className="mt-1 text-xs text-stone-500">상단의 Google 로그인 버튼을 눌러 시작하세요</p>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const km = parseFloat(distance);
    const min = parseFloat(duration);
    if (!date || isNaN(km) || km <= 0 || isNaN(min) || min <= 0) return;

    setSubmitting(true);
    try {
      await addRun(user, {
        date,
        distanceKm: km,
        durationMin: min,
        memo: memo.trim(),
      });
      setDistance('');
      setDuration('');
      setMemo('');
      setDate(today());
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border border-stone-700 bg-stone-900 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-500 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20';

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 shadow-xl shadow-black/20"
    >
      <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-stone-100">
        <Plus className="h-4 w-4 text-emerald-400" />
        새 기록 작성
      </h2>

      <div className="grid grid-cols-2 gap-3">
        <label className="col-span-2 sm:col-span-1">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-400">
            <Calendar className="h-3.5 w-3.5" /> 날짜
          </span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputBase}
            max={today()}
          />
        </label>

        <label className="col-span-1">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-400">
            <MapPin className="h-3.5 w-3.5" /> 거리 (km)
          </span>
          <input
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            placeholder="5.0"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className={inputBase}
          />
        </label>

        <label className="col-span-1">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-400">
            <Clock className="h-3.5 w-3.5" /> 시간 (분)
          </span>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            placeholder="30"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className={inputBase}
          />
        </label>

        <label className="col-span-2">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-400">
            <PencilLine className="h-3.5 w-3.5" /> 한 줄 메모
          </span>
          <input
            type="text"
            maxLength={80}
            placeholder="오늘 달리기 어땠나요?"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            className={inputBase}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-bold text-stone-950 transition-all hover:from-emerald-400 hover:to-teal-400 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? '등록 중…' : '기록 등록'}
      </button>
    </form>
  );
}
