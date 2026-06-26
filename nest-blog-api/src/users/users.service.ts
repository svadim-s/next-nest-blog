import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(data: Partial<User>): Promise<User> {
    const user = this.usersRepository.create(data);

    return this.usersRepository.save(user);
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { username },
    });
  }

  async update(id: string, data: Partial<UpdateUserDto>): Promise<User> {
    const user = await this.findById(id);

    if (!user) {
      throw new Error('User not found');
    }

    if (data.email) {
      const existing = await this.findByEmail(data.email);

      if (existing && existing.id !== id) {
        throw new ConflictException('Email already in use');
      }

      user.email = data.email;
    }

    if (data.username) {
      const existing = await this.findByUsername(data.username);

      if (existing && existing.id !== id) {
        throw new ConflictException('Username already in use');
      }

      user.username = data.username;
    }

    if (data.password) user.passwordHash = await bcrypt.hash(data.password, 10);
    if (data.firstName) user.firstName = data.firstName;
    if (data.lastName) user.lastName = data.lastName;

    return this.usersRepository.save(user);
  }
}
