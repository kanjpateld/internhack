import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prisma.js';

const router = Router();

const createSchema = z.object({
  createdById: z.string().uuid(),
  addressId: z.string().uuid(),
  type: z.enum(['PAPER','PLASTIC','METAL','E_WASTE','GLASS','TEXTILE','OTHER']),
  title: z.string().min(2),
  description: z.string().optional(),
  estimatedKg: z.number().positive(),
  images: z.array(z.string()).default([]),
  scheduledAt: z.string().datetime().optional(),
});

router.get('/', async (_req, res) => {
  const items = await prisma.scrapListing.findMany({
    orderBy: { createdAt: 'desc' },
    include: { createdBy: true, address: true },
  });
  res.json(items);
});

router.post('/', async (req, res) => {
  const parse = createSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const data = parse.data;
  const item = await prisma.scrapListing.create({ data: {
    createdById: data.createdById,
    addressId: data.addressId,
    type: data.type,
    title: data.title,
    description: data.description ?? null,
    estimatedKg: data.estimatedKg,
    images: data.images,
    scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
  }});
  res.status(201).json(item);
});

export default router;