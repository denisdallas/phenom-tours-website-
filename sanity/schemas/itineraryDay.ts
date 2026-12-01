import {defineType, defineField, defineArrayMember} from "sanity";
export default defineType({name:"itineraryDay",title:"Itinerary Day",type:"object",fields:[
 defineField({name:"dayNumber",title:"Day number",type:"number",validation:r=>r.required().integer().min(1)}),
 defineField({name:"title",title:"Title",type:"string",validation:r=>r.required()}),
 defineField({name:"description",title:"Description",type:"text"}),
 defineField({name:"accommodation",title:"Accommodation",type:"string"}),
 defineField({name:"meals",title:"Meals",type:"string"}),
 defineField({name:"activities",title:"Activities / highlights",type:"array",of:[defineArrayMember({type:"string"})]}),
 defineField({name:"notes",title:"Notes",type:"text"})
]});