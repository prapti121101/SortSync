import React, { useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

const SortingChart = ({ 
  array, 
  colorKey, 
  onArrayChange, 
  isEditable = true,
  title = "Sorting Visualization" 
}) => {
  const chartRef = useRef();
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleEditSubmit = (index) => {
    const newValue = parseInt(editValue);
    if (!isNaN(newValue) && newValue >= 1 && newValue <= 200) {
      onArrayChange(index, newValue);
    }
    setEditingIndex(null);
    setEditValue('');
  };

  const handleEditCancel = () => {
    setEditingIndex(null);
    setEditValue('');
  };

  const handleKeyPress = (e, index) => {
    if (e.key === 'Enter') {
      handleEditSubmit(index);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  // Orange Black Theme - Enhanced color mapping with solid colors (Chart.js compatible)
  const getBarColor = (colorIndex) => {
    switch (colorIndex) {
      case 0: return '#ff6b35'; // Default - theme orange
      case 1: return '#ffb347'; // Processing - lighter orange
      case 2: return '#ff8c42'; // Sorted - bright orange
      case 3: return '#ffd700'; // Pivot/Special - golden
      default: return '#ff6b35';
    }
  };

  const getBorderColor = (colorIndex) => {
    switch (colorIndex) {
      case 0: return '#ff8c42';
      case 1: return '#ffb347';
      case 2: return '#ffb347';
      case 3: return '#ffd700';
      default: return '#ff8c42';
    }
  };

  const data = {
    labels: array.map((_, index) => `${index + 1}`),
    datasets: [
      {
        label: 'Values',
        data: array,
        backgroundColor: array.map((_, index) => getBarColor(colorKey[index] || 0)),
        borderColor: array.map((_, index) => getBorderColor(colorKey[index] || 0)),
        borderWidth: 2,
        borderRadius: {
          topLeft: 8,
          topRight: 8,
          bottomLeft: 0,
          bottomRight: 0,
        },
        borderSkipped: false,
        maxBarThickness: 30,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: 0,
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        enabled: false, // Disable tooltips since we'll show values on bars
      },
      datalabels: {
        display: true,
        color: 'white',
        font: {
          weight: 'bold',
          size: 14,
        },
        formatter: (value, context) => {
          const index = context.dataIndex;
          return editingIndex === index ? '' : value; // Hide value when editing
        },
        anchor: 'center',
        align: 'center',
        textStrokeColor: 'rgba(0, 0, 0, 0.8)',
        textStrokeWidth: 1,
      },
    },
    scales: {
      x: {
        display: true,
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.8)',
          font: {
            size: 12,
          },
        },
        categoryPercentage: 0.8, // Controls spacing between bar groups
        barPercentage: 0.3,      // Controls individual bar width
      },
      y: {
        display: true,
        beginAtZero: true,
        max: 200,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.8)',
          font: {
            size: 12,
          },
        },
      },
    },
    onClick: isEditable ? (event, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        setEditingIndex(index);
        setEditValue(array[index].toString());
      }
    } : undefined,
    animation: {
      duration: 300,
      easing: 'easeInOutQuart',
    },
    elements: {
      bar: {
        borderRadius: 4,
      },
    },
  };

  const getBarPosition = (index) => {
    if (!chartRef.current) return { left: 0, top: 0 };
    
    const chart = chartRef.current;
    const meta = chart.getDatasetMeta(0);
    const bar = meta.data[index];
    
    if (!bar) return { left: 0, top: 0 };
    
    return {
      left: bar.x - 25, // Center the input (50px width / 2)
      top: bar.y - 10,  // Position slightly above center
    };
  };

  return (
    <div style={{ 
      height: '320px', 
      width: '100%',
      padding: '1.5rem',
      background: 'linear-gradient(145deg, rgba(20, 20, 20, 0.98), rgba(35, 35, 35, 0.98))',
      borderRadius: '24px',
      border: '1px solid rgba(255, 107, 53, 0.3)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 8px 16px rgba(255, 107, 53, 0.15), inset 0 1px 0 rgba(255, 107, 53, 0.1)',
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(10px)',
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '5px',
        background: 'linear-gradient(90deg, #ff6b35 0%, #f7931e 50%, #ffb347 100%)',
        borderRadius: '24px 24px 0 0',
        boxShadow: '0 2px 8px rgba(255, 107, 53, 0.4)',
      }} />
      
      {/* Enhanced decorative elements */}
      <div style={{
        position: 'absolute',
        top: '15px',
        right: '20px',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
        boxShadow: '0 2px 4px rgba(255, 107, 53, 0.3)',
      }} />
      <div style={{
        position: 'absolute',
        top: '15px',
        right: '35px',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #ff8c42, #ff6b35)',
        boxShadow: '0 2px 4px rgba(255, 140, 66, 0.3)',
      }} />
      <div style={{
        position: 'absolute',
        top: '15px',
        right: '50px',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #ffb347, #ff8c42)',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      }} />
      
      <div style={{ position: 'relative', height: '100%' }}>
        <Bar ref={chartRef} data={data} options={options} />
        
        {/* Floating input for editing */}
        {editingIndex !== null && (
          <input
            type="number"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => handleKeyPress(e, editingIndex)}
            onBlur={() => handleEditSubmit(editingIndex)}
            min="1"
            max="200"
            autoFocus
            style={{
              position: 'absolute',
              ...getBarPosition(editingIndex),
              width: '50px',
              height: '25px',
              textAlign: 'center',
              border: '2px solid #667eea',
              borderRadius: '4px',
              background: 'white',
              color: '#1f2937',
              fontWeight: 'bold',
              fontSize: '12px',
              zIndex: 1000,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            }}
          />
        )}
      </div>
    </div>
  );
};

export default SortingChart;
