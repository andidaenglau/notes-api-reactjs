import React from 'react'

const Button = (props) => {
  const {className='bg-black', children='...', type='button', onClick = () => {} } = props;
  return (
    <>
         <button
            type={type}
            className={className}
            onClick={onClick}
          >
            {children}
          </button>
    </>
  )
}

export default Button
