import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk
export const fetchDashboardData = createAsyncThunk(
  "data/fetchDashboard",
  async () => {
    const [users, posts, todos] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
        res.json()
      ),
      fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
        res.json()
      ),
      fetch("https://jsonplaceholder.typicode.com/todos").then((res) =>
        res.json()
      ),
    ]);

    return {
      users: users.slice(0, 5),
      posts: posts.slice(0, 5),
      todos: todos.slice(0, 10),
    };
  }
);

// Slice
const dataSlice = createSlice({
  name: "dataSlice",
  initialState: {
    users: [],
    posts: [],
    todos: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.posts = action.payload.posts;
        state.todos = action.payload.todos;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default dataSlice.reducer;
