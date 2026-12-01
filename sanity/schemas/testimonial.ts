import {defineType, defineField} from "sanity";
export default defineType({name:"testimonial",title:"Testimonial",type:"document",fields:[
 defineField({name:"customerName",title:"Customer Name",type:"string"}),
 defineField({name:"text",title:"Review",type:"text",validation:r=>r.required()}),
 defineField({name:"rating",title:"Rating (1-5)",type:"number",validation:r=>r.min(1).max(5)}),
 defineField({name:"location",title:"Location",type:"string"}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:true})
]});
