const isCSR = typeof window !== 'undefined';
const key = 'user-history-state';

type TState = {
  book?: {
    rangeId: number,
    start: string,
    duration: number, // asMinutes - полное количество минут (то есть, включая часы)
  },
  balance?: number
}

class UserHistory {
  save(state: TState) {
    if (!isCSR) return; // на этапе сервера нет localStorage
    const storageState = this.getState();
    const newState = {
      ...storageState,
      ...state,
    }
    localStorage.setItem(key, JSON.stringify(newState));
  }

  clearBook() {
    if (!isCSR) return; // на этапе сервера нет localStorage
    const storageState = this.getState();
    delete storageState.book;
    this.save(storageState);
  }

  clearBalance() {
    if (!isCSR) return; // на этапе сервера нет localStorage
    const storageState = this.getState();
    delete storageState.balance;
    this.save(storageState);
  }

  getState() {
    if (!isCSR) return; // на этапе сервера нет localStorage
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify({}));
    }
    return JSON.parse(localStorage.getItem(key)!)
  }
}

export const userHistory = new UserHistory()