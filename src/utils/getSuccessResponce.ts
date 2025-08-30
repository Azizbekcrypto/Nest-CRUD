import { IRespone } from "src/interfaces/success-response"

export const getSuccessRess = (data: object, statusCode?: number, message?: string): IRespone => {
    return {
        statusCode: statusCode ?? 200,    // agar statusCode berilmasa "success"
        message: message ?? 'success',    // agar message berilmasa "success"
        data
    }
}