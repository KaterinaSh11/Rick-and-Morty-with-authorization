import { Link } from "react-router-dom";
import { characters, locations, episodes } from "../../data";
import styles from "./CategoriesPage.module.css";

export const CategoriesPage = ({ type }) => {
  let data = [];

  if (type === "characters") data = characters;
  if (type === "locations") data = locations;
  if (type === "episodes") data = episodes;

  return (
    <div className={styles["category-card"]}>
      <h2 className={styles["category-card-h2"]}>{type}</h2>

      <ul className={styles["category-card-ul"]}>
        {data.map((item) => (
          <li className={styles["category-card-li"]} key={item.id}>
            <Link
              className={styles["category-link"]}
              to={`/${type}/${item.id}`}
            >
              {item.name || item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
