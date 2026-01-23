import { ref } from 'vue'
import Swal from 'sweetalert2'
import { auth } from '@/firebase/config.js'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
} from 'firebase/auth'
import router from '@/router'

// createUserWithEmailAndPassword = crea un usuario con email y password
// onAuthStateChanged = vigila el estado de autenticación del usuario

// variable global del usuario
export let usuario = ref(null)

// escuchar los cambios de la autenticación del usuario
onAuthStateChanged(auth, (userFirebase) => {
  console.log('Auth: usuario detectado: - ', userFirebase?.email || 'Ninguno')
  usuario.value = userFirebase
})

// registrar usuario
export const registrar = async (email, passwd) => {
  console.log(email)
  try {
    const userCredentials = await createUserWithEmailAndPassword(auth, email, passwd)
    Swal.fire({
      title: 'Éxito!',
      icon: 'success',
      text: 'Usuario registrado con éxito!'
    })
    console.log('usuario creado correctamente ✅', email)
    return {
      ok: true,
      mensaje: 'usuario creado correctamente',
      usuario: userCredentials,
    }
    
  } catch (error) {
    Swal.fire({
      title: 'Error!',
      icon: 'error',
      text: 'Error al registrar usuario: ' + error.message
    })

    console.log('no se pudo crear el usuario ❌', error)
    return {
      ok: false,
      mensaje: 'no se pudo crear el usuario',
    }
  }
}

export const login = async (email, passwd) => {
  try {
    await signInWithEmailAndPassword(auth, email, passwd)
    Swal.fire({
      title: 'Éxito!',
      icon: 'success',
      text: 'Usuario logueado con éxito!'
    })
    console.log('sesión iniciada ✅', email)
    return {
      ok: true,
      mensaje: 'sesión iniciada correctamente',
    }
  } catch (error) {
    Swal.fire({
      title: 'Error!',
      icon: 'error',
      text: 'Error al intentar loguear al usuario ' + error.message
    })
    console.log('Ha habido un problema ❌', error)
    return {
      ok: false,
      mensaje: 'Error' + error.message,
    }
  }
}

export const logout = async () => {
  try {
    await signOut(auth)
    Swal.fire({
      title: 'Éxito!',
      icon: 'success',
      text: 'Sesión cerrada correctamente'
    })
    router.push('/authentication')
    return {
      ok: true,
    }
  } catch (error) {
    Swal.fire({
      title: 'Error!',
      icon: 'error',
      text: 'No se pudo cerrar sesión ' + error.message
    })
    return {
      ok: false,
      error: error.message,
    }
  }
}

export const enviarEmailVerificacion = async (usuarioActual = null) => {
  try {
    const usuario = usuarioActual || auth.currentUser
    console.log(usuario)
    if (usuario.emailVerified) {
      console.log('✅ Email ya verificado')
      return {
        ok: true,
        mensaje: 'Email ya verificado',
      }
    } else {
      await sendEmailVerification(usuario, { url: window.location.origin + '/authentication' })
      return {
        ok: true,
        mensaje: 'Email de verificación enviado',
      }
    }
  } catch (error) {
    console.log('❌ Ha habido un problema al enviar el correo de verificación')
    return {
      ok: false,
      error: error.message,
    }
  }
}

// Comprobar si el usuario está autenticado

export const estaAutenticado = () => {
  console.log(usuario.value) // 'null' cuando entro a las rutas protegidas
  return usuario.value !== null
}

// Obtener usuario, si existe
export const obtenerUsuario = () => {
  return usuario.value
}
