import React from 'react'
import Label from './Label';
import Input from './Input';

const InputForm = (props) => {
  
    const {label, htmlFor} = props;

  return (
    <div>
        <Label htmlFor={htmlFor}>{label}</Label>
        <Input 
            {...props}
        />
    </div>
  )
}

export default InputForm
