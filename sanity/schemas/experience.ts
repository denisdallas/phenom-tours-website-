import {defineType, defineField, defineArrayMember} from "sanity";
export default defineType({name:"experience",title:"Experiences",type:"document",fields:[
 defineField({name:"title",title:"Title",type:"string"}),
 defineField({name:"description",title:"Description",type:"text"}),
 defineField({name:"image",title:"Image",type:"image"}),
 defineField({name:"category",title:"Category",type:"string"}),
 defineField({name:"country",title:"Country",type:"string",options:{list:["Uganda","Kenya","Rwanda","Tanzania"]}}),
 defineField({name:"relatedTours",title:"Related tours",type:"array",of:[defineArrayMember({type:"reference",to:[{type:"tour"}]})]}),
 defineField({name:"seoTitle",title:"SEO title",type:"string"}),
 defineField({name:"seoDescription",title:"SEO description",type:"text",rows:3}),
 defineField({name:"seoImage",title:"SEO image",type:"image"})
]});