import { isNotEmpty, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateBookDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    genre?: string;

    @IsNumber()
    @IsNotEmpty()
    author_id: number
}
