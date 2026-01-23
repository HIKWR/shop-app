<template>
  <section>
    <div class="list-products" v-if="carrito.productosCarrito.length > 0">
      <div class="product" v-for="(product, index) in carrito.productosCarrito" :key="index">
        <div>
          <img :src="product.images" />
        </div>
        <div>
          <h3>{{ product?.title }}</h3>
          <h2>{{ product?.price }} $</h2>
          <h4>{{ product?.availabilityStatus }} {{ product?.stock }}</h4>
        </div>
      </div>
    </div>
    <div v-else>
      <h1>No tienes productos en tu carrito</h1>
    </div>
    <button @click="logout"> Logout</button>
  </section>
</template>

<script setup>
import { useCarritoStore } from '@/stores/carrito'
import { onMounted } from 'vue'
import { logout } from '@/services/auth';

const carrito = useCarritoStore()


onMounted(async () => {
  await carrito.getCart()
})
</script>

<style scoped lang="sass">
section
    padding: 50px
    display: flex
    justify-content: center
    align-items: center
    .list-products
        display: flex
        justify-content: center
        align-items: center
        flex-wrap: wrap
        gap: 40px
        .product
            padding: 50px
            border: 1px solid #AEA7A8
            border-radius: 5px
            width: 300px
            height: 200px
            gap: 20px
            display: flex
            justify-content: center
            align-items: center
            img
                width: 200px
                height: 200px
                svg
                    height: 40px
                    width: 40px
</style>
