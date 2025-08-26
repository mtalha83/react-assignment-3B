// src/pages/Home.tsx
import React from "react"
import StudentsList from "../components/StudentList"

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <StudentsList />
    </main>
  )
}

export default Home
