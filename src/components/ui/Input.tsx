import React from 'react'
type TProps = {
    type: string;
    className?: string;
    placeholder: string;
}
const Input = ({ type, className, placeholder }: TProps) => {
    return (
        <input type={type}
            className={`${className} 
            border-2 border-gray-300 rounded-sm py-2 px-4
             focus:outline-none focus:border-blue-500`}
            placeholder={placeholder} />
    )
}

export default Input