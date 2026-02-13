import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils';
import Input from './Input';

const AutocompleteInput = ({ 
  options = [], 
  value, 
  onChange, 
  placeholder, 
  icon,
  className 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    onChange(e);

    if (inputValue.length > 0) {
      const filtered = options.filter(option => 
        option.toLowerCase().includes(inputValue.toLowerCase())
      );
      setFilteredOptions(filtered);
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleOptionClick = (option) => {
    onChange({ target: { value: option } });
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <Input
        value={value}
        onChange={handleInputChange}
        placeholder={placeholder}
        icon={icon}
        className={className}
        onFocus={() => value && setIsOpen(true)}
      />
      
      {isOpen && filteredOptions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 max-h-60 overflow-auto animate-fade-in">
          {filteredOptions.map((option, index) => (
            <button
              key={index}
              className="w-full text-left px-4 py-3 hover:bg-tea-50 dark:hover:bg-tea-900/20 text-gray-700 dark:text-gray-300 transition-colors border-b last:border-0 border-gray-50 dark:border-gray-700/50"
              onClick={() => handleOptionClick(option)}
            >
              <div className="flex items-center gap-2">
                <span className="text-tea-500">📍</span>
                {option}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AutocompleteInput;
