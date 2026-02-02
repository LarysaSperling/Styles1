import TeamCard from "../teamCard";
import styles from "./styles.module.css";

function CardsList({ teams }) {
  return (
    <div className={styles.list}>
      {teams.map((team) => (
        <TeamCard
          key={team.name}
          name={team.name}
          members={team.members}
        />
      ))}
    </div>
  );
}

export default CardsList;
