export default function Message({msg}:{msg:string}) {
  return (
    <h2 className='font-bold text-xl text-center bg-gradient-to-r from-blue-800 via-red-900 to-yellow-400 transition-all duration-300 scale-105 ease text-transparent bg-clip-text p-4 rounded-full'>{msg}</h2>
  )
}
