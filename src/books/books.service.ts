import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectModel } from '@nestjs/sequelize';
import { BookModel } from './Models/book.model';
import { IRespone } from 'src/interfaces/success-response';
import { AuthorsService } from 'src/authors/authors.service';
import { getSuccessRess } from 'src/utils/getSuccessResponce';
import { AuthorModel } from 'src/authors/models/author.model';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(BookModel) private readonly bookModel: typeof BookModel,
    private readonly authorService: AuthorsService
  ) { }
  async create(createBookDto: CreateBookDto): Promise<IRespone> {
    await this.authorService.findOne(createBookDto.author_id)
    const book = await this.bookModel.create(createBookDto)

    return getSuccessRess(book, 201)
  }

  async findAll(): Promise<IRespone> {
    const Books = await this.bookModel.findAll({ include: { model: AuthorModel } })
    return getSuccessRess(Books)
  }

  async findOne(id: number): Promise<IRespone> {
    const book = await this.bookModel.findByPk(id, { include: { all: true } })
    if (!book) {
      throw new NotFoundException('Book not found ')
    }
    return getSuccessRess(book)
  }

  async update(id: number, updateBookDto: UpdateBookDto): Promise<IRespone> {
    if (updateBookDto.author_id) {
      await this.authorService.findOne(updateBookDto.author_id)
    }
    const book = await this.bookModel.update(updateBookDto, { where: { id }, returning: true })
    if (book[0] === 0) {
      throw new NotFoundException('Book not found')
    }
    return getSuccessRess(book[1][0])
  }

  async remove(id: number): Promise<IRespone> {
    const book = await this.bookModel.destroy({ where: { id } })
    if (!book) {
      throw new NotFoundException('Book not found')
    }

    return getSuccessRess({})


  }
}