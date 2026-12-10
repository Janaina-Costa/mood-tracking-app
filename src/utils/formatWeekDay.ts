export default function FormateDay(date: string) {
  const splitDate = date.split(' , ');
  const upperFirstString = splitDate[0].charAt(0).toUpperCase();

  return upperFirstString.concat(splitDate[0].slice(1));
}
