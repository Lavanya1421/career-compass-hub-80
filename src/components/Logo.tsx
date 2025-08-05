
import React from 'react';
import { Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center space-x-2">
      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
        <Briefcase className="h-6 w-6 text-white" />
      </div>
      <div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          InnoTechAdhitha
        </h1>
        <p className="text-xs text-gray-500 -mt-1">Career Excellence Hub</p>
      </div>
    </Link>
  );
};

export default Logo;
