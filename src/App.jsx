
import '/src/styles.css'

function MyButton(){
  return(
    <button className="botao">finlizar cadastro</button>
  );
}

function Formulario(){
  return(
    <div className='Form'>
      <label for='email' className='email'>E-mail</label>
      <input type='email' id='email' name='email' required className='emailBox'></input>

      <label for='senha' className='senha'>Senha</label>
      <input type='Password' id='senha' name='senha' required className='SenhaBox'></input>
    </div>
  )
}

function App() {

  return (
    <div className='pagina-principal'>
      <h1 className='boasvindas'>Boas-vindas</h1>
      <Formulario />
      <MyButton />
    </div>
  )
}

export default App
