import {defineType, defineField} from "sanity";
export default defineType({name:"service",title:"Services",type:"document",fields:[
 defineField({name:"title",title:"Service title",type:"string"}),
 defineField({name:"description",title:"Description",type:"text"}),
 defineField({name:"icon",title:"Icon name",type:"string"}),
 defineField({name:"order",title:"Order",type:"number"}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:false})
]});