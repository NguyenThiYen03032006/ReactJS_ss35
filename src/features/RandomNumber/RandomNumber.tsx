import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { addRandomNumer } from "./RandomNumberSlice";

export default function RandomNumber() {
  const listRandomNumber = useSelector(
    (state: RootState) => state.randomNumber.value
  );
  // console.log(listRandomNumber)
  const dispatch = useDispatch();
  return (
    <div>
      <h2>Bai 2</h2>
      <div>List number {JSON.stringify(listRandomNumber)}</div>
      <button
        onClick={() => {
          const randomNumber = Math.ceil(Math.random() * 10);
          dispatch(addRandomNumer(randomNumber));
        }}
      >
        Add random number
      </button>
    </div>
  );
}
