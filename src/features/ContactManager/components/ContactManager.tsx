import ContactForm from "./ContactForm";
import ContactRow from "./ContactRow";
import {type CONTACT, type CONTACTS } from "../contactTypes";
import { useSelector } from "react-redux";


const ContactManager = () => { 
  const contacts = useSelector((state: CONTACTS )=> state.contacts)

  return (
    <div className="flex flex-col justify-center items-center w-full">
      <ContactForm/>
      <div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE NUMBER</th>
              <th colSpan={2}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {
              contacts.map((contact: CONTACT)=> (
                <ContactRow key={contact.id} contact={contact} />
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}
export default ContactManager