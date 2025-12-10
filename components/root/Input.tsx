import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: string;
  placeholder?: string; 
}

const Input = <T extends InputProps>(props: T) => {
  return (
    <input {...props} />
  );
}

export default Input;