import { deleteContact } from "../contactAction"
import { type CONTACT } from "../contactTypes"
import { useDispatch } from "react-redux"

export default function ContactRow({contact}:{contact:CONTACT}) {
  const dispatch = useDispatch()
  return (
    <tr>
        <td>{contact.id}</td>
        <td>{contact.name}</td>
        <td>{contact.email}</td>
        <td>{contact.phone}</td>
        <td colSpan={2}>
            <button className="btn btn-accent" onClick={()=>{}}>Edit</button>
            <button className="btn btn-secondary" onClick={()=>dispatch(deleteContact(contact.id))}>Delete</button>
        </td>
    </tr>
  )
}
