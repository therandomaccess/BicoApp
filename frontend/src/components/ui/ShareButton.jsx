import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { cn } from '../../utils';

const ShareButton = ({ title, text, url, className }) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleShare = async (e) => {
    e.stopPropagation(); // Prevent card click event
    
    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || 'BicoApp İlanı',
          text: text || 'Bu çay toplama ilanına göz at!',
          url: url || window.location.href,
        });
        return;
      } catch (error) {
        // Share cancelled or failed, fallback to clipboard
        console.log('Share API skipped/failed:', error);
      }
    }

    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(
        `${title ? title + '\n' : ''}${text ? text + '\n' : ''}${url || window.location.href}`
      );
      setCopied(true);
      toast.success('Bağlantı kopyalandı 📋');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Kopyalama başarısız');
    }
  };

  return (
    <button
      onClick={handleShare}
      className={cn(
        "p-2 rounded-full transition-all duration-300 relative group",
        "bg-gray-50 dark:bg-gray-700 hover:bg-tea-50 dark:hover:bg-tea-900/40 text-gray-500 dark:text-gray-400 hover:text-tea-600 dark:hover:text-tea-400",
        className
      )}
      title="Paylaş"
    >
      {copied ? (
        <span className="text-tea-600 dark:text-tea-400 animate-scale-up">✅</span>
      ) : (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="group-hover:scale-110 transition-transform"
        >
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
      )}
    </button>
  );
};

export default ShareButton;
