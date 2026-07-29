import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
import './app.module.css'
import './index.css'





function App() {
  const [value, setValue] = useState('');
  const [list, setList] = useState([]);
  const [error, setError] = useState('');

  const onInputButtonClick= () => {
  const promptValue = prompt('Введите значение');

  if (promptValue.length < 3) {
    setValue('');
    setError('Введенное значение должно содержать минимум 3 символа')
  } else if (promptValue.length >= 3) {
    setValue(promptValue);
    setError('');
  }
};

  let isValueValid = Boolean

if (value < 3) {
  isValueValid = false
} else if (value >= 3) {
  isValueValid = true
};


const onAddButtonClick = () => {
  if(value){
            setList((prev)=>[...prev, {id: Date.now(), value, date: new Date().toLocaleString('ru-RU', {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
})}]);
            setValue('');
            setError('');
  }
};







  return (
    <>
    <div className = 'app'>
      <h1 className = 'page-heading'>Ввод значения</h1>
        <p className = 'no-margin-text'>
          Текущее значение <code>value</code>: "<output className = 'current-value'>{value}</output>"
          </p>
          {error !== '' && <div className = 'error'>{error}</div>}
          <div className= 'buttons-container'>
            <button className= 'button' onClick = {onInputButtonClick}>Ввести новое</button>
            <button className='button' disabled={!isValueValid} onClick={onAddButtonClick}>Добавить в список</button>
          </div>
          <div className= 'list-container'>
            <h2 className= 'list-heading'></h2>
            {list.length > 0 ? (<ul className='list'>
                {list.map((item) => (<li className='list-item' key= {item.id}>{item.value}{' '}{item.date}</li>) )}
            </ul>) : (<p className= 'no-margin-text'>Нет добавленных элементов</p>)}
          </div>
    </div>
    </>
  )
}

export default App