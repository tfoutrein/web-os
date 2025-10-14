import { useState } from 'react';
import type { ApplicationProps } from '../../types/application.types';

export const Calculator = (_props: ApplicationProps) => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);

  const handleNumber = (num: string) => {
    setDisplay(display === '0' ? num : display + num);
  };

  const handleOperation = (op: string) => {
    setPreviousValue(parseFloat(display));
    setOperation(op);
    setDisplay('0');
  };

  const handleEquals = () => {
    if (previousValue === null || operation === null) return;

    const current = parseFloat(display);
    let result = 0;

    switch (operation) {
      case '+':
        result = previousValue + current;
        break;
      case '-':
        result = previousValue - current;
        break;
      case '*':
        result = previousValue * current;
        break;
      case '/':
        result = previousValue / current;
        break;
    }

    setDisplay(result.toString());
    setPreviousValue(null);
    setOperation(null);
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
  };

  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+'
  ];

  return (
    <div className="h-full p-4 bg-gray-100">
      <div className="max-w-md mx-auto">
        {/* Display */}
        <div className="bg-gray-800 text-white text-right p-4 rounded-lg mb-4">
          <div className="text-3xl font-mono">{display}</div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === '=') handleEquals();
                else if (['+', '-', '*', '/'].includes(btn)) handleOperation(btn);
                else handleNumber(btn);
              }}
              className={`p-4 rounded-lg font-semibold text-lg transition-colors ${
                btn === '='
                  ? 'bg-blue-500 hover:bg-blue-600 text-white'
                  : ['+', '-', '*', '/'].includes(btn)
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : 'bg-white hover:bg-gray-200'
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Clear Button */}
        <button
          onClick={handleClear}
          className="w-full mt-2 p-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

