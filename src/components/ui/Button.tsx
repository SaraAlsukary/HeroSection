import React from 'react'
type TProps = {
    onClick?: () => void;
    className?: string;
    children: React.ReactNode;
    type?: "submit" | "reset" | "button"
}
const Button = ({ onClick, className, children, type = 'button' }: TProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`rounded-sm border-2
             py-2 px-4 font-bold hover:scale-102 transition-colors 
             cursor-pointer ease-in duration-300 ${className} `}  >{children}</button>
    )
}

export default Button