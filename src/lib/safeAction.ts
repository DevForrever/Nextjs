import { createSafeActionClient } from 'next-safe-action'

export const actionClient = createSafeActionClient({
    handleServerError: (err) => {
        console.log('Server error: ', err.message)
        return err.message || 'Internal server error'
    }
})
