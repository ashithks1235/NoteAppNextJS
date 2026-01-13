"use client"

import { useEffect, useState } from "react";

interface Note{
  _id:string,
  title:string,
  description:string
}

export default function Home() {

const [allNotes,setAllNotes] = useState<Note[]>([])
const [title,setTitle] = useState("")
const [description,setDescription] = useState("")
const [updateClickStatus,setUpdateClickStatus] = useState(false)
const [updateNoteId,setUpdateNoteId] = useState("")

console.log(allNotes);

useEffect(()=>{
fetchNotes()
},[])

const fetchNotes = async ()=>{
  const res = await fetch('api/notes')
  setAllNotes(await res.json())
}

const addNote = async ()=>{
  if(!title || !description){
    alert("fill the form completely!!!")
  }else{
    //api call
    const noteDetails = {title,description}
    const res = await fetch('/api/notes',{
      method:"POST",
      body:JSON.stringify(noteDetails)
    })
    if(res.status==201){
    alert("note added sucessfully")
    setTitle("")
    setDescription("")
    fetchNotes()
    }
  }
}

const viewNote = async (id:string)=>{
  const res = await fetch(`/api/notes/${id}`)
  const noteDetails = await res.json()
  setTitle(noteDetails.title)
  setDescription(noteDetails.description)
  setUpdateClickStatus(true)
  setUpdateNoteId(id)
}

const updateNote = async ()=>{
  if(!title || !description){
    alert("fill the form completely!!!")
  }else{
    //api call
    const noteDetails = {title,description}
    const res = await fetch(`/api/notes/${updateNoteId}`,{
      method:"PUT",
      body:JSON.stringify(noteDetails)
    })
    alert("note updated sucessfully")
    setTitle("")
    setDescription("")
    setUpdateClickStatus(false)
    fetchNotes()
  }
}

const removeNote = async (id:string)=>{
  const res = await fetch(`/api/notes/${id}`,{
    method:"DELETE"
  })
  const noteDetails = await res.json()
  alert("note removed")
  fetchNotes()
}

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl text-blue-600 font-bold mb-4 text-center">Note Management</h1>
        <input value={title} onChange={e=>setTitle(e.target.value)} type="text" placeholder="Title" className="border p-2 w-full border-gray-200 mb-2 text-gray-900" />
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" className="border p-2 w-full border-gray-200 mb-2 text-gray-900" />
        {
          updateClickStatus ?
          <button onClick={updateNote} className="bg-orange-500 text-white px-4 py-2 rounded">UPDATE NOTE</button>
          :
          <button onClick={addNote} className="bg-green-500 text-white px-4 py-2 rounded">ADD NOTE</button>
        }

        <div className="mt-6 space-y-6">
          {/* notes to be duplicated */}
          {
            allNotes?.length>0 ?
            allNotes?.map((note:Note)=>(
              <div key={note?._id} className="border p-3 rounded">
                <h3 className="font-semibold text-gray-600">{note?.title}</h3>
                <p className="text-sm text-gray-600">{note?.description}</p>
                <button onClick={()=>viewNote(note?._id)} className="text-orange-600 text-sm mt-2 me-5">Update</button>
                <button onClick={()=>removeNote(note?._id)} className="text-red-600 text-sm mt-2 me-5">Delete</button>
              </div>
            ))
            :
            <p>nothing to display</p>
          }
        </div>
      </div>
    </main>
  );
}
