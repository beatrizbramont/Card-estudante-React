import { useState } from 'react'
import './App.css'
import '../src/components/ProfileCard.jsx'
import ProfileCard from '../src/components/ProfileCard.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='container'>
        <ProfileCard name={'Beatriz Bramont'} age={19} isStudent={true} />
        <ProfileCard name={'Isadora Silva'} age={21} isStudent={false} />
        <ProfileCard name={'Bianca Reis'} age={23} isStudent={false} />
        <ProfileCard name={'Kaio Mungo'} age={19} isStudent={true} />
      </div>        
    </>
  )
}

export default App
