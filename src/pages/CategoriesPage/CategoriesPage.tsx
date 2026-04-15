import { Link } from "react-router-dom";
import { characters, locations, episodes } from "../../data";
import type { CategoryType } from "../../types";
import styles from "./CategoriesPage.module.css";

const dataMap = {
  characters,
  locations,
  episodes,
} as const;

export const CategoriesPage = ({ type }: { type: CategoryType }) => {
  const data = dataMap[type];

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
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
