// src/features/student/studentSlice.ts
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { API_URI } from "../../config/api";

// -------------------- Types --------------------
interface Course {
  courseName: string;
  grade: string;
}

export interface Student {
  id: number;
  name: string;
  age: number;
  major: string;
  courses?: Course[];
}

export interface StudentsState {
  studentList: Student[];
  loading: boolean;
  error: string;
  addLoading: boolean;
}

interface NewStudentData {
  name: string;
  age: string;
  major: string;
}

// -------------------- Initial State --------------------
const initialState: StudentsState = {
  studentList: [],
  loading: false,
  error: "",
  addLoading: false,
};

// -------------------- Async Thunks --------------------

// GET all students
export const fetchStudents = createAsyncThunk(
  "students/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URI}/students`);
      if (!res.ok) return rejectWithValue("Failed to fetch students");
      const data = await res.json();
      return data as Student[]; // json-server returns an array
    } catch (err: any) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// POST new student
export const addNewStudent = createAsyncThunk(
  "students/add",
  async (student: NewStudentData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URI}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      if (!res.ok) return rejectWithValue("Failed to add student");
      const data = await res.json();
      return data as Student; // json-server returns created object
    } catch (err: any) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// PUT update student
export const updateStudent = createAsyncThunk(
  "students/update",
  async (student: Student, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URI}/students/${student.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      if (!res.ok) return rejectWithValue("Failed to update student");
      const data = await res.json();
      return data as Student; // json-server returns updated object
    } catch (err: any) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// DELETE student
export const deleteStudent = createAsyncThunk(
  "students/delete",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URI}/students/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) return rejectWithValue("Failed to delete student");
      return id; // just return deleted id
    } catch (err: any) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// -------------------- Slice --------------------
export const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(
        fetchStudents.fulfilled,
        (state, action: PayloadAction<Student[]>) => {
          state.loading = false;
          state.studentList = action.payload;
        }
      )
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error fetching data";
      })

      // add
      .addCase(addNewStudent.pending, (state) => {
        state.addLoading = true;
        state.error = "";
      })
      .addCase(
        addNewStudent.fulfilled,
        (state, action: PayloadAction<Student>) => {
          state.addLoading = false;
          state.studentList.push(action.payload);
        }
      )
      .addCase(addNewStudent.rejected, (state, action) => {
        state.addLoading = false;
        state.error = (action.payload as string) || "Error adding student";
      })

      // update
      .addCase(
        updateStudent.fulfilled,
        (state, action: PayloadAction<Student>) => {
          const index = state.studentList.findIndex(
            (s) => s.id === action.payload.id
          );
          if (index !== -1) {
            state.studentList[index] = action.payload;
          }
        }
      )

      // delete
      .addCase(
        deleteStudent.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.studentList = state.studentList.filter(
            (s) => s.id !== action.payload
          );
        }
      );
  },
});

export default studentSlice.reducer;
