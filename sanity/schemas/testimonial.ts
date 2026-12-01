import {defineType, defineField} from "sanity";
export default defineType({name:"testimonial",title:"Testimonials",type:"document",fields:[
 defineField({name:"customerName",title:"Customer name",type:"string"}),
 defineField({name:"text",title:"Testimonial",type:"text"}),
 defineField({name:"location",title:"Location / country",type:"string"}),
 defineField({name:"image",title:"Image",type:"image"}),
 defineField({name:"rating",title:"Rating",type:"number",validation:r=>r.min(1).max(5)}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:false})
]});