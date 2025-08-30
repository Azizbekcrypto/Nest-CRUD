import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { InjectModel } from '@nestjs/sequelize';
import { AuthorModel } from './models/author.model';
import { IRespone } from 'src/interfaces/success-response';
import { getSuccessRess } from 'src/utils/getSuccessResponce';

@Injectable()
export class AuthorsService {
  constructor(
    @InjectModel(AuthorModel) private readonly authorModel: typeof AuthorModel
  ) { }

  // Post
  async create(createAuthorDto: CreateAuthorDto): Promise<IRespone> {

    const existEmail = await this.authorModel.findOne({ where: { email: createAuthorDto.email } });   // Email band bo'lsa
    if (existEmail) {
      throw new ConflictException('Email already exists')
    };

    const newAuthor = await this.authorModel.create({ ...createAuthorDto });
    return getSuccessRess(newAuthor, 201)
  }

  // Get
  async findAll(): Promise<IRespone> {
    const authors = await this.authorModel.findAll({ include: { all: true } });
    return getSuccessRess(authors)
  }

  // GetById
  async findOne(id: number): Promise<IRespone> {
    const author = await this.authorModel.findByPk(id, { include: { all: true } })
    if (!author) {
      throw new NotFoundException('Author not found')
    }

    return getSuccessRess(author)
  }

  // Patch
  async update(id: number, updateAuthorDto: UpdateAuthorDto): Promise<IRespone> {
    if (updateAuthorDto.email) {
      const existEmail = await this.authorModel.findOne({ where: { email: updateAuthorDto.email } })
      if (existEmail && existEmail?.id != id) {      // Bazadagi boshqa emailardan kiritsa email band deydi 
        throw new ConflictException('email already exists')
      }
    }

    const author = await this.authorModel.update(updateAuthorDto, { where: { id }, returning: true })
    if (author[0] === 0) {
      throw new NotFoundException('Author not found')
    }
    return getSuccessRess(author[1][0])
  }

  async remove(id: number): Promise<IRespone> {
    const author = await this.authorModel.destroy({ where: { id } });
    if (!author) {
      throw new NotFoundException(' Author not found')
    }

    return getSuccessRess({})

  }
}
