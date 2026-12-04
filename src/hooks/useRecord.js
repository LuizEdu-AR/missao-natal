import { useState, useCallback } from 'react';
import { readRecord, saveRecord } from '../services/recordStorage.js';
export function useRecord() {
  const [best, setBest] = useState(readRecord);
  const updateRecord = useCallback(score => {
    const next = Math.max(readRecord(), score);
    saveRecord(next);
    setBest(previous => Math.max(previous, next));
  }, []);
  return { best, updateRecord };
}
