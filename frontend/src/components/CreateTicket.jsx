import { useState } from "react";

function CreateTicket({onTicketCreated}) {
   const [title, setTitle] = useState("")
   const [description, setDescription] = useState("")
   const [priority, setPriority] = useState('Medium')
   const [formError, setFormError] = useState("")
   

   const handleSubmit= async (e)=> {
      e.preventDefault()
      if (!title.trim()) {
         setFormError("Title cannot be empty")
         return
      }

      setFormError("")

      const response = await fetch('http://127.0.0.1:8000/api/tickets',{
         method:'POST',
         headers:{
            'Content-Type': 'application/json'
         },
         body:JSON.stringify({title, description, priority})
      })
      if (!response.ok) {
         const errorData = await response.json()
         setFormError(errorData.detail || "Failed to create ticket")
         return
         }

      onTicketCreated()
      
      setDescription("")
      setTitle("")
      setPriority("Medium")
   }
   return (
      <form className="mb-6 rounded-lg bg-white p-5 shadow"
         onSubmit={handleSubmit}
      >
         <h2 className="mb-4 text-3xl font-bold">Create Ticket</h2>

         <label className="text-xl font-semibold" htmlFor="title">
            Title:
         </label>
         <input
            id="title"
            type="text"
            placeholder="Title"s
            className="mb-3 w-full rounded border p-2"
            onChange={(e)=>setTitle(e.target.value)}
            value={title}
         />
         {formError && <p className="mb-3 text-red-600">{formError}</p>}
         <label className="text-xl font-semibold" htmlFor="description">
            Description:
         </label>
         <textarea
            id="description"
            placeholder="Description"
            className="mb-3 w-full rounded border p-2"
            onChange={(e)=>setDescription(e.target.value)}
            value={description}
         />

         <label className="text-xl font-semibold" htmlFor="priority">
            Priority:
         </label>
         <select id="priority"
            className="mb-3 w-full rounded border p-2"
            onChange={(e)=>setPriority(e.target.value)}
            value={priority}
         >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
         </select>

         <button
            type="submit"
            className="rounded bg-blue-800 px-4 py-2 font-bold text-white"
         >
            Create Ticket
         </button>
      </form>
   );
}

export default CreateTicket;
