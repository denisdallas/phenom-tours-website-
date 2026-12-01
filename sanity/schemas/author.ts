import {defineType, defineField} from "sanity";
export default defineType({name:"author",title:"Authors",type:"document",fields:[
 defineField({name:"name",title:"Name",type:"string",validation:r=>r.required()}),
 defineField({name:"image",title:"Image",type:"image"})
]});