import { Table, Model, Column, DataType, ForeignKey, BelongsTo } from "sequelize-typescript";
import { AuthorModel } from "src/authors/models/author.model";

interface IBook {
    id?: number;
    title: string;
    genre?: string;
    author_id: number
}

@Table({ tableName: 'books' })   // URL uchun
export class BookModel extends Model<IBook> {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    title: string;

    @Column({
        type: DataType.STRING
    })
    genre: string


    @ForeignKey(()=> AuthorModel)    // Author modeldan 'id' ni olib keladi va author_id ga biriktrib qo'yadi
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    author_id: number

    @BelongsTo(()=> AuthorModel)    // Datalarni olib kelish vazifasini bajaradi
    author: AuthorModel
}