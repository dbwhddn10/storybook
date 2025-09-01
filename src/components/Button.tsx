import React from 'react';

type Props = {
  label: string;
};

export const Button: React.FC<Props> = ({ label }: Props) => {
  return (
    <button type="button" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
      {label}
    </button>
  );
};

export default Button;
