import styles from "./styles.module.css";

function TeamCard({ name, members }) {
  return (
    <div className={styles.card}>
      <h2>{name}</h2>

      <ul>
        {members.map((member) => (
          <li key={member}>{member}</li>
        ))}
      </ul>
    </div>
  );
}

export default TeamCard;
