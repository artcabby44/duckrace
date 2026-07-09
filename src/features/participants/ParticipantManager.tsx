import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Check, X, Users, Upload, Shuffle } from 'lucide-react';
import { useParticipantsStore } from '@/store/useParticipantsStore';
import { DuckSVG } from '@/components/DuckSVG';

const MAX_OPTIONS = [5, 10, 20, 50, 100];

const EXAMPLE_NAMES = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];

export function ParticipantManager() {
  const {
    participants,
    addParticipant,
    removeParticipant,
    editParticipant,
    bulkAdd,
    clearAll,
    maxParticipants,
    setMaxParticipants,
  } = useParticipantsStore();

  const [inputName, setInputName] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [bulkResult, setBulkResult] = useState<{ added: number; skipped: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!inputName.trim()) return;
    const ok = addParticipant(inputName);
    if (ok) {
      setInputName('');
      setErrorMsg('');
      inputRef.current?.focus();
    } else {
      if (participants.length >= maxParticipants) {
        setErrorMsg(`Maximum ${maxParticipants} participants reached.`);
      } else {
        setErrorMsg('Duplicate name — try a different one.');
      }
    }
  };

  const handleBulkAdd = () => {
    const names = bulkText.split('\n').filter((n) => n.trim());
    const result = bulkAdd(names);
    setBulkResult(result);
    if (result.added > 0) {
      setBulkText('');
    }
  };

  const handleEdit = (id: string) => {
    const ok = editParticipant(id, editValue);
    if (ok) {
      setEditId(null);
      setEditValue('');
    } else {
      setErrorMsg('Duplicate name.');
    }
  };

  const loadExample = () => {
    const result = bulkAdd(EXAMPLE_NAMES);
    setBulkResult(result);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/30">
            <Users className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Participants</h2>
            <p className="text-sm text-slate-400">
              {participants.length} / {maxParticipants} added
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={maxParticipants}
            onChange={(e) => setMaxParticipants(Number(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-amber-500"
            aria-label="Maximum participants"
          >
            {MAX_OPTIONS.map((n) => (
              <option key={n} value={n}>
                Max {n}
              </option>
            ))}
          </select>
          {participants.length > 0 && (
            <button
              onClick={clearAll}
              className="text-sm text-red-400 hover:text-red-300 px-3 py-1.5 rounded-lg border border-red-500/30 hover:border-red-500/60 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Add input */}
      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputName}
            onChange={(e) => { setInputName(e.target.value); setErrorMsg(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Enter participant name…"
            className="flex-1 bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
            maxLength={50}
            aria-label="Participant name"
          />
          <button
            onClick={handleAdd}
            disabled={!inputName.trim() || participants.length >= maxParticipants}
            className="px-4 py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold rounded-xl transition-colors flex items-center gap-2"
            aria-label="Add participant"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <AnimatePresence>
          {errorMsg && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-sm px-1"
            >
              {errorMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Bulk paste + example */}
      <div className="flex gap-2">
        <button
          onClick={() => setShowBulk(!showBulk)}
          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 border border-slate-700 hover:border-slate-500 rounded-xl transition-colors"
        >
          <Upload className="w-4 h-4" />
          Bulk paste
        </button>
        <button
          onClick={loadExample}
          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 border border-slate-700 hover:border-slate-500 rounded-xl transition-colors"
        >
          <Shuffle className="w-4 h-4" />
          Load examples
        </button>
      </div>

      <AnimatePresence>
        {showBulk && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="glass rounded-2xl p-4 space-y-3">
              <p className="text-sm text-slate-400">
                Paste names, one per line:
              </p>
              <textarea
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={"John\nMary\nJames\nAlice\nBob"}
                className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 h-32 resize-none focus:outline-none focus:border-amber-500 text-sm font-mono"
              />
              <div className="flex items-center justify-between">
                {bulkResult && (
                  <p className="text-sm text-emerald-400">
                    ✓ Added {bulkResult.added}
                    {bulkResult.skipped > 0 && (
                      <span className="text-slate-500"> · Skipped {bulkResult.skipped}</span>
                    )}
                  </p>
                )}
                <button
                  onClick={handleBulkAdd}
                  disabled={!bulkText.trim()}
                  className="ml-auto px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-semibold rounded-xl text-sm transition-colors"
                >
                  Add all
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Participant list */}
      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {participants.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-slate-600"
            >
              <div className="text-5xl mb-3">🦆</div>
              <p className="text-slate-500">No participants yet. Add some names above!</p>
            </motion.div>
          )}
          {participants.map((p, index) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 glass rounded-xl px-3 py-2 group"
            >
              {/* Lane number */}
              <span className="text-slate-600 text-xs w-5 text-right font-mono">{index + 1}</span>

              {/* Duck preview */}
              <div className="shrink-0">
                <DuckSVG appearance={p.appearance} size={40} />
              </div>

              {/* Name (editable) */}
              {editId === p.id ? (
                <div className="flex-1 flex gap-2 items-center">
                  <input
                    autoFocus
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleEdit(p.id);
                      if (e.key === 'Escape') setEditId(null);
                    }}
                    className="flex-1 bg-slate-800 border border-amber-500 text-white rounded-lg px-3 py-1 text-sm focus:outline-none"
                    maxLength={50}
                  />
                  <button
                    onClick={() => handleEdit(p.id)}
                    className="p-1.5 text-emerald-400 hover:text-emerald-300 rounded-lg"
                    aria-label="Save"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="p-1.5 text-slate-400 hover:text-slate-300 rounded-lg"
                    aria-label="Cancel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <span className="flex-1 text-white font-medium truncate">{p.name}</span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => { setEditId(p.id); setEditValue(p.name); }}
                      className="p-1.5 text-slate-400 hover:text-amber-400 rounded-lg"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeParticipant(p.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg"
                      aria-label={`Remove ${p.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {/* Color dot */}
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0 opacity-60"
                    style={{ background: p.appearance.colorHex }}
                  />
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
