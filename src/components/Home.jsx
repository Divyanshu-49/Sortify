
const HomePage = ({ setCurrentPage }) => {
 return (
 <div className="min-h-screen flex items-center justify-center p-8">
 <div className="text-center">
 <h1 className="text-6xl font-bold text-white mb-4">Algorithm Visualizer</h1>
<p className="text-xl text-purple-200 mb-12">Choose a visualization type</p>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
  <div 
           onClick={() => setCurrentPage('sorting')}
            // CHANGED: `transition-all` is now just `transition`
 className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 cursor-pointer transform hover:scale-105 transition duration-300 border border-white border-opacity-20 hover:bg-opacity-20"
 >
<div className="text-6xl mb-4">📊</div>
 <h2 className="text-3xl font-bold text-red-500 mb-4">Sorting Algorithms</h2>
 <p className="text-purple-200">Visualize Bubble Sort, Merge Sort, Quick Sort and more</p>
</div>
 <div 
onClick={() => setCurrentPage('pathfinding')}
            // CHANGED: `transition-all` is now just `transition`
 className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 cursor-pointer transform hover:scale-105 transition duration-300 border border-white border-opacity-20 hover:bg-opacity-20"
 >
<div className="text-6xl mb-4">🗺️</div>
<h2 className="text-3xl font-bold text-red-500 mb-4">Pathfinding Algorithms</h2>
 <p className="text-purple-200">Visualize Dijkstra's algorithm in action</p>
 </div>
 </div>
 </div>
 </div>
 );
};
export default HomePage;