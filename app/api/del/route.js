
import clientPromise from "@/lib/mongodb";

export async function DELETE(request) {
    const body = request.body
    console.log(request.body)
    const client = await clientPromise
    const db = client.db("DWARFS")
    const collection = db.collection("url")
    if (body) {
        const result = await collection.deleteOne(request.body)
        console.log(result);



        return Response.json({ success: true, message: "deleted succesfully" })


    }
    else{
        return Response.json({ success: false, message: "No item exist like this" })


    }


}