import React from 'react'

const Label = (props) => {
  const {htmlFor, children} = props;
  return (
    <div>
        <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 py-1">{children}</label>
    </div>
  )
}

export default Label
