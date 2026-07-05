import {
  useAppDispatch,
  useAppSelector,
} from "../hooks/reduxHooks";

const dispatch = useAppDispatch();

const vendors = useAppSelector(
  (state) => state.vendors
);next