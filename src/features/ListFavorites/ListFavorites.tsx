import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { HeartOutlined } from "@ant-design/icons";
import { updateById } from "./ListFavoritesSlice";
export default function ListFavorites() {
  const list = useSelector((state: RootState) => state.favor);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Bai 7 List Favorites User</h2>
      {list.map((item, index) => {
        return (
          <div key={index}>
            <p>UserName: {item.name}</p>
            <p>
              Favorites:
              <HeartOutlined
                style={{ color: item.favor }}
                onClick={() => {
                  dispatch(updateById(index + 1));
                }}
              />
            </p>
          </div>
        );
      })}
    </div>
  );
}
