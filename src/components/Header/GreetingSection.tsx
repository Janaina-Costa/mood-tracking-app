import { useEffect, useRef } from 'react';

import FormateWeekday from '../../utils/formatWeekDay';

interface IProps {
  userName: string;
}

export default function GreetingSection({ userName = '' }: IProps) {
  const prevDateRef = useRef('');

  const today = FormateWeekday();

  useEffect(() => {
    prevDateRef.current = today;
  }, [today]);

  return (
    <div>
      <div>
        <h6>
          Hello, <span>{userName}</span>
        </h6>
      </div>
      <div>
        <h3>How are you feeling today?</h3>
      </div>
      <div>
        <p>
          <span> {today} </span>
        </p>
      </div>
    </div>
  );
}
