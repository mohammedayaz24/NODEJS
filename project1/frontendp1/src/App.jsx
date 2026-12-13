import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'
import './index.css'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/create-post' element = {<CreatePost/>}/>
        <Route path='/feed' element = {<Feed/>}/>
      </Routes>
    </Router>
  )
}

export default App