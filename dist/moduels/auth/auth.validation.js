"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signupSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
const validation_middleware_1 = require("../../middleware/validation.middleware");
exports.loginSchema = { body: zod_1.z
        .strictObject({
        password: validation_middleware_1.generalFeilds.password,
        email: validation_middleware_1.generalFeilds.email,
        confirmPassword: validation_middleware_1.generalFeilds.confirmPassword,
    })
};
exports.signupSchema = { body: exports.loginSchema.body.extend({
        fullName: validation_middleware_1.generalFeilds.fullName,
        confirmPassword: validation_middleware_1.generalFeilds.confirmPassword,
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
};
