import { firebase } from "@/firebase/config";
import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { signInWithEmailAndPassword, updateProfile, type AuthError } from "firebase/auth";

export const loginUser = defineAction({
    accept: 'form',
    input: z.object({
        email: z.string().email(),
        password: z.string().min(6),
        remember_me: z.boolean().optional(),
    }),
    handler: async({email, password, remember_me},{cookies})=>{
        if(remember_me){
            cookies.set('email', email, {
                expires: new Date(Date.now() + 1000 * 60 *60 *24 *365),
                path: '/'
            });
        } else{
            cookies.delete('email', {
                path: '/'
            });
        }

        try{
            const userCredential = await signInWithEmailAndPassword(firebase.auth, email, password);


              
            
                  // 4️⃣ ✅ Devolver SOLO datos serializables (POJO)
                  return {
                    success: true,
                    user: {
                      email: userCredential.user.email,
                      
                    },
                  };

        }catch(error){

            const firebaseError = error as AuthError;
            if(firebaseError.code === 'auth/email-already-in-use'){
                throw new Error('El correo ya existe');

            }
            console.log(error)
            throw new Error('No se pudo ingresat al usuario')
        }

        
    }
}) 