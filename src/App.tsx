import React, { useState } from 'react'

const App: React.FC = () => {
  const [productos, setProductos] = useState<string[]>(Array(5).fill(''))
  const [errores, setErrores] = useState<boolean[]>(Array(5).fill(false))
  const [mensajesError, setMensajesError] = useState<string[]>(Array(5).fill(''))
  const [mostrarErrorGeneral, setMostrarErrorGeneral] = useState(false)
  const [subtotal, setSubtotal] = useState(0)
  const [descuento, setDescuento] = useState(0)
  const [porcentaje, setPorcentaje] = useState(0)
  const [total, setTotal] = useState(0)

  const handleChange = (index: number, value: string) => {
  
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      const nuevosProductos = [...productos]
      nuevosProductos[index] = value
      setProductos(nuevosProductos)
      
  
      const nuevosErrores = [...errores]
      const nuevosMensajes = [...mensajesError]
      const valorNumerico = parseFloat(value) || 0
      
      if (valorNumerico === 0 && value !== '') {
        nuevosErrores[index] = true
        nuevosMensajes[index] = 'Ingrese un valor mayor a cero'
        setMostrarErrorGeneral(true)
      } else if (valorNumerico < 0) {
        nuevosErrores[index] = true
        nuevosMensajes[index] = 'No se permiten valores negativos'
        setMostrarErrorGeneral(true)
      } else {
        nuevosErrores[index] = false
        nuevosMensajes[index] = ''
      }
      
      setErrores(nuevosErrores)
      setMensajesError(nuevosMensajes)
      

      if (!nuevosErrores.some(error => error)) {
        setMostrarErrorGeneral(false)
      }
      
      calcularTotales(nuevosProductos)
    }
  }

  const calcularTotales = (productos: string[]) => {
    const productosNumericos = productos.map(p => parseFloat(p) || 0)
    const subtotalCalc = productosNumericos.reduce((acc, val) => acc + val, 0)
    setSubtotal(subtotalCalc)

    let porc = 0
    if (subtotalCalc >= 1000 && subtotalCalc <= 4999.99) porc = 10
    else if (subtotalCalc >= 5000 && subtotalCalc <= 8999.99) porc = 20
    else if (subtotalCalc >= 9000 && subtotalCalc <= 12999.99) porc = 30
    else if (subtotalCalc >= 13000) porc = 0

    setPorcentaje(porc)
    const desc = subtotalCalc * (porc / 100)
    setDescuento(desc)
    setTotal(subtotalCalc - desc)
  }

  const resetCalculator = () => {
    setProductos(Array(5).fill(''))
    setErrores(Array(5).fill(false))
    setMensajesError(Array(5).fill(''))
    setMostrarErrorGeneral(false)
    setSubtotal(0)
    setDescuento(0)
    setPorcentaje(0)
    setTotal(0)
  }

  const hayErrores = () => {
    return errores.some(error => error === true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2 text-gray-800">Calculadora de Descuentos</h1>
        <p className="text-center text-gray-600 mb-6">Examen 1</p>

        
        {mostrarErrorGeneral && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Hay errores en el formulario
                </h3>
                <div className="mt-1 text-sm text-red-700">
                  Por favor, corrija los campos marcados en rojo
                </div>
              </div>
            </div>
          </div>
        )}

        <form className="space-y-4">
          {productos.map((valor, i) => (
            <div key={i}>
              <label className="block text-gray-700 font-medium mb-1">
                Producto {i + 1}
                {errores[i] && (
                  <span className="text-red-500 text-sm ml-2">✗ Inválido</span>
                )}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500">L</span>
                </div>
                <input
                  type="text"
                  value={valor}
                  onChange={(e) => handleChange(i, e.target.value)}
                  className={`w-full border rounded-lg p-2 pl-8 focus:outline-none focus:ring-2 ${
                    errores[i] 
                      ? 'border-red-500 focus:ring-red-500 bg-red-50' 
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  placeholder="0.00"
                />
              </div>
              {errores[i] && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {mensajesError[i]}
                </p>
              )}
            </div>
          ))}
        </form>

      
        <button
          onClick={resetCalculator}
          className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors mt-4 mb-6"
        >
          Reiniciar Calculadora
        </button>

       
        <div className={`mt-6 space-y-3 p-4 rounded-lg ${
          hayErrores() ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
        }`}>
          {hayErrores() && (
            <div className="text-yellow-700 text-sm mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Hay valores inválidos. Los cálculos pueden ser incorrectos.
            </div>
          )}
          
          <div className="flex justify-between text-gray-700 font-medium">
            <span>Subtotal:</span>
            <span>L{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-700 font-medium">
            <span>Descuento {porcentaje > 0 ? `${porcentaje}%` : ''}:</span>
            <span className="text-red-600">-L{descuento.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2">
            <span>Total a Pagar:</span>
            <span className="text-green-600">L{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2 text-sm">Escala de Descuentos:</h3>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• L0.00 - L999.99: 0%</li>
            <li>• L1,000.00 - L4,999.99: 10%</li>
            <li>• L5,000.00 - L8,999.99: 20%</li>
            <li>• L9,000.00 - L12,999.99: 30%</li>
            <li>• L13,000.00+: 0%</li>
          </ul>
        </div>

        {!hayErrores() && subtotal > 0 && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  Todos los datos son válidos
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App