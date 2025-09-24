import { hasRole, isExpert } from "../utils";

const isCSR = typeof window !== 'undefined';
const key = 'user-history-state';

type TState = {
  rangeId: number,
  start: string,
  duration: number, // asMinutes - полное количество минут (то есть, включая часы)
}

class UserHistory {
  save(state: TState) {
    if (!isCSR) return; // на этапе сервера нет localStorage
    localStorage.setItem(key, JSON.stringify(state));
  }

  clearState() {
    if (!isCSR) return; // на этапе сервера нет localStorage
    localStorage.removeItem(key);
  }

  getState() {
    if (!isCSR) return; // на этапе сервера нет localStorage
    // if (!isClient()) return;
    if (hasRole() && isExpert()) {
      this.clearState();
      return null;
    }
    const stateDataString = localStorage.getItem(key);
    return stateDataString ? JSON.parse(stateDataString) : null
  }
}

export const userHistory = new UserHistory()