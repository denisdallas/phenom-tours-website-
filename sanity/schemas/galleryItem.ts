import {defineType, defineField} from "sanity";
export default defineType({name:"galleryItem",title:"Gallery",type:"document",fields:[
 defineField({name:"image",title:"Image",type:"image",validation:r=>r.required()}),
 defineField({name:"title",title:"Title / caption",type:"string"}),
 defineField({name:"country",title:"Destination / country",type:"string"}),
 defineField({name:"category",title:"Category",type:"string"}),
 defineField({name:"alt",title:"Alt text",type:"string"})
]});