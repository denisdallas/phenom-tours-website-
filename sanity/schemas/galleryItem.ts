import {defineType, defineField} from "sanity";
export default defineType({name:"galleryItem",title:"Gallery Item",type:"document",fields:[
 defineField({name:"title",title:"Title",type:"string"}),
 defineField({name:"country",title:"Country",type:"string"}),
 defineField({name:"image",title:"Image",type:"image",options:{hotspot:true},validation:r=>r.required()})
]});
