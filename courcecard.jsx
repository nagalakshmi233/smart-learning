export default function CourseCard({ title, description }) {
    return (
      <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition transform hover:scale-105">
        <h3 className="text-lg font-bold text-blue-600">{title}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
        <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          View Details
        </button>
      </div>
    );
  }
  