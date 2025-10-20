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
    <div className="min-h-screen p-4 flex gap-8 items-start">
      <div className="flex flex-col gap-4">
        <h1 className="text-lg">Favourites</h1>
        {favourites.map((el: string) => (
          <div
            className="bg-white text-black p-2"
            onClick={() => dispatch(removeFavourite(el))}
          >
            {el}
          </div>
        ))}
      </div>
      <div className="w-md mx-auto rounded-lg shadow-md p-6 text-white">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => dispatch(fetchPrices() as any)}
            className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
          >
            Fetch Prices
          </button>
          <button
            onClick={() => dispatch(clearPrices())}
            className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
          >
            Clear all entries
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}
        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label htmlFor="key" className="block text-sm font-medium mb-1">
              Key
            </label>
            <input
              type="text"
              id="key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Enter crypto key"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium  mb-1">
              Price
            </label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Add Price
          </button>
        </form>

        {/* Price List */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Price List</h2>
          {prices.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No prices added yet
            </p>
          ) : (
            <div className="space-y-2">
              {prices.map(
                (item: { key: string; price: number }, index: number) => (
                  <div
                    onClick={() => dispatch(addFavourite(item.key))}
                    key={index}
                    className="flex justify-between items-center p-3 bg-gray-100 rounded-md"
                  >
                    <span className="font-medium text-gray-800">
                      {item.key}
                    </span>
                    <span className="text-green-600 font-semibold">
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
  );
}

export default App;
