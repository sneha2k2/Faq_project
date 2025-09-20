import { list } from './Components/list'
import Faq from './Components/Faq'

function App() {

  return (
    <>
       {list.map(({Question,answer})=>{
      return <Faq Question={Question} Answer={answer}/>
    })}
    </>
  )
}

export default App
