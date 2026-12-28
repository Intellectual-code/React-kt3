import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/car";

export const fetchCars = createAsyncThunk(
  "car/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/getcars`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при получении автомобилей");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addCar = createAsyncThunk(
  "car/add",
  async (
    { brand, model, title, description, pricePerDay, quantity, transmission, fuelType, color, year, specs },
    { rejectWithValue }
  ) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/addcar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          brand, model, title, description, pricePerDay, quantity,
          transmission, fuelType, color, year, specs,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при добавлении автомобиля");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteCar = createAsyncThunk(
  "car/delete",
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      if (!token) {
        return rejectWithValue("Нет токена");
      }

      const response = await fetch(`${API_URL}/deletecar/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Ошибка при удалении автомобиля");
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const carSlice = createSlice({
  name: "car",
  initialState: {
    cars: [],
    error: null,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.loading = false;
        state.cars = action.payload;
      })
      .addCase(fetchCars.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addCar.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCar.fulfilled, (state, action) => {
        state.loading = false;
        state.cars.push(action.payload);
      })
      .addCase(addCar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteCar.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCar.fulfilled, (state, action) => {
        state.loading = false;
        state.cars = state.cars.filter((car) => car._id !== action.payload._id);
      })
      .addCase(deleteCar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default carSlice.reducer;