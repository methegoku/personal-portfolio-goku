function SkillList({ icon, skill }) {
  return (
    <span>
      <i aria-hidden="true">{icon}</i>
      <p>{skill}</p>
    </span>
  );
}

export default SkillList;
