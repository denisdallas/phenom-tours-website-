import {defineType, defineField} from "sanity";
export default defineType({name:"testimonial",title:"Testimonials",type:"document",fields:[
 defineField({name:"customerName",title:"Customer name",type:"string"}),
 defineField({name:"text",title:"Testimonial",type:"text"}),
 defineField({name:"location",title:"Location / country",type:"string"}),
 defineField({name:"image",title:"Image",type:"image"}),
 defineField({name:"rating",title:"Rating",type:"number",validation:r=>r.min(1).max(5)}),
 defineField({name:"source",title:"Review platform",type:"string",options:{list:["Google","Tripadvisor"]}}),
 defineField({name:"sourceUrl",title:"Original review link",type:"url"}),
 defineField({name:"reviewDate",title:"Review date",type:"date"}),
 defineField({name:"reviewVerified",title:"Verified for website display",type:"boolean",initialValue:false,description:"Enable only after checking the original review and permission to display it."}),
]});
