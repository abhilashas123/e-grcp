import { createNextState } from "@reduxjs/toolkit";
import api from "./api";

export const getNotifications = async () => {
  try {
    const response = await api.get("/posts");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch notifications:", error);
    throw error;
  }
};createNextState