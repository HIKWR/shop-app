<template>
    <section>
        <article v-if="register">
            <div class="flex flex-col gap-5">
            <h1>Regístrate</h1>
            <p>Para acceder a la tienda, debes registrarte primero</p>
            </div>
            <form @submit.prevent="registrarUsuario">
            <input type="text" placeholder="Correo electrónico" v-model="email" />
            <input type="password" placeholder="Contraseña" v-model="pass" />
            <input type="password" placeholder="Confirmar contraseña" v-model="confirmPassword" />
            <button type="submit" :disabled="cargando">
              {{ cargando ? 'Creando usuario...' : 'Registrarse' }}
            </button>
            </form>
        </article>

        <article v-else>
            <div class="flex flex-col gap-5">
            <h1>Iniciar sesión</h1>
            </div>
            <form @submit.prevent="iniciarSesion">
            <input type="text" placeholder="Correo electrónico" v-model="email" />
            <input type="password" placeholder="Contraseña" v-model="pass" />
            <button type="submit">Acceder</button>
            </form>
        </article>
        <button @click="register == true ? register=false : register=true">Toggle Register</button>
    </section>
</template>

<script setup>
import { logout } from '@/services/auth'
import { registrar } from '@/services/auth'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { login, enviarEmailVerificacion } from '@/services/auth'

const cargando = ref(false)
const  email = ref('')
const pass = ref('')
const confirmPassword = ref('')
const error = ref('')
const exito = ref('')
const register = ref(true)

const coinciden = computed(() => {
  return password.value === confirmPassword.value
})

const router = useRouter()


// FUNCCIÓN REGISTER USUARIO

const registrarUsuario = async () => {
  error.value = ''
  exito.value = ''

  // validacion básica
  if (!coinciden) {
    error.value = 'Las contraseñas no coinciden'
    return // para que acabe allí, y no siga ejecutando código
  }

  cargando.value = true
  const resultado = await registrar(email.value, pass.value)
  cargando.value = false

  // últimas comprobaciones
  if (resultado.ok) {
    exito.value = `✅ El usuario ${email.value} fue creado exitosamente ✅`
    // Limpiar el formulario
    email.value = ''
    pass.value = ''
    confirmPassword.value = ''
  } else {
    error.value = `❌ ¡Oh no! Error al crear usuario: ${resultado.error}`
    // Limpiar el formulario
    email.value = ''
    pass.value = ''
    confirmPassword.value = ''
  }
}

// FUNCIÓN LOGIN USER

const iniciarSesion = async () => {
  console.log(email.value, pass.value)
  error.value = ''
  exito.value = ''
  cargando.value = true
  const resultado = await login(email.value, pass.value)
  const usuario = resultado.usuario
  const respuestaEmail = enviarEmailVerificacion(usuario)
  if (respuestaEmail.ok) {
    exito.value = '✅'
  } else {
    exito.value = '❌'
  }
  cargando.value = false

  if (resultado.ok) {
    router.push('/')
    exito.value = `✅ El usuario ${email.value} fue logueado exitosamente ✅`
  } else {
    error.value = `❌ ¡Oh no! Error al iniciar sesión`
  }
}
</script>

<style scoped lang="sass">
form
  display: flex
  flex-direction: column
  gap: 40px
  input
    height: 45px
    width: 125%
    padding-left: 15px
    font-size: 20px
  button
    font-size: 20px
    height: 45px
    width: 50%
p
  font-size: 20px
  span
    font-weight: bold
h1
  font-weight: bold
  color: #007BFF
  font-size: 40px
section
  margin-left: 35px
  display: flex
  justify-content: center
  align-items: start
  flex-direction: column
  padding: 50px
  height: 100vh
  gap: 70px
button
  color: white
  background: #007BFF
  border-radius: 5px
  border: none
input
  border-radius: 5px
  border: 1px solid #007BFF
</style>