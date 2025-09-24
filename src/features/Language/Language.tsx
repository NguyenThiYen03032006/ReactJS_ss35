import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { languageEN, languageVI } from "./LanguageSlice";

export default function Language() {
  const check = useSelector((state: RootState) => state.language.value);
  const textEN = "Rikkei Academy";
  const textVI = "Học viện Rikkei";
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "en") dispatch(languageEN());
    else dispatch(languageVI());
  };

  return (
    <div>
      <h2>Bài 6</h2>
      <div>
        <select value={check ? "vi" : "en"} onChange={handleChange}>
          <option value="en">English</option>
          <option value="vi">Vietnamese</option>
        </select>

        <p>{check ? textVI : textEN}</p>
      </div>
    </div>
  );
}
