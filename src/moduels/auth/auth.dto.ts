// export interface SignupDTO {
//     fullName: string;
//     password: string;
//     email: string;
// }
import { z } from "zod";
import * as validators from './auth.validation';


export type SignupDTO = z.infer<typeof validators.signupSchema.body>;
export type LoginDTO = z.infer<typeof validators.loginSchema.body>;