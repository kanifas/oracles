import { IClientBook } from '../types';
import { hasRole, isClient } from "../utils";

const isCSR = typeof window !== 'undefined';
const key = 'userStoryState';

type TState = {
  book: IClientBook,
  back: string
}

class UserStory {
  saveState(book: IClientBook, back: string) {
    if (!isCSR) return;
    if (hasRole()) return;
    localStorage.setItem(key, JSON.stringify({ book, back }))
  }

  clearState() {
    if (!isCSR) return;
    localStorage.removeItem(key)
  }

  getState() {
    if (!isCSR) return;
    if (!isClient()) return;
    const state: TState = JSON.parse(localStorage.getItem(key) || '')
    if (!state) return;
    // book.
    //
  }
}

export const userStory = new UserStory()