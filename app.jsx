import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";

function App() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("/src/courses.json")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error loading courses:", err));
  }, []);

  return (
    <div>
      {/* Header */}
      <header className="bg-blue-600 text-white p-5 text-center shadow-md">
        <h1 className="text-2xl font-bold">E-Learning Platform</h1>
        <nav className="mt-2 space-x-5">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Courses</a>
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Course List */}
      <main className="p-8">
        <h2 className="text-xl font-semibold text-center mb-6">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              description={course.description}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 text-center p-4">
        <p>© 2025 E-Learning Project</p>
      </footer>
    </div>
  );
}

export default App;
