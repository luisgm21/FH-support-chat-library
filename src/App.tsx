import { Button } from "@/components/ui/button"

function App() {

  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Button variant="secondary">Click me</Button>
      </div>
    </>
  )
}

export default App
