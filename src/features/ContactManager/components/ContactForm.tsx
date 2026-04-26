import { useState} from "react"
import { useDispatch } from "react-redux"
import Message from "./Message"
import { createContact } from "../contactAction"

type CONTACT = {
  name: string,
  email: string,
  phone: string,
}
export default function ContactForm() {

  const dispatch = useDispatch()
  const [info, setInfo] = useState({status: false, message: ''})


  const [inputData, setInputData] = useState<CONTACT>({
    name: '',
    email: '',
    phone: ''
  })

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value}  = event.target
    setInputData((prev)=> ({...prev, [name]: value}))
  }

  // show message
  const showMessage = (text: string) => {
    setInfo({status:true, message: text})  
    setTimeout(()=>{
      setInfo({status:false, message: ''})
    }, 2000)  
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLElement>) => {
    e.preventDefault()    
    const hasEmpty = Object.values(inputData).some(item=>item.trim() == "")
    if(hasEmpty) {
      showMessage('All input fields are required')
      return
    }
    // dispatch here
    dispatch(createContact(inputData))
    showMessage('Contact Created Successfuly')
    // clear input
    setInputData({
      name: '',
      email: '',
      phone: ''
    })
  }

  return (
    <div className="flex flex-col items-center w-full" >
      {
        info.status && <Message msg= {info.message}/>
      }
    <form  onSubmit={handleSubmit}>
        <h1 className="font-bold text-2xl text-success text-center">CONTACT FORM</h1>
        <div className="flex flex-col space-y-2 items-center w-full">
          <input placeholder="Enter your Name" className="p-2 w-sm rounded-lg h-10" name="name" value={inputData.name} onChange={handleChange}/>
          <input placeholder="Enter your Email" className="p-2 w-sm rounded-lg h-10" name="email" value={inputData.email} onChange={handleChange}/>
          <input placeholder="Enter your Phone Number" className="p-2 w-sm rounded-lg h-10" name="phone" value={inputData.phone} onChange={handleChange}/>
        <button className="btn btn-primary w-32" type="submit">Add</button>
        </div >
    </form>
    </div> 
  )
}
