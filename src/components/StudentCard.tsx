import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteStudent, updateStudent, type Student } from "../features/student/studentSlice";
import type { AppDispatch } from "../app/store";

const StudentCard: React.FC<{ student: Student }> = ({ student }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState(false);
  const [editedStudent, setEditedStudent] = useState<Student>(student);

  const handleDelete = () => {
    if (student.id) {
      dispatch(deleteStudent(student.id));
    }
  };

  const handleSave = () => {
    dispatch(updateStudent(editedStudent));
    setIsEditing(false);
  };

  const handleCourseChange = (index: number, field: "courseName" | "grade", value: string) => {
    const updatedCourses = [...(editedStudent.courses || [])];
    updatedCourses[index] = { ...updatedCourses[index], [field]: value };
    setEditedStudent({ ...editedStudent, courses: updatedCourses });
  };

  const handleAddCourse = () => {
    const newCourse = { courseName: "", grade: "" };
    setEditedStudent({
      ...editedStudent,
      courses: [...(editedStudent.courses || []), newCourse],
    });
  };

  const handleRemoveCourse = (index: number) => {
    const updatedCourses = [...(editedStudent.courses || [])];
    updatedCourses.splice(index, 1);
    setEditedStudent({ ...editedStudent, courses: updatedCourses });
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
      {/* Student info or Edit form */}
      {!isEditing ? (
        <>
          <div className="mb-3">
            <h2 className="text-xl font-semibold text-gray-900">{student.name}</h2>
            <p className="text-sm text-gray-500">
              Age {student.age} • {student.major}
            </p>
          </div>
        </>
      ) : (
        <div className="space-y-2 mb-3">
          <input
            type="text"
            value={editedStudent.name}
            onChange={(e) => setEditedStudent({ ...editedStudent, name: e.target.value })}
            className="border px-2 py-1 rounded w-full"
            placeholder="Name"
          />
          <input
            type="number"
            value={editedStudent.age}
            onChange={(e) => setEditedStudent({ ...editedStudent, age: Number(e.target.value) })}
            className="border px-2 py-1 rounded w-full"
            placeholder="Age"
          />
          <input
            type="text"
            value={editedStudent.major}
            onChange={(e) => setEditedStudent({ ...editedStudent, major: e.target.value })}
            className="border px-2 py-1 rounded w-full"
            placeholder="Major"
          />

          {/* Edit courses */}
          <div className="mt-3">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Courses</h3>
            {(editedStudent.courses || []).map((course, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={course.courseName}
                  onChange={(e) => handleCourseChange(index, "courseName", e.target.value)}
                  className="border px-2 py-1 rounded flex-1"
                  placeholder="Course Name"
                />
                <input
                  type="text"
                  value={course.grade}
                  onChange={(e) => handleCourseChange(index, "grade", e.target.value)}
                  className="border px-2 py-1 rounded w-24"
                  placeholder="Grade"
                />
                <button
                  onClick={() => handleRemoveCourse(index)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              onClick={handleAddCourse}
              className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              + Add Course
            </button>
          </div>
        </div>
      )}

      <hr className="my-3 border-gray-200" />

      {/* Show courses in view mode */}
      {!isEditing && student.courses && student.courses.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Courses</h3>
          <ul className="space-y-2">
            {student.courses.map((course, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
              >
                <span className="text-gray-700 text-sm">{course.courseName}</span>
                <span className="text-xs font-medium px-2 py-1 rounded-md bg-blue-100 text-blue-700">
                  {course.grade}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3 mt-4">
        {!isEditing ? (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Delete
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleSave}
              className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditedStudent(student); // reset
                setIsEditing(false);
              }}
              className="px-3 py-1 bg-gray-400 text-white rounded-md hover:bg-gray-500"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentCard;
