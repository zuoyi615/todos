import { createServerFileRoute } from '@tanstack/react-start/server'
import { json } from '@tanstack/react-start'
import { nanoid } from 'nanoid'

export const ServerRoute = createServerFileRoute('/api/todos').methods({
  GET: async ({ params, request }) => {
    return json([
      { id: nanoid(24), todo: 'Cleaning' },
      { id: nanoid(24), todo: 'Eating' },
      { id: nanoid(24), todo: 'Reading' },
      { id: nanoid(24), todo: 'Working out' },
      { id: nanoid(24), todo: 'Sleeping' },
    ])
  },
})
