import { Dayjs } from "dayjs";

export const toRoundedMinutes = (date: Dayjs) => {
  const roundedMinutes = Math.round(Number(date.format('mm')) / 10) * 10;
  return date.minute(roundedMinutes);
}