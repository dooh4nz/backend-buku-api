import { Router } from 'express';
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from '../controllers/book.controller';
import { validate } from '../middlewares/validate.middleware';
import {
  createBookSchema,
  updateBookSchema,
  bookIdParamSchema,
} from '../validators/book.validator';
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();

// Endpoint Publik (Read)
router.get('/', getAllBooks);
router.get('/:id', validate(bookIdParamSchema), getBookById);

// Endpoint Terproteksi JWT (Create, Update, Delete)
router.post('/', authenticateJWT, validate(createBookSchema), createBook);
router.put('/:id', authenticateJWT, validate(updateBookSchema), updateBook);
router.delete('/:id', authenticateJWT, validate(bookIdParamSchema), deleteBook);

export default router;