import {defineType, defineField} from "sanity";
export default defineType({name:"service",title:"Service",type:"document",fields:[
 defineField({name:"title",title:"Title",type:"string",validation:r=>r.required()}),
 defineField({name:"description",title:"Description",type:"text"}),
 defineField({name:"icon",title:"Icon name",type:"string",description:"Lucide icon identifier used by the website"}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:true})
]});
