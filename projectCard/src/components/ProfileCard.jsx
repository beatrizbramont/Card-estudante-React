import './ProfileCard.css';

function ProfileCard({ name, age, isStudent }) {
  function exibirNome() {
    alert(name); 
  }

  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Idade: {age}</p>
      <p>{isStudent ? 'É estudante' : 'Não é estudante'}</p>
      <button onClick={exibirNome}>Exibir nome</button>
    </div>
  );
}

export default ProfileCard;
