import {defineType, defineField} from "sanity";
export default defineType({name:"destination",title:"Destination",type:"document",fields:[
 defineField({name:"name",title:"Name",type:"string",validation:r=>r.required()}),
 defineField({name:"country",title:"Country",type:"string"}),
 defineField({name:"description",title:"Description",type:"text"}),
 defineField({name:"slug",title:"Slug",type:"slug",options:{source:"name"}}),
 defineField({name:"featuredImage",title:"Featured Image",type:"image",options:{hotspot:true}}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:true})
]});
