import React, { useState, useEffect } from 'react';
import { getMotivationalQuote } from '../services/geminiService';

const MotivationalQuote: React.FC = () => {
  const [quote, setQuote] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchQuote = async () => {
      setLoading(true);
      try {
        const newQuote = await getMotivationalQuote();
        setQuote(newQuote);
      } catch (error) {
        console.error("Failed to fetch quote", error);
        setQuote("ابدأ يومك بتفاؤل، فكل صباح هو فرصة جديدة للنجاح.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-gradient-to-l from-teal-500 to-cyan-500 text-white rounded-xl shadow-lg p-6 text-center">
      {loading ? (
        <div className="animate-pulse h-6 bg-white/30 rounded-md w-3/4 mx-auto"></div>
      ) : (
        <p className="text-lg md:text-xl font-semibold">"{quote}"</p>
      )}
    </div>
  );
};

export default MotivationalQuote;
