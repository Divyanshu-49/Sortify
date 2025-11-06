import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Home } from 'lucide-react';


const SortingVisualizer = ({ setCurrentPage }) => {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(50);
  const [speed, setSpeed] = useState(50);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [comparisons, setComparisons] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [totalSwaps, setTotalSwaps] = useState(0);
  
  const animationRef = useRef(null);
  const pausedRef = useRef(false);

  const algorithms = {
    bubble: {
      name: 'Bubble Sort',
      timeComplexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
      spaceComplexity: 'O(1)'
    },
    selection: {
      name: 'Selection Sort',
      timeComplexity: { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)' },
      spaceComplexity: 'O(1)'
    },
    insertion: {
      name: 'Insertion Sort',
      timeComplexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
      spaceComplexity: 'O(1)'
    },
    merge: {
      name: 'Merge Sort',
      timeComplexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)' },
      spaceComplexity: 'O(n)'
    },
    quick: {
      name: 'Quick Sort',
      timeComplexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)' },
      spaceComplexity: 'O(log n)'
    }
  };

  useEffect(() => {
    generateArray();
  }, [arraySize]);

  const generateArray = () => {
    const newArray = Array.from({ length: arraySize }, () => 
      Math.floor(Math.random() * 400) + 50
    );
    setArray(newArray);
    setComparisons([]);
    setSwaps([]);
    setSorted([]);
    setTotalSwaps(0);
  };

  const sleep = (ms) => {
    return new Promise(resolve => {
      const checkPause = () => {
        if (!pausedRef.current) {
          resolve();
        } else {
          setTimeout(checkPause, 100);
        }
      };
      setTimeout(checkPause, ms);
    });
  };

  const bubbleSort = async (arr) => {
    const newArr = [...arr];
    let swapCount = 0;
    
    for (let i = 0; i < newArr.length - 1; i++) {
      for (let j = 0; j < newArr.length - i - 1; j++) {
        if (!animationRef.current) return;
        
        setComparisons([j, j + 1]);
        await sleep((101 - speed) * 5);
        
        if (newArr[j] > newArr[j + 1]) {
          setSwaps([j, j + 1]);
          [newArr[j], newArr[j + 1]] = [newArr[j + 1], newArr[j]];
          swapCount++;
          setTotalSwaps(swapCount);
          setArray([...newArr]);
          await sleep((101 - speed) * 5);
        }
        setSwaps([]);
      }
      setSorted(prev => [...prev, newArr.length - 1 - i]);
    }
    setSorted(Array.from({ length: newArr.length }, (_, i) => i));
    setComparisons([]);
  };

  const selectionSort = async (arr) => {
    const newArr = [...arr];
    let swapCount = 0;
    
    for (let i = 0; i < newArr.length - 1; i++) {
      let minIdx = i;
      
      for (let j = i + 1; j < newArr.length; j++) {
        if (!animationRef.current) return;
        
        setComparisons([minIdx, j]);
        await sleep((101 - speed) * 5);
        
        if (newArr[j] < newArr[minIdx]) {
          minIdx = j;
        }
      }
      
      if (minIdx !== i) {
        setSwaps([i, minIdx]);
        [newArr[i], newArr[minIdx]] = [newArr[minIdx], newArr[i]];
        swapCount++;
        setTotalSwaps(swapCount);
        setArray([...newArr]);
        await sleep((101 - speed) * 5);
        setSwaps([]);
      }
      
      setSorted(prev => [...prev, i]);
    }
    setSorted(Array.from({ length: newArr.length }, (_, i) => i));
    setComparisons([]);
  };

  const insertionSort = async (arr) => {
    const newArr = [...arr];
    let swapCount = 0;
    setSorted([0]);
    
    for (let i = 1; i < newArr.length; i++) {
      let key = newArr[i];
      let j = i - 1;
      
      while (j >= 0) {
        if (!animationRef.current) return;
        
        setComparisons([j, j + 1]);
        await sleep((101 - speed) * 5);
        
        if (newArr[j] > key) {
          setSwaps([j, j + 1]);
          newArr[j + 1] = newArr[j];
          swapCount++;
          setTotalSwaps(swapCount);
          setArray([...newArr]);
          await sleep((101 - speed) * 5);
          setSwaps([]);
          j--;
        } else {
          break;
        }
      }
      newArr[j + 1] = key;
      setArray([...newArr]);
      setSorted(prev => [...prev, i]);
    }
    setComparisons([]);
  };

  const mergeSort = async (arr, start = 0, end = arr.length - 1) => {
    if (start >= end) return arr;
    
    const mid = Math.floor((start + end) / 2);
    await mergeSort(arr, start, mid);
    await mergeSort(arr, mid + 1, end);
    await merge(arr, start, mid, end);
    
    return arr;
  };

  const merge = async (arr, start, mid, end) => {
    const left = arr.slice(start, mid + 1);
    const right = arr.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;
    let swapCount = totalSwaps;
    
    while (i < left.length && j < right.length) {
      if (!animationRef.current) return;
      
      setComparisons([start + i, mid + 1 + j]);
      await sleep((101 - speed) * 5);
      
      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
        swapCount++; // This count is slightly conceptual for merge sort
      }
      
      setTotalSwaps(swapCount);
      setArray([...arr]);
      k++;
    }
    
    while (i < left.length) {
      arr[k] = left[i];
      setArray([...arr]);
      i++;
      k++;
    }
    
    while (j < right.length) {
      arr[k] = right[j];
      setArray([...arr]);
      j++;
      k++;
    }
    
    setComparisons([]);
  };

  const quickSort = async (arr, low = 0, high = arr.length - 1) => {
    if (low < high) {
      const pi = await partition(arr, low, high);
      await quickSort(arr, low, pi - 1);
      await quickSort(arr, pi + 1, high);
    }
    
    if (low === 0 && high === arr.length - 1) {
      setSorted(Array.from({ length: arr.length }, (_, i) => i));
    }
    
    return arr;
  };

  const partition = async (arr, low, high) => {
    const pivot = arr[high];
    let i = low - 1;
    let swapCount = totalSwaps;
    
    for (let j = low; j < high; j++) {
      if (!animationRef.current) return i + 1;
      
      setComparisons([j, high]);
      await sleep((101 - speed) * 5);
      
      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          setSwaps([i, j]);
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swapCount++;
          setTotalSwaps(swapCount);
          setArray([...newArr]);
          await sleep((101 - speed) * 5);
          setSwaps([]);
        }
      }
    }
    
    if (i + 1 !== high) {
      setSwaps([i + 1, high]);
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      swapCount++;
      setTotalSwaps(swapCount);
      setArray([...newArr]);
      await sleep((101 - speed) * 5);
      setSwaps([]);
    }
    
    setComparisons([]);
    return i + 1;
  };

  const startSorting = async () => {
    if (isRunning && isPaused) {
      pausedRef.current = false;
      setIsPaused(false);
      return;
    }
    
    setIsRunning(true);
    setIsPaused(false);
    animationRef.current = true;
    pausedRef.current = false;
    
    const arrCopy = [...array];
    
    switch(algorithm) {
      case 'bubble':
        await bubbleSort(arrCopy);
        break;
      case 'selection':
        await selectionSort(arrCopy);
        break;
      case 'insertion':
        await insertionSort(arrCopy);
        break;
      case 'merge':
        await mergeSort(arrCopy);
        setSorted(Array.from({ length: arrCopy.length }, (_, i) => i));
        break;
      case 'quick':
        await quickSort(arrCopy);
        break;
      default:
        break;
    }
    
    setIsRunning(false);
    animationRef.current = null;
  };

  const pauseSorting = () => {
    pausedRef.current = true;
    setIsPaused(true);
  };

  const stopSorting = () => {
    animationRef.current = null;
    pausedRef.current = false;
    setIsRunning(false);
    setIsPaused(false);
    generateArray();
  };

  return (
    <div className="min-h-screen p-8">
  <div className="max-w-7xl mx-auto">
    <div className="flex items-center justify-between mb-8">
      <h1 className="text-4xl font-bold text-green-200">Sorting Visualizer</h1>
      <button
        onClick={() => setCurrentPage('home')}
        className="bg-white bg-opacity-20 hover:bg-opacity-30 text-green-200 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <Home size={20} />
        Home
      </button>
    </div>

    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="text-green-200 text-sm mb-2 block">Algorithm</label>
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={isRunning}
            className="w-full bg-white bg-opacity-20 text-green-200 rounded-lg px-4 py-2"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="merge">Merge Sort</option>
            <option value="quick">Quick Sort</option>
          </select>
        </div>

        <div>
          <label className="text-green-200 text-sm mb-2 block">Array Size: {arraySize}</label>
          <input
            type="range"
            min="10"
            max="100"
            value={arraySize}
            onChange={(e) => setArraySize(parseInt(e.target.value))}
            disabled={isRunning}
            className="w-full"
          />
        </div>

        <div>
          <label className="text-green-200 text-sm mb-2 block">Speed: {speed}</label>
          <input
            type="range"
            min="1"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex items-end gap-2">
          <button
            onClick={isRunning ? (isPaused ? startSorting : pauseSorting) : startSorting}
            className="flex-1 bg-green-500 hover:bg-green-600 text-green-200 px-4 py-2 rounded-lg flex items-center justify-center gap-2"
          >
            {isRunning && !isPaused ? <Pause size={20} /> : <Play size={20} />}
            {isRunning && !isPaused ? 'Pause' : isPaused ? 'Resume' : 'Start'}
          </button>
          <button
            onClick={stopSorting}
            className="bg-red-500 hover:bg-red-600 text-green-200 px-4 py-2 rounded-lg disabled:opacity-50"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>
    </div>

    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-green-200">
        <div className="text-center">
          <div className="text-sm text-purple-200">Best Case</div>
          <div className="text-lg font-bold">{algorithms[algorithm].timeComplexity.best}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-purple-200">Average Case</div>
          <div className="text-lg font-bold">{algorithms[algorithm].timeComplexity.avg}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-purple-200">Worst Case</div>
          <div className="text-lg font-bold">{algorithms[algorithm].timeComplexity.worst}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-purple-200">Space Complexity</div>
          <div className="text-lg font-bold">{algorithms[algorithm].spaceComplexity}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-purple-200">Total Swaps</div>
          <div className="text-lg font-bold">{totalSwaps}</div>
        </div>
      </div>
    </div>

    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6">
      <div className="flex items-end justify-center h-96 gap-1">
        {array.map((value, idx) => (
          <div
            key={idx}
            style={{
              height: `${(value / 450) * 100}%`,
              width: `${100 / arraySize}%`,
              backgroundColor: sorted.includes(idx)
                ? '#10b981' // Green-500
                : swaps.includes(idx)
                ? '#ef4444' // Red-500
                : comparisons.includes(idx)
                ? '#f59e0b' // Amber-500
                : '#8b5cf6', // Violet-500
            }}
            className="transition-all duration-100"
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded"></div>
          <span className="text-green-200">Unsorted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded"></div>
          <span className="text-green-200">Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-green-200">Swapping</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-green-200">Sorted</span>
        </div>
      </div>
    </div>
  </div>
</div>

  );
};


export default SortingVisualizer