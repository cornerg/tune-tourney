export interface Month {
  number: number;
  name: string;
  abbreviation: string;
}

export const monthJan: Month = {
  number: 1,
  name: "January",
  abbreviation: "Jan",
};
export const monthFeb: Month = {
  number: 2,
  name: "February",
  abbreviation: "Feb",
};
export const monthMar: Month = {
  number: 3,
  name: "March",
  abbreviation: "Mar",
};
export const monthApr: Month = {
  number: 4,
  name: "April",
  abbreviation: "Apr",
};
export const monthMay: Month = {
  number: 5,
  name: "May",
  abbreviation: "May",
};
export const monthJun: Month = {
  number: 6,
  name: "June",
  abbreviation: "Jun",
};
export const monthJul: Month = {
  number: 7,
  name: "July",
  abbreviation: "Jul",
};
export const monthAug: Month = {
  number: 8,
  name: "August",
  abbreviation: "Aug",
};
export const monthSept: Month = {
  number: 9,
  name: "September",
  abbreviation: "Sept",
};
export const monthOct: Month = {
  number: 10,
  name: "October",
  abbreviation: "October",
};
export const monthNov: Month = {
  number: 11,
  name: "November",
  abbreviation: "Nov",
};
export const monthDec: Month = {
  number: 12,
  name: "December",
  abbreviation: "Dec",
};

export const months: Month[] = [
  monthJan,
  monthFeb,
  monthMar,
  monthApr,
  monthMay,
  monthJun,
  monthJul,
  monthAug,
  monthSept,
  monthOct,
  monthNov,
  monthDec,
];

export function getMonth(value: string | number | null | undefined) {
  if (!value) return monthJan;
  return (
    months.find(
      (month) =>
        month.number === value ||
        month.name === value ||
        month.abbreviation === value,
    ) ?? monthJan
  );
}
