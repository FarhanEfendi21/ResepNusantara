// src/pages/MinumanPage.jsx
import { useState, useEffect } from 'react';
import { Search, X, Heart, HeartOff } from 'lucide-react';
import { ResepMinuman } from '../data/minuman';
import RecipeGrid from '../components/minuman/RecipeGrid';
import RecipeDetailModal from '../components/minuman/RecipeDetailModal'; // ✅ gunakan modal minuman

export default function MinumanPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]); // ✅ daftar favorit
  const [showFavorites, setShowFavorites] = useState(false); // ✅ mode lihat favorit
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;
  const minItems = 6;
  const allMinuman = Object.values(ResepMinuman.resep);

  // ✅ Ambil favorit dari localStorage saat pertama kali load
  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('drinkFavorites')) || [];
    setFavorites(storedFavorites);
  }, []);

  // ✅ Filter hasil berdasarkan pencarian dan mode favorit
  useEffect(() => {
    let results = allMinuman;

    if (showFavorites) {
      results = results.filter((r) => favorites.some((f) => f.name === r.name));
    }

    if (searchQuery.trim() !== '') {
      const lowercasedQuery = searchQuery.toLowerCase();
      results = results.filter((recipe) =>
        recipe.name.toLowerCase().includes(lowercasedQuery)
      );
    }

    setFilteredRecipes(results);
    setCurrentPage(1);
  }, [searchQuery, showFavorites, favorites]);

  const handleClearSearch = () => setSearchQuery('');

  // ✅ Fungsi menambah / menghapus favorit
  const toggleFavorite = (recipe) => {
    let updatedFavorites;
    if (favorites.some((fav) => fav.name === recipe.name)) {
      // jika sudah ada, hapus
      updatedFavorites = favorites.filter((fav) => fav.name !== recipe.name);
    } else {
      // jika belum ada, tambahkan
      updatedFavorites = [...favorites, recipe];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem('drinkFavorites', JSON.stringify(updatedFavorites));
  };

  // ✅ Pagination logic
  const usePagination = filteredRecipes.length > minItems;
  const totalPages = usePagination
    ? Math.ceil(filteredRecipes.length / itemsPerPage)
    : 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRecipes = usePagination
    ? filteredRecipes.slice(startIndex, startIndex + itemsPerPage)
    : filteredRecipes;

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-cyan-50 pb-20 md:pb-8 font-[Poppins]">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* 🔹 Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Resep Minuman Segar
          </h1>

          {/* 🔹 Tombol Lihat Favorit */}
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md border transition-all ${
              showFavorites
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {showFavorites ? (
              <>
                <HeartOff className="w-5 h-5" /> Tampilkan Semua
              </>
            ) : (
              <>
                <Heart className="w-5 h-5 text-red-500" /> Lihat Favorit (
                {favorites.length})
              </>
            )}
          </button>
        </div>

        {/* 🔹 Search Bar */}
        <div className="mb-8">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                showFavorites
                  ? 'Cari di daftar favorit...'
                  : 'Cari resep minuman...'
              }
              className="w-full pl-12 pr-12 py-4 text-gray-800 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all shadow-sm"
            />

            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {searchQuery && (
            <div className="mt-3 text-sm text-gray-600">
              Menampilkan{' '}
              <span className="font-semibold text-green-600">
                {filteredRecipes.length}
              </span>{' '}
              hasil
              {filteredRecipes.length === 0 && (
                <span className="ml-1">
                  - Tidak ada resep yang ditemukan untuk "{searchQuery}"
                </span>
              )}
            </div>
          )}
        </div>

        {/* 🔹 Recipe Grid */}
        <RecipeGrid
          recipes={currentRecipes}
          onRecipeClick={setSelectedRecipe}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />

        {/* 🔹 Pagination Controls */}
        {usePagination && totalPages > 1 && (
          <div className="flex justify-center items-center mt-8 space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border bg-white text-gray-600 disabled:opacity-50 hover:bg-green-100"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-4 py-2 rounded-lg border ${
                  currentPage === index + 1
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-green-100'
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border bg-white text-gray-600 disabled:opacity-50 hover:bg-green-100"
            >
              Next
            </button>
          </div>
        )}
      </main>

      {/* 🔹 Detail Modal */}
      <RecipeDetailModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}
