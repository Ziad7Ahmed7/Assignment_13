import { z } from "zod";
import { generalFeilds } from "../../middleware/validation.middleware";


export const loginSchema = {body:z
  .strictObject({
    password: generalFeilds.password,
    email: generalFeilds.email,
    confirmPassword: generalFeilds.confirmPassword,
  })
}
export const signupSchema = {body:loginSchema.body.extend({
    fullName: generalFeilds.fullName,
    confirmPassword: generalFeilds.confirmPassword,
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
    if (data.fullName?.split(" ").length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["fullName"],
        message: "Full name must contain at least two parts ex: John Doe",
      });
    }
  })
  
}