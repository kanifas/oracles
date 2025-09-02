import dayjs from 'dayjs'
import { IExpert } from "../types";

export const isOnline = (expert: IExpert): boolean => {
  return expert.schedule.some(range => {
    if (dayjs().isAfter(dayjs(range.start)) && dayjs().isBefore(dayjs(range.end))) {
      return true
    }
  });
}