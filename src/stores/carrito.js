import { defineStore } from 'pinia'
import { ref } from 'vue'
import { guardarProducto, obtenerProductosCarrito } from '@/services/shop'
import { obtenerUsuario } from '@/services/auth'

export const useCarritoStore = defineStore('carrito', () => {
  const productosCarrito = ref([])

  const addProducto = (producto) => {
    guardarProducto(producto)
  }

  const getCart = async () => {
    const user = obtenerUsuario()
    const response = await obtenerProductosCarrito(user.uid)
    productosCarrito.value = response.productos ?? []
  }

  return {
    productosCarrito,
    getCart,
    addProducto
  }
})

