import { firebase } from "@/firebase/config";
import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { signOut } from "firebase/auth";

export const logout = defineAction({
    accept: 'json',
    // input: z.string(),
    handler: async (_, {cookies}) => {

        return await signOut(firebase.auth);
    }
})