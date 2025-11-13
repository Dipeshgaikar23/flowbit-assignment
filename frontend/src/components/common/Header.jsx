import React from 'react';

const Header = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-xl">⚡</span>
          </div>
          <div>
            <h1 className="text-base font-semibold text-gray-900">Buchhaltung</h1>
            <p className="text-xs text-gray-500">Analytics Dashboard</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <img
            src="https://api.dicebear.com/7.x/avatars/svg?seed=1"
            className="w-8 h-8 rounded-full border-2 border-pink-500"
            alt="User"
          />
          <div className="text-left">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;