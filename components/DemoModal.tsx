import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { EXTERNAL_LINKS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="text-lg font-bold text-gray-900">Live Payment Demo</h3>
            <button 
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 flex flex-col items-center">
            <p className="text-sm text-gray-600 mb-6 text-center">
              Scan this QR code with any UPI app (PhonePe, Paytm, GPay) to test the integration instantly.
            </p>
            
            <div className="relative w-64 h-64 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
               {/* Using iframe to load the actual demo PHP page provided */}
               <iframe 
                src={EXTERNAL_LINKS.DEMO_QR} 
                title="Demo QR"
                className="w-full h-full border-0"
                scrolling="no"
               />
            </div>

            <div className="mt-6 w-full">
              <a 
                href={EXTERNAL_LINKS.DEMO_QR} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center w-full px-4 py-3 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
              >
                Open Demo Page <ExternalLink size={16} className="ml-2" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
