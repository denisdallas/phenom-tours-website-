import {defineType, defineField} from "sanity";

export default defineType({
  name: "tour", title: "Tour Package", type: "document",
  fields: [
    defineField({name:"title",title:"Title",type:"string",validation:r=>r.required()}),
    defineField({name:"slug",title:"Slug",type:"slug",options:{source:"title"},validation:r=>r.required()}),
    defineField({name:"country",title:"Country",type:"string"}),
    defineField({name:"destination",title:"Destination",type:"string"}),
    defineField({name:"duration",title:"Duration",type:"string"}),
    defineField({name:"price",title:"Price",type:"number"}),
    defineField({name:"priceDescription",title:"Price Description",type:"string"}),
    defineField({name:"shortDescription",title:"Short Description",type:"text"}),
    defineField({name:"fullDescription",title:"Full Description",type:"array",of:[{type:"block"}]}),
    defineField({name:"highlights",title:"Highlights",type:"array",of:[{type:"string"}]}),
    defineField({name:"inclusions",title:"Inclusions",type:"array",of:[{type:"string"}]}),
    defineField({name:"exclusions",title:"Exclusions",type:"array",of:[{type:"string"}]}),
    defineField({name:"itinerary",title:"Itinerary",type:"array",of:[{type:"object",fields:[
      {name:"dayNumber",title:"Day Number",type:"number"},{name:"title",title:"Title",type:"string"},
      {name:"description",title:"Description",type:"text"},{name:"activities",title:"Activities",type:"array",of:[{type:"string"}]},
      {name:"accommodation",title:"Accommodation",type:"string"},{name:"meals",title:"Meals",type:"string"}
    ]}]}),
    defineField({name:"featuredImage",title:"Featured Image",type:"image",options:{hotspot:true}}),
    defineField({name:"featured",title:"Featured",type:"boolean",initialValue:false}),
    defineField({name:"published",title:"Published",type:"boolean",initialValue:true}),
    defineField({name:"seoTitle",title:"SEO Title",type:"string"}),
    defineField({name:"seoDescription",title:"SEO Description",type:"text"})
  ]
});
