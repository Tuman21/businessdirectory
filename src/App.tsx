import { BusinessGrid } from "./components/BusinessGrid";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="px-4 py-8 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Local Business Directory
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Discover and connect with businesses in your area
        </p>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <BusinessGrid />
      </main>

      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Business Directory
      </footer>
    </div>
  );
}

export default App;
