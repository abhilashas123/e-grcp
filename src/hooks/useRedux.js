 import { useDispatch, useSelector } from "react-redux";
import { useMemo } from "react";
import { bindActionCreators } from "@reduxjs/toolkit";
import { actions } from "../redux/store";

export const useAppDispatch = () => useDispatch();

export const useAppSelector = useSelector;

export const useActions = () => {
  const dispatch = useDispatch();

  return useMemo(() => bindActionCreators(actions, dispatch), [dispatch]);
};