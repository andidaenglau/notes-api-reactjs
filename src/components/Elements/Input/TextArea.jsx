import React from 'react'

const TextArea = (props) => {
  const {htmlFor, label, name, className, type, placeholder, required, value, onChange} = props;
  return (
    <div>
         <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 py-1">{label}</label>
         <textarea
            name={name}
            placeholder={placeholder}
            className={className}
            value={value}
            onChange={onChange}
            required={required}
            id={name}
          />
    </div>
  )
}

export default TextArea
