import { connectDB } from "@/lib/mongodb"
import notes from "@/models/notes"
import { NextRequest, NextResponse } from "next/server"

// steps to resolve add note api - post

export async function POST(req:NextRequest){
    try{
        await connectDB()
        const body = await req.json()
        const newNote = await notes.create(body)
        // send response to client
        console.log(newNote)
        return NextResponse.json(newNote,{status:201})
    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
    }
}

// steps to resolve get all note api - get

export async function GET(){
    try{
        await connectDB()
        const allNotes = await notes.find()
        // send response to client
        return NextResponse.json(allNotes,{status:201})
    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
    }
}

