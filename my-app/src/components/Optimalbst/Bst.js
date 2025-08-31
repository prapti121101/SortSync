import React, { useState } from 'react';
import './Bst.css';

const TreeNode = ({ element, left, right }) => {
  const hasChildren = left || right;
  const hasOnlyOneChild = (left && !right) || (!left && right);
  
  return (
    <div className="node">
      <div className="node__element">{element}</div>
      {hasChildren && (
        <div className={`node__children ${hasOnlyOneChild ? 'single-child' : ''}`}>
          {left && (
            <div className="child-container child-left">
              <TreeNode {...left} />
            </div>
          )}
          {right && (
            <div className="child-container child-right">
              <TreeNode {...right} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};


const Bst = () => {
  const [keyCount, setKeyCount] = useState(0);
  const [generatedValues, setGeneratedValues] = useState([]);
  const [bstRoot, setBstRoot] = useState(null);
  const [keys, setKeys] = useState([]);
  const [weights, setWeights] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleKeyCountChange = (event) => {
    const count = parseInt(event.target.value);
    
    if (count > 15) {
      alert('You can only enter up to 15 keys.');
      setKeyCount(0); // Reset the key count to 0 to clear the input field
      return;
    }
  
    setKeyCount(count);
    setKeys([]);
    setWeights([]);
  };

  const handleKeyChange = (index, event) => {
    const newKeys = [...keys];
    newKeys[index] = parseInt(event.target.value);
    setKeys(newKeys);
  };

  const handleWeightChange = (index, event) => {
    const newWeights = [...weights];
    newWeights[index] = parseInt(event.target.value);
    setWeights(newWeights);
  };

  const handleGenerateBST = async () => {
    if (keys.length !== keyCount || weights.length !== keyCount) {
      alert('Please provide all keys and weights.');
      return;
    }

    setIsGenerating(true);
    
    // Add a small delay to show loading animation
    await new Promise(resolve => setTimeout(resolve, 500));

    setGeneratedValues(keys);

    const generateOptimalBST = (keys, weights) => {
      const n = keys.length;
      const dp = Array.from(Array(n + 1), () => Array(n + 1).fill(0));

      const calculateSum = (weights, i, j) => {
        let sum = 0;
        for (let k = i; k <= j; k++) {
          sum += weights[k];
        }
        return sum;
      };

      for (let i = 0; i < n; i++) {
        dp[i][i] = weights[i];
      }

      for (let length = 2; length <= n; length++) {
        for (let i = 0; i <= n - length + 1; i++) {
          const j = i + length - 1;
          dp[i][j] = Number.POSITIVE_INFINITY;

          const sum = calculateSum(weights, i, j);

          for (let k = i; k <= j; k++) {
            const val = sum + (k > i ? dp[i][k - 1] : 0) + (k < j ? dp[k + 1][j] : 0);
            if (val < dp[i][j]) {
              dp[i][j] = val;
            }
          }
        }
      }

      const constructOptimalBST = (keys, weights, i, j) => {
        if (i > j) {
          return null;
        }

        let sum = 0;
        for (let k = i; k <= j; k++) {
          sum += weights[k];
        }

        let minValue = Number.POSITIVE_INFINITY;
        let rootIndex = -1;
        for (let k = i; k <= j; k++) {
          const cost = sum + (k > i ? dp[i][k - 1] : 0) + (k < j ? dp[k + 1][j] : 0);
          if (cost < minValue) {
            minValue = cost;
            rootIndex = k;
          }
        }

        const root = {
          element: keys[rootIndex],
          left: constructOptimalBST(keys, weights, i, rootIndex - 1),
          right: constructOptimalBST(keys, weights, rootIndex + 1, j),
        };

        return root;
      };

      const bstRootNode = constructOptimalBST(keys, weights, 0, n - 1);
      return bstRootNode;
    };

    const bstRootNode = generateOptimalBST(keys, weights);
    setBstRoot(bstRootNode);
    setIsGenerating(false);
  };

  return (
    <div className='bst-container'>
      <h1>Optimal Binary Search Tree</h1>
      
      <div className="input-section">
        <div className="key-count-section">
          <label className='label'>
            Number of Keys (max 15):
            <input className='nokey'
              type="number"
              value={keyCount}
              onChange={handleKeyCountChange}
              min="0"
              max="15"
              step="1"
              placeholder="0"
            />
          </label>
        </div>
        
        {Array.from({ length: keyCount }).map((_, index) => (
          <div key={index} className="input-row">
            <div className="input-group">
              <label className='label'>Key {index + 1}:</label>
              <input className='keyval'
                type="number"
                value={keys[index] || ''}
                onChange={(event) => handleKeyChange(index, event)}
                min="0"
                step="1"
                placeholder={`${index + 1}`}
              />
            </div>
            <div className="input-group">
              <label className='label'>Weight {index + 1}:</label>
              <input className='keyval'
                type="number"
                value={weights[index] || ''}
                onChange={(event) => handleWeightChange(index, event)}
                min="1"
                step="1"
                placeholder={`${index + 1}`}
              />
            </div>
          </div>
        ))}
        
        <div className="button-section">
          <button 
            id="createbtn" 
            onClick={handleGenerateBST}
            disabled={isGenerating}
            className={isGenerating ? 'generating' : ''}
          >
            {isGenerating ? 'Generating...' : 'Generate Optimal BST'}
          </button>
        </div>
      </div>

      {generatedValues.length > 0 && (
        <div className="container">
          <h2>Optimal BST Structure</h2>
          <div className="tree">
            {bstRoot && <TreeNode {...bstRoot} />}
          </div>
          
          <div className="tree-stats">
            <h3>Tree Information</h3>
            <p><strong>Total Nodes:</strong> {generatedValues.length}</p>
            <p><strong>Keys:</strong> [{generatedValues.join(', ')}]</p>
            <p><strong>Weights:</strong> [{weights.join(', ')}]</p>
            <p>This BST is optimized for weighted search frequency, minimizing the total search cost.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bst;