import { createStore } from 'redux'
import contactReducer from '../features/ContactManager/contactReducer'


const store = createStore(contactReducer)
export default store
