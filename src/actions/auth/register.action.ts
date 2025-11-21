import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { firebase } from "@/firebase/config";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile, type AuthError } from "firebase/auth";

export const registerUser = defineAction({
  accept: "form",
  input: z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.string().email("Correo inválido"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
    remember_me: z.boolean().optional(),
  }),
  handler: async ({ name, email, password, remember_me }, { cookies }) => {
    // 1️⃣ Manejo de cookies
    if (remember_me) {
      cookies.set("email", email, {
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365), // 1 año
        path: "/",
      });
    } else {
      cookies.delete("email", { path: "/" });
    }

    try {
            const userCredential = await createUserWithEmailAndPassword(
        firebase.auth,
        email,
        password
      );
      const user = firebase.auth.currentUser!;

      // 3️⃣ Actualizar displayName
      await updateProfile(user, { displayName: name });

      // ✅ Verificar email (con user seguro + URL corregida)
      await sendEmailVerification(user, {
        url: `${import.meta.env.WEBSITE_URL}/protected?emailVerified=true`,
      });

      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          emailVerified: user.emailVerified, // ← seguirá siendo `false` aquí, porque la verificación es async
        },
      };
    } catch (error: any) {
      const firebaseError = error as AuthError;
      if(firebaseError.code === 'auth/email-already-in-use'){
        throw new Error('El email ya se nentra registrado')
      }

      throw new Error('Auxilio algo salio mal')
    }
  },
});