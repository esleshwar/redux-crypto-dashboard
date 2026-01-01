export default function Header() {
  return (
    <header className="px-4 py-3 border-b border-gray-800 bg-gray-900 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-lg font-semibold">Crypto Dashboard</h1>
        <div className="text-sm text-gray-400">Portfolio • Exchange • Market Cap</div>
      </div>
    </header>
  );
}