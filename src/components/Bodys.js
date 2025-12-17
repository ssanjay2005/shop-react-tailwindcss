export default function App() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center">
      <div className="w-full max-w-xl px-6 text-center">
        
       
        <h1 className="text-3xl md:text-4xl font-semibold mb-8">
          What can I help with?
        </h1>

      
        <div className="flex items-center bg-zinc-800  px-4 py-3 shadow-lg">
          <input
            type="text"
            placeholder="Ask anything"
            className="flex-1 bg-transparent outline-none text-white placeholder-zinc-400"
          />
          <button className="ml-3 bg-white text-black px-4 py-2  text-sm font-medium hover:bg-zinc-200 transition">
            Send
          </button>
        </div>

      </div>
    </div>
  );
}
