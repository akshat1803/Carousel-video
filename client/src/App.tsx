import OuterCarousel from "./components/OuterCarousel/OuterCarousel";
function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto py-10 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Socially Approved</h1>
          <p className="text-gray-400 text-sm">
            See what people are saying — tap any video to watch
          </p>
        </div>
        <OuterCarousel />
      </div>
    </div>
  );
};

export default App;
