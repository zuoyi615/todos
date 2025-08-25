import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/todos')({
  component: Page,
})

function Page() {
  return (
    <div className="p-2">
      <h3>Todo List</h3>
    </div>
  )
}
