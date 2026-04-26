import { type ACTION, type CONTACTS, CREATE_CONTACT, EDIT_CONTACT, DELETE_CONTACT } from "./contactTypes"



const initialState: CONTACTS = {
    contacts: [
        {
            id: Date.now(),
            name: 'Prince Ceejay NG',
            email: 'ceejaydroidprince@gmail.com',
            phone: '09159404307'
        }
    ]
}

const contactReducer = (state=initialState, action:ACTION) => {
    switch(action.type){
        case CREATE_CONTACT:
            return {
                ...state,
                contacts: [...state.contacts, {
                    id: Date.now(),
                    name: action.payload.name,
                    email: action.payload.email,
                    phone: action.payload.phone,
                }]
            }
        case EDIT_CONTACT:
            return {
                ...state,
                contacts: state.contacts.map(contact=> contact.id === action.payload.id ? ({
                   ...contact,
                    name: action.payload.name ?? contact.name,
                    email: action.payload.email ?? contact.email,
                    phone: action.payload.phone ?? contact.phone,

                }):contact)

            }
            
        case DELETE_CONTACT:
            return {
                ...state,
                contacts: state.contacts.filter(contact=> contact.id !== action.payload.id)
            }

        default:
            return state
    }
}

export default contactReducer