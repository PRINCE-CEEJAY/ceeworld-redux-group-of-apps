import { CREATE_CONTACT, EDIT_CONTACT, DELETE_CONTACT} from "./contactTypes";

export const createContact = (contact: {name:string, email:string, phone:string}) => {
    return {
        type: CREATE_CONTACT,
        payload: contact
    }
}

export const editContact = (contact: {name: string, email: string, phone:string}) => {
    return {
        type: EDIT_CONTACT,
        payload: contact
    }
}

export const deleteContact = (id: number ) => {
    return {
        type: DELETE_CONTACT,
        payload: {id}
    }
}