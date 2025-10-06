import { User, Github } from 'lucide-react';
import profileImage from '../assets/jude.jpeg';

export default function ProfilePage() {
  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
      `}</style>
      
      <div className="max-w-7xl mx-auto">
        {/* Card untuk judul */}
        <div className="max-w-2xl mx-auto mb-6">
          <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500">
            <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
              Profile Pengguna
            </h1>
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto">
          {/* Card Profil dengan accent */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header dengan gradient subtle */}
            <div className="h-24 bg-gradient-to-r from-blue-500 to-blue-600"></div>
            
            <div className="px-8 pb-8">
              <div className="flex flex-col items-center text-center -mt-16">
                {/* Foto Profil dengan border */}
                <div className="relative mb-6">
                  <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-xl border-4 border-white overflow-hidden">
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>';
                      }}
                    />
                  </div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                </div>
                
                {/* Nama dengan style elegan */}
                <h2 className="text-2xl md:text-2xl font-bold text-gray-800 mb-2">
                  Muhammad Farhan Efendi
                </h2>
                
                {/* Divider line */}
                <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mb-4"></div>
                
                {/* NIM dengan card style */}
                <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-0 to-blue-100 rounded-xl border-2 border-blue-100 shadow-sm mb-4">
                  <span className="text-xl font-bold text-gray-800">21120123140181</span>
                </div>

                {/* 🔗 Link GitHub */}
                <a
                  href="https://github.com/FarhanEfendi21" // 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  <Github size={22} />
                  <span> GitHub</span>
                </a>

                {/* Decorative element */}
                <div className="mt-6 flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
