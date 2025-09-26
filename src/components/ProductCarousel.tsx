'use client';
import { useState } from 'react';
import { productos } from '@/data/productos';

export default function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const [mostrarModal, setMostrarModal] = useState(false);
  const producto = productos[index];

  const siguiente = () => setIndex((index + 1) % productos.length);
  const anterior = () => setIndex((index - 1 + productos.length) % productos.length);

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-center p-6 space-y-6 md:space-y-0 md:space-x-10">
        <img src={producto.imagen} alt={producto.nombre} className="w-64 h-64 object-cover rounded shadow" />
        <div className="text-center md:text-left max-w-sm">
          <h2 className="text-2xl font-bold">{producto.nombre}</h2>
          <p className="text-gray-600 mt-2">{producto.caracteristicas.join(', ')}</p>
          <p className="text-lg font-semibold mt-4">${producto.precio}</p>
          <p className="text-sm text-gray-500">Stock disponible: {producto.stock}</p>
          <div className="flex justify-center md:justify-start mt-4 space-x-4">
            <button onClick={anterior} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">⬅️</button>
            <button onClick={siguiente} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">➡️</button>
          </div>
          <button
            onClick={() => setMostrarModal(true)}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Comprar ahora
          </button>
        </div>
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Formulario de envío</h3>
            <form
             action="https://formsubmit.co/admin@chathannah.uk"
             method="POST"
             className="space-y-4"
            >
            <input type="text" name="nombre" placeholder="Nombre completo" required className="w-full border p-2 rounded" />
            <input type="text" name="direccion" placeholder="Dirección" required className="w-full border p-2 rounded" />
            <input type="tel" name="telefono" placeholder="Teléfono" required className="w-full border p-2 rounded" />
            <input type="hidden" name="_next" value="https://chathannah.uk/gracias" />
            <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
             Confirmar compra
            </button>
            </form>

            <button
              onClick={() => setMostrarModal(false)}
              className="mt-4 text-sm text-gray-500 hover:underline"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </>
  );
}

