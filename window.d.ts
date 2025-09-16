// window.d.ts
declare global {
  interface Window {
    ym: (a: number, b: string, c: string) => void;
  }
}

export {}; // Экспортируйте пустой объект, чтобы TS знал, что это модуль