import { useEffect, useRef } from 'react';

import FormattedDay from '../../utils/formatDay';

interface IProps {
  userName: string;
}

export default function GreetingSection({ userName = '' }: IProps) {
  const prevDateRef = useRef('');

  const today = FormattedDay();

  useEffect(() => {
    prevDateRef.current = today;
  }, [today]);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-preset-4">
        <h6 className="flex wrap-break-word text-center text-blue-600 font-bold">
          Hello <span> , {userName}!</span>
        </h6>
      </div>
      <div className="mb-4">
        <h3 className="flex wrap-break-word text-center text-neutral-900 text-preset-1-mobile font-bold">
          How are you feeling today?
        </h3>
      </div>
      <div>
        <span className="flex wrap-break-word text-center text-preset-6 text-neutral-600">
          {' '}
          {today}{' '}
        </span>
      </div>
    </div>
  );
}
