import {defineType, defineField} from "sanity";
export default defineType({name:"post",title:"Blog Post",type:"document",fields:[
 defineField({name:"title",title:"Title",type:"string",validation:r=>r.required()}),
 defineField({name:"slug",title:"Slug",type:"slug",options:{source:"title"},validation:r=>r.required()}),
 defineField({name:"excerpt",title:"Excerpt",type:"text"}),
 defineField({name:"category",title:"Category",type:"string"}),
 defineField({name:"publishedAt",title:"Published At",type:"datetime"}),
 defineField({name:"body",title:"Body",type:"array",of:[{type:"block"}]}),
 defineField({name:"published",title:"Published",type:"boolean",initialValue:true}),
 defineField({name:"featuredImage",title:"Featured Image",type:"image",options:{hotspot:true}}),
 defineField({name:"author",title:"Author",type:"reference",to:[{type:"author"}]}),
 defineField({name:"seoTitle",title:"SEO Title",type:"string"}),
 defineField({name:"seoDescription",title:"SEO Description",type:"text"})
]});
