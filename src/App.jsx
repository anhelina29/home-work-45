import './App.css'
import { Provider } from 'react-redux'
import Theme from "./components/Theme";
import store from './redux/store';

function App() {

  return (
    <>
      <Provider store={store}>
          <Theme />
      </Provider>
    </>
  )
}

export default App
