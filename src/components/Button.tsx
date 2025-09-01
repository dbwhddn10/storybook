import React from 'react';

type Props = {
  label: string;
};

export const Button: React.FC<Props> = ({ label }: Props) => {
  return (
    <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
      {label}
    </button>
  );
};

export default Button;
