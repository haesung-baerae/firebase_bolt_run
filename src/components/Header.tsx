import { useAuth } from '../AuthContext';
import { LogOut, LogIn, Footprints } from 'lucide-react';

export default function Header() {
  const { user, loading, login, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800 bg-stone-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/20">
            <Footprints className="h-5 w-5 text-stone-950" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-stone-50">RunBolt</h1>
            <p className="-mt-0.5 text-[11px] font-medium text-stone-400">러닝 커뮤니티</p>
          </div>
        </div>

        {loading ? (
          <div className="h-9 w-24 animate-pulse rounded-lg bg-stone-800" />
        ) : user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="h-9 w-9 rounded-full border-2 border-emerald-400 object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="hidden text-sm font-semibold text-stone-100 sm:block">
                {user.displayName}
              </span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-lg border border-stone-700 px-3 py-2 text-xs font-semibold text-stone-300 transition-colors hover:border-stone-600 hover:bg-stone-800 hover:text-stone-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">로그아웃</span>
            </button>
          </div>
        ) : (
          <button
            onClick={login}
            className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-stone-950 transition-all hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95"
          >
            <LogIn className="h-4 w-4" />
            Google 로그인
          </button>
        )}
      </div>
    </header>
  );
}
