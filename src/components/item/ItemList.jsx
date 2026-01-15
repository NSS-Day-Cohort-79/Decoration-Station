import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getItems } from "../../services/itemServices.js";
import { getSeasons } from "../../services/seasonsServices.js";
import { ItemFilterBar } from "./ItemFilterBar.jsx";

export const ItemList = () => {
  const [items, setItems] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [seasonChoice, setSeasonChoice] = useState(0);
  const [filteredItems, setFilteredItems] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    getItems().then(setItems);
    getSeasons().then(setSeasons);
  }, []);

  useEffect(() => {
    if (seasonChoice === 0) {
      setFilteredItems(items);
    } else {
      const seasonItems = items.filter(
        (item) => item.seasonId === seasonChoice
      );
      setFilteredItems(seasonItems);
    }
  }, [seasonChoice, items]);

  //   const navigateToItemDetails = (id) => {
  //     navigate(`items/${id}`)
  //   }

  return (
    <>
      <ItemFilterBar
        seasons={seasons}
        seasonChoice={seasonChoice}
        setSeasonChoice={setSeasonChoice}
      />
      <div className="item-container">
        {filteredItems.map((item) => {
          return (
            // Using React Router Dom Link method
            <Link key={item.id} to={`items/${item.id}`}>
              <div className="item-card">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="item-img"
                  // onClick={() => {
                  //     navigateToItemDetails(item.id)
                  // }}
                ></img>
                <div className="item-name">{item.name}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
};
