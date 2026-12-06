const storage = () => {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
};

export const readPreference = (key: string) => {
  try {
    return storage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
};

export const writePreference = (key: string, value: string) => {
  try {
    storage()?.setItem(key, value);
  } catch {
    return;
  }
};
