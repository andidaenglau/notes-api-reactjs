import React from 'react'

const Input = (props) => {
  const {name, className, type, placeholder, value, onChange, required} = props
  return (
    <div>
       <input 
            name={name}
            className={className}
            type={type}
            placeholder={placeholder}
            id={name}
            value={value}
            onChange={onChange}
            required={required}
       />
    </div>
  )
}

export default Input
