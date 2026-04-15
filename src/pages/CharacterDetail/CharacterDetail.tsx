import { useNavigate, useParams } from "react-router-dom";
import { characters } from "../../data";
import type { Character } from "../../types";
import styles from "../styles/card.module.css";

export const CharacterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const character = characters.find((c: Character) => c.id === Number(id));

  if (!character) return <h2>Персонаж не найден</h2>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{character.name}</h2>

      <img
        className={styles.image}
        src={character.image}
        alt={character.name}
      />
      <div className={styles.info}>
        <p>Name: {character.name}</p>
        <p>Status: {character.status}</p>
        <p>Species: {character.species}</p>
        <p>Type: {character.type || "Unknown"}</p>
        <p>Gender: {character.gender}</p>
        <p>
          <strong>Created:</strong>{" "}
          {new Date(character.created).toLocaleString()}
        </p>
      </div>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
};
