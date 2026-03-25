import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-80 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            style={{ height: '400px' }}
          >
            <div className="flex items-center justify-between p-4 bg-gray-950/50 border-b border-gray-800">
              <h3 className="font-semibold text-white">AI Assistant</h3>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto pt-6 text-sm text-gray-300">
              <div className="bg-brand-500/20 text-brand-100 p-3 rounded-lg rounded-tl-none mb-4 w-11/12">
                Hi! Ask me about inventory stock or warehouse data.
              </div>
            </div>
            <div className="p-3 bg-gray-950/50 border-t border-gray-800">
              <input
                type="text"
                placeholder="Type your message..."
                className="w-full bg-gray-800 text-white rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-brand-500/50"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-500 hover:bg-brand-600 active:scale-95 transition-all text-white rounded-full flex items-center justify-center shadow-lg"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};
