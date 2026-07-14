import { AuthProvider } from './AuthContext';
import Header from './components/Header';
import RecordForm from './components/RecordForm';
import Feed from './components/Feed';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-stone-950 text-stone-100">
        <Header />
        <main className="mx-auto max-w-2xl space-y-6 px-4 py-6">
          <RecordForm />
          <Feed />
        </main>
        <footer className="py-8 text-center text-xs text-stone-600">
          RunBolt · 러닝 커뮤니티
        </footer>
      </div>
    </AuthProvider>
  );
}

export default App;
