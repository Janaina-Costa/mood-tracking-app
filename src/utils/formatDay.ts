export default function FormattedDay() {
  const date = new Date().toLocaleString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const splitDate = date.split(' , ');
  const upperFirstString = splitDate[0].charAt(0).toUpperCase();

  return upperFirstString.concat(splitDate[0].slice(1));
}
