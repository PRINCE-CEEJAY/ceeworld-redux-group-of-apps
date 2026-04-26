
export const CREATE_CONTACT = 'CREATE_CONTACT'
export const EDIT_CONTACT = 'EDIT_CONTACT'
export const DELETE_CONTACT = 'DELETE_CONTACT'

export type CONTACT = {
    id: number,
    name: string,
    email: string,
    phone: string,
}

export type CONTACTS = {
    contacts: CONTACT[]
}

export type ACTION =
  | { type: 'CREATE_CONTACT',  payload: {name: string, email:string, phone: string}}
  | { type: 'EDIT_CONTACT',  payload: CONTACT}
  | { type: 'DELETE_CONTACT',  payload: CONTACT};
