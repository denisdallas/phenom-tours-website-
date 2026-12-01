import {defineType, defineField, defineArrayMember} from "sanity";
export default defineType({name:"destination",title:"Destinations",type:"document",fields:[
 defineField({name:"name",title:"Destination name",type:"string",validation:r=>r.required()}),
 defineField({name:"country",title:"Country",type:"string",options:{list:["Uganda","Kenya","Rwanda","Tanzania"]}}),
 defineField({name:"description",title:"Description",type:"text"}),
 defineField({name:"featuredImage",title:"Featured image",type:"image"}),
 defineField({name:"gallery",title:"Gallery",type:"array",of:[defineArrayMember({type:"image"})]}),
 defineField({name:"highlights",title:"Attractions / highlights",type:"array",of:[defineArrayMember({type:"string"})]}),
 defineField({name:"relatedTours",title:"Related tours",type:"array",of:[defineArrayMember({type:"reference",to:[{type:"tour"}]})]}),
 defineField({name:"seoTitle",title:"SEO title",type:"string"}),
 defineField({name:"seoDescription",title:"SEO description",type:"text",rows:3}),
 defineField({name:"seoImage",title:"SEO image",type:"image"})
]});