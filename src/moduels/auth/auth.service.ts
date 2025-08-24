import { Request, Response , NextFunction} from "express";
// import { badRequestException } from "../../utils/responses/error.response";
import { SignupDTO } from "./auth.dto";
// import * as validators from './auth.validation';


class AuthentcationService{
    constructor(){}

    /**
     * 
     * @param req - Express.Request
     * @param res - Express.Response
     * @param next - Express.NextFunction
     * @returns  Promise<Response>
     * @example
     * // Example usage: Signup a new user
     */

    signup=async (req:Request, res:Response, next:NextFunction): Promise<Response> =>{

        let {fullName, password , email} : SignupDTO = req.body;
        console.log( {fullName, password , email});
        
        // Logic for user signup
        // throw new badRequestException('fail',{ extra: "Invalid data provided"});
        return res.status(201).json({message: 'User signed up successfully!', data: req.body});
    }
    login=(req:Request, res:Response, next:NextFunction): Response=> {
        // Logic for user login
        return res.status(200).json({message: 'User logged in successfully!', data: req.body});
    }
}

export default new AuthentcationService();