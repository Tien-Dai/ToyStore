const Input = ({
    label,
    type = "text",
    placeholder = "",
    value,
    onChange,
    name,
    required = false,
}) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-gray-300
                    outline-none
                    transition-all
                    duration-300
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-200
                    text-sm
                "
            />
        </div>
    );
};

export default Input;