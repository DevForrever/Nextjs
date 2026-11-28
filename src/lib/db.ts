import 'server-only'

const MOCK_USERS = [
    { id: 1, name: 'Steve', email: 'steve@gmail.com' },
    { id: 2, name: 'Alex', email: 'alex@gmail.com' },
    { id: 3, name: 'Bob', email: 'bob@gmail.com' },
    { id: 4, name: 'John', email: 'john@gmail.com' }
]

export const db = {
    query: {
        users: {
            findMany: async () => {
                await new Promise((resolve) => setTimeout(resolve, 500))
                return MOCK_USERS
            }
        }
    }
}
