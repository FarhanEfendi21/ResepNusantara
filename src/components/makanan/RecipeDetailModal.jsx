// src/components/makanan/RecipeDetailModal.jsx
import { X } from "lucide-react";

export default function RecipeDetailModal({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white max-w-2xl w-full rounded-2xl shadow-lg p-6 relative overflow-y-auto max-h-[90vh]">
        {/* Tombol close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Gambar */}
        <img
          src={recipe.image_url}
          alt={recipe.name}
          className="w-full h-64 object-cover rounded-xl mb-4"
        />

        {/* Judul */}
        <h2 className="text-2xl font-bold mb-2">{recipe.name}</h2>

        {/* Bahan */}
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Bahan:</h3>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        {/* Langkah */}
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Langkah:</h3>
        <ol className="list-decimal list-inside text-gray-700 space-y-1">
          {recipe.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
