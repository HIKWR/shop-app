import Swal from "sweetalert2"
import { estaAutenticado, obtenerUsuario } from "./auth"
import { addDoc, collection, getDocs } from 'firebase/firestore'
import { db } from "@/firebase/config"

const user = obtenerUsuario()

export const guardarProducto = async (datosProducto) => {
  if (estaAutenticado()) {
    try {
      const user = obtenerUsuario()
      const docRef = await addDoc(
        collection(db, 'shop', user.uid, 'productos'),
        datosProducto,
      )
      Swal.fire({
        title: 'Success!!',
        text: 'El producto ha sido añadido a carrito',
        icon: 'success',
      })
      return {
        ok: true,
      }
    } catch (error) {
      console.log(error.message)
      return { ok: false, error: error.message }
    }
  } else {
    Swal.fire({
      title: 'Error!',
      icon: 'error',
      text: 'No puedes añadir al carrito sin estar logueado',
    })
    router.push('/authentication')
  }
}

export const obtenerProductosCarrito = async (id) => {
  try {
    const user = obtenerUsuario()
    const querySnapshot = await getDocs(collection(db, 'shop', id, 'productos'))

    const productos = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    return {
      ok: true,
      productos,
    }
  } catch (error) {
    console.log(error.message)
    return {
      ok: false,
      error: error.message,
    }
  }
}