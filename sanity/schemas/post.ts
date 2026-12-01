import {defineType, defineField, defineArrayMember} from "sanity";
export default defineType({name:"post",title:"Blog",type:"document",fields:[
 defineField({name:"title",title:"Title",type:"string",validation:r=>r.required()}),
 defineField({name:"slug",title:"Slug",type:"slug",options:{source:"title"},validation:r=>r.required()}),
 defineField({name:"excerpt",title:"Excerpt",type:"text"}),
 defineField({name:"body",title:"Body",type:"array",of:[defineArrayMember({type:"block"})]}),
 defineField({name:"featuredImage",title:"Featured image",type:"image"}),
 defineField({name:"author",title:"Author",type:"reference",to:[{type:"author"}]}),
 defineField({name:"category",title:"Category",type:"string"}),
 defineField({name:"tags",title:"Tags",type:"array",of:[defineArrayMember({type:"string"})]}),
 defineField({name:"publishedAt",title:"Publication date",type:"datetime"}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:false}),
 defineField({name:"seoTitle",title:"SEO title",type:"string"}),
 defineField({name:"seoDescription",title:"SEO description",type:"text",rows:3}),
 defineField({name:"seoImage",title:"SEO image",type:"image"})
]});