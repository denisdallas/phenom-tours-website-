import {defineType, defineField} from "sanity";
export default defineType({name:"siteSettings",title:"Site Settings",type:"document",fields:[
 defineField({name:"siteTitle",title:"Site Title",type:"string"}),
 defineField({name:"siteDescription",title:"Site Description",type:"text"}),
 defineField({name:"seoTitle",title:"SEO Title",type:"string"}),
 defineField({name:"seoDescription",title:"SEO Description",type:"text"}),
 defineField({name:"heroBackgroundMode",title:"Hero Background Mode",type:"string",options:{list:[{title:"Video",value:"video"},{title:"Image",value:"image"}]}}),
 defineField({name:"heroBackgroundVideo",title:"Hero Background Video",type:"file",options:{accept:"video/*"}}),
 defineField({name:"heroVideoPoster",title:"Hero Video Poster",type:"image"}),
 defineField({name:"heroBackgroundImage",title:"Hero Background Image",type:"image"}),
 defineField({name:"phone",title:"Phone",type:"string"}),
 defineField({name:"contactEmail",title:"Contact Email",type:"string"}),
 defineField({name:"location",title:"Location",type:"string"}),
 defineField({name:"about",title:"About",type:"text"})
]});
