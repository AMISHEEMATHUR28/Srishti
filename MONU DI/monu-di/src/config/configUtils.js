export const isPlainObject = (value) =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

export const cloneConfig = (value) => JSON.parse(JSON.stringify(value));

export const mergeWithDefaults = (defaults, saved) => {
  if (Array.isArray(defaults)) {
    if (!Array.isArray(saved)) {
      return cloneConfig(defaults);
    }

    if (defaults.length === 0) {
      return cloneConfig(saved);
    }

    const firstDefault = defaults[0];
    const validItems = saved.filter((item) => {
      if (Array.isArray(firstDefault)) return Array.isArray(item);
      if (isPlainObject(firstDefault)) return isPlainObject(item);
      return typeof item === typeof firstDefault;
    });

    if (validItems.length === 0) {
      return cloneConfig(defaults);
    }

    if (isPlainObject(firstDefault) || Array.isArray(firstDefault)) {
      return validItems.map((item) => mergeWithDefaults(firstDefault, item));
    }

    return cloneConfig(validItems);
  }

  if (isPlainObject(defaults)) {
    const result = cloneConfig(defaults);

    if (!isPlainObject(saved)) {
      return result;
    }

    Object.entries(defaults).forEach(([key, defaultValue]) => {
      result[key] = mergeWithDefaults(defaultValue, saved[key]);
    });

    return result;
  }

  return typeof saved === typeof defaults ? saved : defaults;
};

export const readStoredConfig = (key, defaults) => {
  if (typeof window === "undefined" || !window.localStorage) {
    return cloneConfig(defaults);
  }

  const saved = window.localStorage.getItem(key);
  if (!saved) {
    return cloneConfig(defaults);
  }

  try {
    return mergeWithDefaults(defaults, JSON.parse(saved));
  } catch (error) {
    console.warn(`Ignoring invalid ${key} value in localStorage`, error);
    return cloneConfig(defaults);
  }
};
