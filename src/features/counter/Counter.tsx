import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { increment, decrement, incrementByValue, reset } from "./counterSlice";
export default function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);

  const dispatch = useDispatch();
  return (
    <div>
        <h2>Bai 1</h2>
      <div>{count}</div>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        +
      </button>

      <button
        onClick={() => {
          dispatch(incrementByValue(7));
        }}
      >
        Increase by Value
      </button>
      <button
        onClick={() => {
          dispatch(reset());
        }}
      >
        Reset
      </button>
    </div>
  );
}
