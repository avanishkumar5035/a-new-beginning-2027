const KEYS = {
  NAME: 'anb2027_visitor_name',
  LADDOO_HIGH: 'anb2027_laddoo_high_score',
  WISHES: 'anb2027_saved_wishes',
  SAVED_RESOLUTION: 'anb2027_saved_resolution',
  WHEEL_HISTORY: 'anb2027_last_fortune',
};

export function loadItem(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const storage = {
  getName: () => loadItem(KEYS.NAME, ''),
  setName: (name) => saveItem(KEYS.NAME, name),

  getLaddooHighScore: () => loadItem(KEYS.LADDOO_HIGH, 0),
  setLaddooHighScore: (score) => saveItem(KEYS.LADDOO_HIGH, score),

  getWishes: () => loadItem(KEYS.WISHES, []),
  addWish: (wishObj) => {
    const existing = loadItem(KEYS.WISHES, []);
    const updated = [wishObj, ...existing].slice(0, 20);
    saveItem(KEYS.WISHES, updated);
    return updated;
  },
  clearWishes: () => saveItem(KEYS.WISHES, []),

  getSavedResolution: () => loadItem(KEYS.SAVED_RESOLUTION, null),
  setSavedResolution: (res) => saveItem(KEYS.SAVED_RESOLUTION, res),

  getLastFortune: () => loadItem(KEYS.WHEEL_HISTORY, null),
  setLastFortune: (fortune) => saveItem(KEYS.WHEEL_HISTORY, fortune),
};
