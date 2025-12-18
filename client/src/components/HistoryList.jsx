export default function HistoryList({ history }) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <h3 className="text-white font-semibold">History</h3>
        <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded-full">{history.length}</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {history.length === 0 ? (
          <div className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-slate-500 text-sm">No history yet</p>
          </div>
        ) : (
          <div>
            {history.map((item, index) => (
              <div key={item._id} className="px-4 py-3 border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors cursor-pointer">
                <p className="text-white text-sm font-medium truncate mb-1">
                  {item.question}
                </p>
                <p className="text-slate-500 text-xs line-clamp-2">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
