import { ButtonHTMLAttributes } from 'react';

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  textLabel: string;
}

export default function Button({ ...props }: IProps) {
  return (
    <div className="flex  justify-center mt-12">
      <button
        type={props.type}
        onClick={props.onClick}
        className={`${props.className}
				flex items-center justify-center py-4 px-8
			 bg-blue-600 hover:bg-blue-700 hover:ease-in-out hover:duration-300
			  focus:outline-blue-600 focus:outline-2 focus:outline-offset-2 text-neutral-0 rounded-10
			 text-preset-5 box-content cursor-pointer `}
      >
        {props.textLabel}
      </button>
    </div>
  );
}
