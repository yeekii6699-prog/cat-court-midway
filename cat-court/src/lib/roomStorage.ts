import { CourtRoomState } from "@/types/court";

export type StoredRoomState = CourtRoomState & {
  partnerA?: string;
  partnerB?: string;
  aStory?: string;
  bStory?: string;
};

const ROOM_KEY = "catCourtRoomState";

const readJson = () => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(ROOM_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredRoomState;
  } catch {
    return null;
  }
};

export const loadRoomState = () => readJson();

export const saveRoomState = (state?: StoredRoomState | null) => {
  if (typeof window === "undefined") return;
  if (!state) {
    localStorage.removeItem(ROOM_KEY);
    return;
  }
  localStorage.setItem(ROOM_KEY, JSON.stringify(state));
};

export const mergeRoomState = (patch: Partial<StoredRoomState>) => {
  if (typeof window === "undefined") return null;
  const current = readJson() || ({} as StoredRoomState);
  const next = { ...current, ...patch };
  localStorage.setItem(ROOM_KEY, JSON.stringify(next));
  return next;
};

export const clearRoomState = () => saveRoomState(null);
