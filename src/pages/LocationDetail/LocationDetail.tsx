import { useNavigate, useParams } from "react-router-dom";
import { locations } from "../../data";
import type { Location } from "../../types";
import styles from "../styles/card.module.css";

export const LocationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const location = locations.find((l: Location) => l.id === Number(id));

  if (!location) return <h2>Локация не найдена</h2>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{location.name}</h2>

      <div className={styles.info}>
        <p>
          <strong>Type:</strong> {location.type}
        </p>

        <p>
          <strong>Dimension:</strong> {location.dimension}
        </p>

        <p>
          <strong>Created:</strong>{" "}
          {new Date(location.created).toLocaleString()}
        </p>
      </div>

      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
};
