
import React, { useState } from 'react';
import { Account } from '../types';

interface TransferModalProps {
  accounts: Account[];
  onClose: () => void;
  onTransfer: (data: { amount: number, fromId: string, toId: string, description: string }) => void;
}

const TransferModal: React.FC<TransferModalProps> = ({ accounts, onClose, onTransfer }) => {
  const [amount, setAmount] = useState('');
  const [fromId, setFromId] = useState(accounts[0]?.id || '');
  const [toId, setToId] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !fromId || !toId) return;
    onTransfer({
      amount: parseFloat(amount),
      fromId,
      toId,
      description
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-xl font-bold text-slate-900">New Transfer</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">From Account</label>
            <select 
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>{acc.type} - ₹{acc.balance.toLocaleString()}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">To Account / Recipient</label>
            <input 
              type="text" 
              placeholder="Account number or name"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Amount (₹)</label>
            <input 
              type="number" 
              placeholder="0.00"
              className="w-full px-4 py-3 text-2xl font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
            <input 
              type="text" 
              placeholder="What's this for?"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl mt-4 transition-all"
          >
            Confirm Transfer
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransferModal;
