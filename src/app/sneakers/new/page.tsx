'use client'
import { createSneakerDrop } from '@/actions/sneaker'
import { useAction } from 'next-safe-action/hooks'

export default function NewDropPage() {
    const { execute, isPending, result } = useAction(createSneakerDrop)
    const mockSneaker = {
        title: 'Air Jordan 1 High Mock',
        price: 180,
        stock: 5
    }
    const handleTriggerDrop = async () => execute(mockSneaker)
    return (
        <main className='p-5'>
            <h2>Server Action Testing</h2>
            <p>
                Product to submit: {mockSneaker.title} (${mockSneaker.price})
            </p>
            <button disabled={isPending} onClick={handleTriggerDrop}>
                {isPending ? 'Sending to the Server' : 'Send data to the server'}
            </button>
            <div className='mt-5'>
                {result.serverError && <p className='text-red-500'>Backend error: {result.serverError}</p>}
                {result.validationErrors && (
                    <p className='text-orange-500'>Contract validation error: Check the input data types</p>
                )}
                {result.data?.success && (
                    <p className='text-emerald-500'>Successfully created! Database ID: {result.data.product.id}</p>
                )}
            </div>
        </main>
    )
}
