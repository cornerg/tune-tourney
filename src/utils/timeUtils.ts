import { getMonth } from "../models/types/Month.ts";

export const second = 1000;
export const minute = second * 60;
export const hour = minute * 60;
export const day = hour * 24;
export const week = day * 7;

export function formatDate(
  sourceDate: Date | string | number | null | undefined,
) {
  let date: Date = new Date();
  try {
    if (
      typeof (sourceDate as Date | null)?.getTime() === "function" &&
      sourceDate instanceof Date &&
      Object.prototype.toString.call(date) === "[object Date]"
    ) {
      date = sourceDate;
    } else if (
      typeof sourceDate === "string" ||
      typeof sourceDate === "number"
    ) {
      date = new Date(sourceDate);
    } else {
      date = new Date();
    }
  } catch (error) {
    console.error(error);
    date = new Date();
  }
  const year = date.getFullYear();
  const month = getMonth(date.getMonth() + 1);
  const day = date.getDate();
  return `${month.abbreviation} ${day}, ${year}`;
}
