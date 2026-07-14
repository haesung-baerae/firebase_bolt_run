import { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { subscribeComments, addComment, deleteComment } from '../firestore';
import { Comment } from '../types';
import { Send, Trash2, MessageCircle } from 'lucide-react';

export default function CommentSection({ recordId }: { recordId: string }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const unsub = subscribeComments(recordId, setComments);
    return unsub;
  }, [recordId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !text.trim()) return;
    setSending(true);
    try {
      await addComment(recordId, user, text.trim());
      setText('');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-3 border-t border-stone-800 pt-3">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-xs font-medium text-stone-400 transition-colors hover:text-stone-200"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        댓글 {comments.length > 0 && <span className="text-emerald-400">{comments.length}</span>}
      </button>

      {open && (
        <div className="mt-3 space-y-2.5">
          {comments.length === 0 && (
            <p className="py-1 text-xs text-stone-500">아직 댓글이 없어요. 첫 댓글을 남겨보세요!</p>
          )}

          {comments.map((c) => (
            <div key={c.id} className="flex items-start gap-2.5">
              <img
                src={c.photoURL}
                alt={c.displayName}
                className="mt-0.5 h-6 w-6 flex-shrink-0 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0 flex-1">
                <div className="rounded-xl bg-stone-800/60 px-3 py-2">
                  <p className="text-xs font-semibold text-stone-200">{c.displayName}</p>
                  <p className="mt-0.5 break-words text-xs text-stone-300">{c.text}</p>
                </div>
                <p className="mt-1 pl-1 text-[10px] text-stone-500">
                  {new Date(c.createdAt).toLocaleString('ko-KR', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              {user?.uid === c.uid && (
                <button
                  onClick={() => deleteComment(recordId, c.id)}
                  className="mt-1 flex-shrink-0 text-stone-600 transition-colors hover:text-red-400"
                  aria-label="댓글 삭제"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}

          {user ? (
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="댓글 작성…"
                maxLength={200}
                className="min-w-0 flex-1 rounded-full border border-stone-700 bg-stone-900 px-3.5 py-2 text-xs text-stone-100 placeholder:text-stone-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
              <button
                type="submit"
                disabled={sending || !text.trim()}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-stone-950 transition-all hover:bg-emerald-400 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="댓글 등록"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <p className="pt-1 text-[11px] text-stone-500">로그인 후 댓글을 작성할 수 있어요.</p>
          )}
        </div>
      )}
    </div>
  );
}
