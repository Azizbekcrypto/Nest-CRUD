import { IsNotEmpty, IsString, IsEmail } from "class-validator";


export class CreateAuthorDto {
    @IsString()     // string ekanligini tekshiradi
    @IsNotEmpty()   // fullName endi bo'sh bo'lmasin
    fullName: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
}
