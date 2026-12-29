import {defineType, defineField, defineArrayMember} from "sanity";
export default defineType({name:"siteSettings",title:"Site Settings",type:"document",fields:[
 defineField({name:"siteTitle",title:"Site title",type:"string"}),
 defineField({name:"siteDescription",title:"Site description",type:"text"}),
 defineField({name:"contactEmail",title:"Contact email",type:"string"}),
 defineField({name:"phone",title:"Business phone",type:"string"}),
 defineField({name:"about",title:"About content",type:"array",of:[defineArrayMember({type:"block"})]}),
 defineField({name:"seoTitle",title:"SEO title",type:"string"}),
 defineField({name:"seoDescription",title:"SEO description",type:"text",rows:3}),
 defineField({name:"heroBackgroundMode",title:"Homepage hero background",type:"string",initialValue:"image",options:{list:[{title:"Image",value:"image"},{title:"Video",value:"video"}],layout:"radio"}}),
 defineField({name:"heroBackgroundImage",title:"Homepage hero image",type:"image",options:{hotspot:true}}),
 defineField({name:"heroBackgroundVideo",title:"Homepage hero video",type:"file",options:{accept:"video/*"},hidden:({document})=>document?.heroBackgroundMode!=="video",description:"Muted, looping background video. Add a poster for visitors who prefer reduced motion."}),
 defineField({name:"heroVideoPoster",title:"Hero video poster",type:"image",options:{hotspot:true},hidden:({document})=>document?.heroBackgroundMode!=="video"}),
 defineField({name:"seoImage",title:"SEO image",type:"image"})
 ,defineField({name:"reviewProfiles",title:"Verified review summaries",type:"array",of:[defineArrayMember({type:"object",fields:[
  defineField({name:"source",title:"Platform",type:"string",options:{list:["Google","Tripadvisor"]}}),
  defineField({name:"rating",title:"Current rating",type:"number",validation:r=>r.min(1).max(5)}),
  defineField({name:"count",title:"Total ratings or reviews shown by platform",type:"number",validation:r=>r.min(0).integer()}),
  defineField({name:"checkedAt",title:"Date checked",type:"date"}),
  defineField({name:"verified",title:"Verified for website display",type:"boolean",initialValue:false})
 ]})]})
]});
