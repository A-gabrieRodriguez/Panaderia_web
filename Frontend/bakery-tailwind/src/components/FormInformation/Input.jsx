const Input = ({
  id,
  label,
  placeholder,
  required = false,
  type = "text",
  warningMessage,
  name,
  value,
  onChange
}) => {
  return (
    <div className="mb-5">
      {label && (
        <label htmlFor={id} className="block mb-2 text-2xl font-extrabold text-amber-800">
          {label}
        </label>
      )}

      {/*
      Las variables del input
      id: para asociar el label con el input
      label: texto que se muestra como etiqueta del input
      placeholder: texto que se muestra dentro del input cuando está vacío
      required: indica si el input es obligatorio o no
      type: tipo de input (text, number, email, etc.)
      warningMessage: mensaje de advertencia que se muestra debajo del input si hay un error
      name: nombre del input para identificarlo en el formulario
      value: valor actual del input
      onChange: función que se ejecuta cuando el valor del input cambia
      
      Styles: Cambiamos h-15 por h-16 y simplificamos los colores   
      */}
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        /* Cambiamos h-15 por h-16 y simplificamos los colores */
        className="bg-amber-50 text-amber-900 text-xl rounded-lg block w-full p-3 placeholder-amber-40"
        placeholder={placeholder}
        required={required}
      />

      {warningMessage && (
        <p className="mt-2 text-sm text-red-600">{warningMessage}</p>
      )}
    </div>
  );
};
export default Input;
