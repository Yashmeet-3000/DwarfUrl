
import clientPromise from "@/lib/mongodb";

export async function POST(request) {
    const body = await request.json()
    const client = await clientPromise
    const db = client.db("DWARFS")
    const collection = db.collection("url")
    const doc = await collection.findOne({surl:body.surl})
    if(doc){
        return Response.json({success:false,message:"The shorturl exist"})
    }
    await collection.insertOne({
        url: body.url,
        surl: body.surl
    })
    return Response.json({success:true,message:"Url is generated"})
    
    
}