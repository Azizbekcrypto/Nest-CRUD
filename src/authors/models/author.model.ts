import { Model, Column, DataType, Table, HasMany } from "sequelize-typescript";
import { BookModel } from "src/books/Models/book.model";

interface AuthorAttrs {
  id?: number;
  fullName: string;
  email: string;
  image_url?: string;  // majburiy emas
}

@Table({
  tableName: 'authors',
  // defaultScope: {
  //   attributes: { exclude: ['createdAt', 'updatedAt'] }
  // }
})
export class AuthorModel extends Model<AuthorAttrs> implements AuthorAttrs {
  
  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  fullName: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: true
  })
  image_url: string;

  //1 ga ko'p ulash
  @HasMany(()=> BookModel, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  })
  books : BookModel[]
}
