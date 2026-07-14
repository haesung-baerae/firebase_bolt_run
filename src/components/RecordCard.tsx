import { useAuth } from '../AuthContext';
import { toggleBoost, deleteRun } from '../firestore';
import { RunRecord } from '../types';
import { Zap, Trash2, MapPin, Clock, Calendar } from 'lucide-react';
import CommentSection from './CommentSection';

const paceLabel = (km: number, min: number) => {
  if (km <= 0) return '–';
  const pace = min / km;
  const m = Math.floor(pace);
  const s = Math.round((pace - m) * 60);
  return `${m}'${String(s).padStart(2, '0')}"`;
};

export default function RecordCard({ record }: { record: RunRecord }) {
  const { user } = useAuth();
  const hasBoosted = user ? record.boostUids.includes(user.uid) : false;
  const isOwner = user?.uid === record.uid;

  const handleBoost = () => {
    if (!user) return;
    toggleBoost(record.id, user.uid, hasBoosted);
  };

  const handleDelete = async () => {
    if (confirm('이 기록을 삭제할까요?')) {
      await deleteRun(record.id);
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/60 shadow-xl shadow-black/20 transition-colors hover:border-stone-700">
      <div className="p-5">
        {/* 작성자 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={record.photoURL}
              alt={record.displayName}
              className="h-10 w-10 rounded-full border-2 border-stone-700 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-sm font-bold text-stone-100">{record.displayName}</p>
              <p className="text-[11px] text-stone-500">
                {new Date(record.createdAt).toLocaleString('ko-KR', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
          {isOwner && (
            <button
              onClick={handleDelete}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
              aria-label="기록 삭제"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* 기록 정보 */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-stone-800/50 px-3 py-2.5 text-center">
            <MapPin className="mx-auto mb-1 h-3.5 w-3.5 text-emerald-400" />
            <p className="text-lg font-bold text-stone-50">{record.distanceKm}</p>
            <p className="text-[10px] font-medium text-stone-500">km</p>
          </div>
          <div className="rounded-xl bg-stone-800/50 px-3 py-2.5 text-center">
            <Clock className="mx-auto mb-1 h-3.5 w-3.5 text-sky-400" />
            <p className="text-lg font-bold text-stone-50">{record.durationMin}</p>
            <p className="text-[10px] font-medium text-stone-500">분</p>
          </div>
          <div className="rounded-xl bg-stone-800/50 px-3 py-2.5 text-center">
            <Calendar className="mx-auto mb-1 h-3.5 w-3.5 text-amber-400" />
            <p className="text-lg font-bold text-stone-50">{paceLabel(record.distanceKm, record.durationMin)}</p>
            <p className="text-[10px] font-medium text-stone-500">페이스</p>
          </div>
        </div>

        {/* 날짜 */}
        <p className="mt-3 flex items-center gap-1.5 text-xs text-stone-400">
          <Calendar className="h-3.5 w-3.5" />
          {record.date}
        </p>

        {/* 메모 */}
        {record.memo && (
          <p className="mt-2 rounded-xl bg-stone-800/40 px-3.5 py-2.5 text-sm text-stone-200">
            {record.memo}
          </p>
        )}

        {/* Boost 버튼 */}
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={handleBoost}
            disabled={!user}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
              hasBoosted
                ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20'
                : 'border border-stone-700 text-stone-400 hover:border-amber-500/50 hover:text-amber-400'
            }`}
            aria-label="부스트"
          >
            <Zap className={`h-4 w-4 ${hasBoosted ? 'fill-stone-950' : ''}`} />
            {record.boostCount > 0 && <span>{record.boostCount}</span>}
          </button>
          {!user && (
            <span className="text-[11px] text-stone-600">로그인 후 누를 수 있어요</span>
          )}
        </div>
      </div>

      {/* 댓글 */}
      <div className="px-5 pb-5">
        <CommentSection recordId={record.id} />
      </div>
    </article>
  );
}
