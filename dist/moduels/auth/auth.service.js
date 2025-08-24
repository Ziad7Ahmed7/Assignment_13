"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AuthentcationService {
    constructor() { }
    signup = async (req, res, next) => {
        let { fullName, password, email } = req.body;
        console.log({ fullName, password, email });
        return res.status(201).json({ message: 'User signed up successfully!', data: req.body });
    };
    login = (req, res, next) => {
        return res.status(200).json({ message: 'User logged in successfully!', data: req.body });
    };
}
exports.default = new AuthentcationService();
