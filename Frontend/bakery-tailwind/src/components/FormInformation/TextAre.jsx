const TextArea = ({
    id,
    label,
    placeholder,
    required = false,
    name,
    value,
    onChange
}) => {
    return (
        <div className="mb-5">

            {label && (
                <label
                    htmlFor={id}
                    className="block mb-2 text-2xl font-extrabold text-amber-700"
                >
                    {label}
                </label>
            )}

            <textarea
                id={id}
                rows={4}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="text-amber-900 block p-2.5 w-full bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-amber-50 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 text-2xl mb-5"
            />

        </div>
    );
};

export default TextArea;
