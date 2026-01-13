import mongoose,{ model,models,Schema } from "mongoose";

export interface Inote{
    title:String,
    content:String,
}

const blogSchema = new Schema<Inote>({
    title:{type:String,required:true},
    content:{type:String,required:true}
},{timestamps:true})


export default models.blogs || model<Inote>("blogs",blogSchema)
