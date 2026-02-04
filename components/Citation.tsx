import React from 'react';
import { Copy } from 'lucide-react';

const Citation: React.FC = () => {
  const bibtex = `@article{YourName2025Dataset,
  title={A Large-Scale Open-Source Dataset for Multimodal Sensing},
  author={Lastname, Firstname and Other, Author},
  journal={IEEE Transactions on Wireless Communications},
  year={2025},
  publisher={IEEE}
}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 md:p-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">
          License and Citation
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* License Info */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">License</h3>
            <p className="text-slate-600 mb-4">
              This dataset is licensed under <span className="font-semibold text-slate-800">CC BY-NC-SA 4.0</span>. 
              You are free to share and adapt the material for non-commercial purposes, provided you give appropriate credit.
            </p>
            <div className="inline-flex items-center space-x-2 text-sm text-teal-600 font-medium cursor-pointer hover:underline">
              <span>View Full License Agreement &rarr;</span>
            </div>
          </div>

          {/* Bibtex Block */}
          <div>
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-slate-800">BibTeX</h3>
                <button className="text-xs flex items-center gap-1 text-slate-500 hover:text-teal-600 transition-colors" onClick={() => navigator.clipboard.writeText(bibtex)}>
                    <Copy size={14} /> Copy
                </button>
             </div>
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto relative group">
              <pre className="text-teal-100 text-sm font-mono leading-relaxed">
                {bibtex}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Citation;