import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../config/data-source';
import { Book } from '../entities/Book';
import { User } from '../entities/User';
import { AppError } from '../middlewares/error.middleware';
import { AuthRequest } from '../middlewares/auth.middleware';

const bookRepository = AppDataSource.getRepository(Book);
const userRepository = AppDataSource.getRepository(User);

// GET /api/books (Mendukung query ?search=... dengan Parameter Binding anti SQL Injection)
export const getAllBooks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';

    const queryBuilder = bookRepository
      .createQueryBuilder('book')
      .leftJoinAndSelect('book.createdBy', 'user')
      .select([
        'book.id',
        'book.title',
        'book.author',
        'book.category',
        'book.publishedYear',
        'book.stock',
        'book.description',
        'book.createdAt',
        'user.id',
        'user.name',
      ])
      .orderBy('book.id', 'DESC');

    if (search) {
      // Menggunakan :search sebagai parameter binding untuk mencegah SQL Injection
      queryBuilder.where(
        'book.title ILIKE :search OR book.author ILIKE :search OR book.category ILIKE :search',
        { search: `%${search}%` }
      );
    }

    const books = await queryBuilder.getMany();

    return res.status(200).json({
      success: true,
      message: 'Daftar buku berhasil diambil.',
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/books/:id
export const getBookById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const book = await bookRepository.findOne({
      where: { id },
      relations: ['createdBy'],
    });

    if (!book) {
      throw new AppError(`Buku dengan ID ${id} tidak ditemukan.`, 404);
    }

    return res.status(200).json({
      success: true,
      message: 'Detail buku berhasil diambil.',
      data: {
        ...book,
        createdBy: book.createdBy
          ? { id: book.createdBy.id, name: book.createdBy.name }
          : null,
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/books
export const createBook = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, author, category, publishedYear, stock, description } = req.body;
    const user = req.user
      ? await userRepository.findOneBy({ id: req.user.id })
      : null;

    const newBook = bookRepository.create({
      title,
      author,
      category,
      publishedYear,
      stock,
      description,
      createdBy: user ?? undefined,
    });

    const savedBook = await bookRepository.save(newBook);

    return res.status(201).json({
      success: true,
      message: 'Data buku berhasil ditambahkan.',
      data: savedBook,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/books/:id
export const updateBook = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const book = await bookRepository.findOneBy({ id });

    if (!book) {
      throw new AppError(`Buku dengan ID ${id} tidak ditemukan.`, 404);
    }

    bookRepository.merge(book, req.body);
    const updatedBook = await bookRepository.save(book);

    return res.status(200).json({
      success: true,
      message: 'Data buku berhasil diperbarui.',
      data: updatedBook,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/books/:id
export const deleteBook = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const book = await bookRepository.findOneBy({ id });

    if (!book) {
      throw new AppError(`Buku dengan ID ${id} tidak ditemukan.`, 404);
    }

    await bookRepository.remove(book);

    return res.status(200).json({
      success: true,
      message: `Buku "${book.title}" berhasil dihapus.`,
    });
  } catch (error) {
    next(error);
  }
};