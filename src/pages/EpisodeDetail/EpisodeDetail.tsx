import { useNavigate, useParams } from "react-router-dom";
import { episodes } from "../../data";
import type { Episode } from "../../types";
import styles from "../styles/card.module.css";

export const EpisodeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const episode = episodes.find((e: Episode) => e.id === Number(id));

  if (!episode) return <h2>Эпизод не найден</h2>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{episode.name}</h2>
      <div className={styles.info}>
        <p>Episode: {episode.episode}</p>
        <p>Air date: {episode.air_date}</p>
        <p>
          <strong>Created:</strong> {new Date(episode.created).toLocaleString()}
        </p>
      </div>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
};
