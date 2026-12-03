
import { useState } from 'react';

import Image from "./assets/slice_background.jpg";
import ImageSlice from "./components/Slice/ImageSlice2.jsx";
import Input from "./components/FormInformation/Input.jsx";
import TextArea from './components/FormInformation/TextAre.jsx';

const AddProduct = () => {

    // Estado del formulario
    const [product, setProduct] = useState({
        name: '',
        price: '',
        stock: '',
        imageUrl: '',
        details: '',
        category: 'Salados'
    });

    const [message, setMessage] = useState('');

    // Actualizar los campos del formulario
    const handleChange = (event) => {
        const { name, value } = event.target;

        console.log('Campo:', name, '| Valor:', value);

        setProduct((previousProduct) => ({
            ...previousProduct,
            [name]: value
        }));
    };

    // Enviar producto al backend
    const handleSubmit = async (event) => {
        event.preventDefault();

        // Validar campos
        if (
            !product.name.trim() ||
            !product.price ||
            !product.stock ||
            !product.imageUrl.trim() ||
            !product.details.trim()
        ) {
            setMessage('Completa todos los campos.');
            return;
        }

        // Preparar JSON para Spring Boot
        const productData = {
            nameProduct: product.name.trim(),
            description: product.details.trim(),
            price: Number(product.price),
            stock: Number(product.stock),
            image: product.imageUrl.trim(),
            category: product.category
        };

        console.log('Producto antes de enviar:', product);
        console.log('JSON enviado:', productData);

        setMessage('Enviando producto...');

        try {
            const response = await fetch(
                'http://localhost:8080/api/products/new-product',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(productData)
                }
            );

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(
                    `Error HTTP ${response.status}: ${errorBody}`
                );
            }

            setMessage('Producto creado correctamente.');

            // Limpiar formulario
            setProduct({
                name: '',
                price: '',
                stock: '',
                imageUrl: '',
                details: '',
                category: 'Salados'
            });

        } catch (error) {
            console.error('Error al crear producto:', error);
            setMessage('No se pudo guardar el producto.');
        }
    };

    return (
        <>
            <ImageSlice image={Image} />

            <form onSubmit={handleSubmit} className='p-20'>

                <Input
                    id="name"
                    label="Nombre del producto"
                    type="text"
                    name="name"
                    placeholder="Product name"
                    value={product.name}
                    onChange={handleChange}
                    required={true}
                />

                <Input
                    id="price"
                    label="Precio"
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={product.price}
                    onChange={handleChange}
                    required={true}
                />

                <Input
                    id="stock"
                    label="Existencias"
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    value={product.stock}
                    onChange={handleChange}
                    required={true}
                />

                <Input
                    id="imageUrl"
                    label="Imagen del producto"
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={product.imageUrl}
                    onChange={handleChange}
                    required={true}
                />

                <TextArea
                    id="details"
                    label="Descripción"
                    name="details"
                    placeholder="Detalles adicionales del producto"
                    value={product.details}
                    onChange={handleChange}
                    required={true}
                />
                <button type="submit"
                className="text-white bg-amber-400 hover:bg-amber-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-extrabold rounded-lg text-base w-full sm:w-auto px-7 py-3 text-center dark:bg-amber-600 dark:hover:bg-amber-400 dark:focus:ring-bg-amber-600"
                >
                    Send
                </button>

                <p>{message}</p>

            </form>

        </>
    );
};

export default AddProduct;
