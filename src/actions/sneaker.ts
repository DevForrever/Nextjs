'use server'
import { actionClient } from '@/lib/safeAction'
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
        const res = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...parsedInput, category: 'mens-shoes' })
        })
        if (!res.ok) throw new Error('Failed to create product')
        const data = await res.json()
        return { success: true, product: data }
    } catch (error: any) {
        throw new Error(error.message || 'Unable to create the product')
    }
})
