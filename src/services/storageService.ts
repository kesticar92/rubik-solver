import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HistoryEntry } from '../types/solution';
import { STORAGE_KEYS } from '../constants/cube';
import { AppError } from '../utils/errors';

export async function loadHistory(): Promise<HistoryEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    throw new AppError(
      'STORAGE_ERROR',
      'No se pudo cargar el historial.',
      error instanceof Error ? error.message : undefined,
    );
  }
}

export async function saveHistory(entries: HistoryEntry[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(entries));
  } catch (error) {
    throw new AppError(
      'STORAGE_ERROR',
      'No se pudo guardar el historial.',
      error instanceof Error ? error.message : undefined,
    );
  }
}

export async function addHistoryEntry(entry: HistoryEntry): Promise<HistoryEntry[]> {
  const current = await loadHistory();
  const updated = [entry, ...current].slice(0, 50);
  await saveHistory(updated);
  return updated;
}

export async function removeHistoryEntry(id: string): Promise<HistoryEntry[]> {
  const current = await loadHistory();
  const updated = current.filter((e) => e.id !== id);
  await saveHistory(updated);
  return updated;
}

export async function clearHistory(): Promise<void> {
  await saveHistory([]);
}
