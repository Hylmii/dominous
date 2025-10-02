"use client";

import { useState } from "react";

type DominoCard = [number, number];

export default function DominoesApp() {
  // Default data from the example
  const defaultData: DominoCard[] = [
    [6, 1], [4, 3], [5, 1], [3, 4], [1, 1], [3, 4], [1, 2]
  ];

  const [dominoes, setDominoes] = useState<DominoCard[]>(defaultData);
  const [inputNumber, setInputNumber] = useState<string>("");

  // Count double numbers (where both numbers are the same)
  const countDoubleNumbers = (): number => {
    return dominoes.filter(([a, b]) => a === b).length;
  };

  // Calculate total of a domino card
  const calculateTotal = (domino: DominoCard): number => {
    return domino[0] + domino[1];
  };

  // Sort dominoes in ascending order
  const sortAscending = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = calculateTotal(a);
      const totalB = calculateTotal(b);
      if (totalA !== totalB) return totalA - totalB;
      // If totals are equal, sort by first number, then second number
      if (a[0] !== b[0]) return a[0] - b[0];
      return a[1] - b[1];
    });
    setDominoes(sorted);
  };

  // Sort dominoes in descending order
  const sortDescending = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = calculateTotal(a);
      const totalB = calculateTotal(b);
      if (totalA !== totalB) return totalB - totalA;
      // If totals are equal, sort by first number desc, then second number desc
      if (a[0] !== b[0]) return b[0] - a[0];
      return b[1] - a[1];
    });
    setDominoes(sorted);
  };

  // Flip all cards
  const flipCards = () => {
    const flipped = dominoes.map(([a, b]): DominoCard => [b, a]);
    setDominoes(flipped);
  };

  // Remove duplicates (same combination of numbers)
  const removeDuplicates = () => {
    const unique: DominoCard[] = [];
    const seen = new Set<string>();

    for (const domino of dominoes) {
      // Normalize the domino to handle [1,2] and [2,1] as the same
      const normalized = [Math.min(domino[0], domino[1]), Math.max(domino[0], domino[1])];
      const key = normalized.join(',');
      
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(domino);
      }
    }
    setDominoes(unique);
  };

  // Remove cards with specific total
  const removeByTotal = () => {
    const targetTotal = parseInt(inputNumber);
    if (isNaN(targetTotal)) return;
    
    const filtered = dominoes.filter(domino => calculateTotal(domino) !== targetTotal);
    setDominoes(filtered);
    setInputNumber("");
  };

  // Reset to default data
  const resetData = () => {
    setDominoes([...defaultData]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Dominoes</h1>
        
        {/* Source Data Display */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Source</h2>
          <div className="bg-gray-100 p-4 rounded border font-mono text-sm">
            [{dominoes.map(([a, b]) => `[${a},${b}]`).join(',')}]
          </div>
        </div>

        {/* Double Numbers Count */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Double Numbers</h2>
          <div className="text-3xl font-bold text-blue-600">
            {countDoubleNumbers()}
          </div>
        </div>

        {/* Domino Cards Visual Display */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {dominoes.map((domino, index) => (
              <div key={index} className="border-2 border-gray-400 rounded-lg p-4 bg-white shadow-lg">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 border border-gray-300 flex items-center justify-center text-xl font-bold">
                    {domino[0]}
                  </div>
                  <div className="text-gray-500">-</div>
                  <div className="w-12 h-12 border border-gray-300 flex items-center justify-center text-xl font-bold">
                    {domino[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Control Buttons */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={sortAscending}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Sort (ASC)
            </button>
            <button
              onClick={sortDescending}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Sort (DESC)
            </button>
            <button
              onClick={flipCards}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Flip
            </button>
            <button
              onClick={removeDuplicates}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Remove Dup
            </button>
            <button
              onClick={resetData}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Remove by Total Input */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <input
              type="number"
              value={inputNumber}
              onChange={(e) => setInputNumber(e.target.value)}
              placeholder="Input Number"
              className="border border-gray-300 rounded-lg px-4 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={removeByTotal}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
