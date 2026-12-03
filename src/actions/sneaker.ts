'use server'
import { actionClient } from '@/lib/safeAction'
import { db } from '@/lib/db'
import { products } from '@/db/schema'
import { z } from 'zod'

const createSneakerSchema = z.object({
    title: z
        .string()
        .min(3, { message: 'Title must be at least 3 characters long' })
        .max(50, { message: 'Title is too long' }),
    price: z.number().positive({ message: 'Price must be greater than zero' }),
    stock: z.number().int({ message: 'Stock must be an integer' }).nonnegative({ message: 'Stock cannot be negative' })
})

export const createSneakerDrop = actionClient.inputSchema(createSneakerSchema).action(async ({ parsedInput }) => {
    try {
        const [newProduct] = await db.insert(products).values({
            name: parsedInput.title,
            price: Math.round(parsedInput.price * 100),
            stock: parsedInput.stock
        }).returning()
        
        return { success: true, productId: newProduct.id }
        
    } catch (error: any) {
        throw new Error(error.message || 'Unable to create the product')
    }
})
