const Button = ({
    children,
    onClick,
    type = "button",
    disabled = false,
    className = "",
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                px-5
                py-2
                rounded-xl
                bg-blue-600
                text-white
                font-medium
                transition-all
                duration-300
                hover:bg-blue-700
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${className}
            `}
        >
            {children}
        </button>
    );
};

export default Button;