import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'


const api_url = 'https://dummyjson.com/products'

export const useShopStore = defineStore('shop', () => {
  let productos = ref([])
  let getData = async () => {
    let data = await axios.get(api_url)
    productos.value = data.data.products
  }
  return { productos, getData }
})
