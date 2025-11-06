import HomePage from "./Home";
import SortingVisualizer from "./Sorting";

import { useState } from "react";
const AlgoVisualizer = () => {
  const [currentPage, setCurrentPage] = useState('home');

  return (
   <div className="min-h-screen bg-linear-to-br from-indigo-900 via-purple-900 to-pink-900 text-white font-sans">
{currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
 {currentPage === 'sorting' && <SortingVisualizer setCurrentPage={setCurrentPage} />}
      {currentPage === 'pathfinding' && <PathfindingVisualizer setCurrentPage={setCurrentPage} />}
 </div>
     
    
  );
};
export default AlgoVisualizer;