import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import "./App.css";
import {
  addPrices,
  clearPrices,
  fetchPrices,
} from "./store/crypto-prices.slice";
import { addFavourite, removeFavourite } from "./store/favourites.slice";

function App() {
  const { prices, error } = useSelector((state) => (state as any).cryptoPrices);
  const favourites = useSelector((state) => (state as any).favourites.favs);
  const dispatch = useDispatch();

  // Local state for form inputs
  const [key, setKey] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim() && price.trim()) {
      const priceNumber = parseFloat(price);
      if (!isNaN(priceNumber)) {
        dispatch(addPrices([{ key: key.trim(), price: priceNumber }]));
        setKey("");
        setPrice("");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-semibold text-gray-900">
            Crypto Price Tracker
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Track and manage cryptocurrency prices
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form & Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Actions Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Actions
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => dispatch(fetchPrices() as any)}
                  className="w-full bg-gray-900 text-white py-2.5 px-4 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm font-medium"
                >
                  Fetch Prices
                </button>
                <button
                  onClick={() => dispatch(clearPrices())}
                  className="w-full bg-white text-gray-700 border border-gray-300 py-2.5 px-4 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm font-medium"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Add Price Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Add Price
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="key"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Cryptocurrency
                  </label>
                  <input
                    type="text"
                    id="key"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="e.g., BTC, ETH, SOL"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 text-sm"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    id="price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900 text-sm"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white py-2.5 px-4 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm font-medium"
                >
                  Add to List
                </button>
              </form>
            </div>

            {/* Favourites Card */}
            {favourites.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Favourites
                </h2>
                <div className="flex flex-wrap gap-2">
                  {favourites.map((el: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => dispatch(removeFavourite(el))}
                      className="inline-flex items-center px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                    >
                      {el}
                      <span className="ml-1.5 text-gray-400">×</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Price List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Price List
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  {prices.length} {prices.length === 1 ? "entry" : "entries"}
                </p>
              </div>
              <div className="p-6">
                {prices.length === 0 ? (
                  <div className="text-center py-12">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="mt-4 text-sm text-gray-500">
                      No prices added yet
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Add your first cryptocurrency price to get started
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {prices.map(
                      (
                        item: { key: string; price: number },
                        index: number
                      ) => (
                        <div
                          key={index}
                          onClick={() => dispatch(addFavourite(item.key))}
                          className="flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors border border-gray-100"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-gray-200">
                              <span className="text-sm font-semibold text-gray-700">
                                {item.key.substring(0, 2).toUpperCase()}
                              </span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {item.key}
                            </span>
                          </div>
                          <span className="text-lg font-semibold text-gray-900">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
