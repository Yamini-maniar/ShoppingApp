import {Provider} from 'react-redux'
import StartComponent from './src/StartComponent'
import Store from './src/store/Store'

const App = () => {
  return (
    <Provider store={Store}>
      <StartComponent />
    </Provider>
  )
}
export default App
