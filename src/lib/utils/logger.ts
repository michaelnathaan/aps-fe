const isDev = process.env.NODE_ENV === "development";

export const logger = {
  log: (...args: any[]) => {
    if (isDev) console.log(...args);
  },

  warn: (...args: any[]) => {
    if (isDev) console.warn(...args);
  },

  error: (...args: any[]) => {
    // usually keep errors even in production
    console.error(...args);
  },

  debug: (...args: any[]) => {
    if (isDev) console.debug(...args);
  },
};