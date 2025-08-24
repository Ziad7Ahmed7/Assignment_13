"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandling = exports.notFoundException = exports.badRequestException = exports.ApplicationException = void 0;
class ApplicationException extends Error {
    statusCode;
    constructor(message, statusCode, cause) {
        super(message, { cause });
        this.statusCode = statusCode;
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.ApplicationException = ApplicationException;
class badRequestException extends ApplicationException {
    constructor(message, cause) {
        super(message, 400, { cause });
    }
}
exports.badRequestException = badRequestException;
class notFoundException extends ApplicationException {
    constructor(message, cause) {
        super(message, 404, { cause });
    }
}
exports.notFoundException = notFoundException;
const globalErrorHandling = (error, req, res, next) => {
    return res.status(error.statusCode || 500).json({
        err_message: error.message || "server error",
        stack: process.env.MODE === "development" ? error.stack : undefined,
        cause: error.cause,
        error
    });
};
exports.globalErrorHandling = globalErrorHandling;
