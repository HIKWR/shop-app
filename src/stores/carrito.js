import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCarritoStore = defineStore('carrito', () => {
  const productosCarrito = ref(JSON.parse(localStorage.getItem('carrito') || '[]'))
  const total = ref(0)

  const addProducto = (producto) => {
    console.log(producto)
    productosCarrito.value.push(producto)
    total.value += Number(producto.price)

    localStorage.setItem('carrito', JSON.stringify(productosCarrito.value))
  }
  return { productosCarrito, addProducto, total }
})
