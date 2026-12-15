import { z } from 'zod';

export const createBookSchema = z.object({
  body: z.object({
    title: z.string().min(2, 'Judul buku minimal 2 karakter').max(200),
    author: z.string().min(2, 'Nama penulis minimal 2 karakter').max(150),
    category: z.string().min(2, 'Kategori minimal 2 karakter').max(100),
    publishedYear: z.coerce
      .number()
      .int()
      .min(1900, 'Tahun terbit tidak valid')
      .max(new Date().getFullYear(), 'Tahun terbit melebihi tahun saat ini'),
    stock: z.coerce.number().int().min(0, 'Stok tidak boleh negatif').default(0),
    description: z.string().optional(),
  }),
});

export const updateBookSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive('ID buku harus berupa angka positif'),
  }),
  body: z.object({
    title: z.string().min(2).max(200).optional(),
    author: z.string().min(2).max(150).optional(),
    category: z.string().min(2).max(100).optional(),
    publishedYear: z.coerce
      .number()
      .int()
      .min(1900)
      .max(new Date().getFullYear())
      .optional(),
    stock: z.coerce.number().int().min(0).optional(),
    description: z.string().optional(),
  }),
});

export const bookIdParamSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive('ID buku harus berupa angka positif'),
  }),
});