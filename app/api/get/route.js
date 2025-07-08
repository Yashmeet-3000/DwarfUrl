
import clientPromise from "@/lib/mongodb";

export async function GET(request) {
    // const body = await request.json()
    // console.log(request.body)
    const client = await clientPromise
    const db = client.db("DWARFS")
    const collection = db.collection("url")
    const result = await collection.find({}).toArray()
    console.log(result);
    


    return Response.json(result)
    
    
}