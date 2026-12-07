import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const ErrorState = ({ message = 'Unable to load dashboard data.', onRetry }) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-[#DCE6DD] rounded-3xl p-8 text-center space-y-5 shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500 mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#15372B]">Dashboard Unavailable</h2>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {message} Please verify that the backend server is reachable and try again.
          </p>
        </div>

        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white text-xs font-semibold tracking-wide transition-all shadow-md cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Connection</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorState;