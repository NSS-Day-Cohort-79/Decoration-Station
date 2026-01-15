import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteItem, getItem } from "../../services/itemServices.js";

export const ItemDetails = () => {
  const [item, setItem] = useState({});

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getItem(id).then(setItem);
  }, [id]);

  const handleDelete = () => {
    deleteItem(id).then(() => {
      navigate("/");
    });
  };

  return (
    <>
      {/* <div className="item-detail-container">
        <h3 className="item-detail-name">Item details for item: {item.name}</h3>
        <img src={item.imageUrl} alt={item.name} className="item-img" />
        <div className="item-details">Category: {item.category.name}</div>
        <div className="item-details">Season: {item.season.name}</div>
      </div>{" "} */}
      <div className="item-detail-container">
        <h3 className="item-detail-name">
          Item details for item: {item?.name}
        </h3>
        <img src={item?.imageUrl} alt={item?.name} className="item-img" />
        <div className="item-details">Category: {item?.category?.name}</div>
        <div className="item-details">Season: {item?.season?.name}</div>
      </div>
      <div className="btn-group">
        <button
          className="btn-edit"
          onClick={() => {
            navigate("edit");
          }}
        >
          Edit
        </button>
        <button className="btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </>
  );
};
