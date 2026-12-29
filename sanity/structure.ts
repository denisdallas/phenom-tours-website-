import type {StructureResolver} from "sanity/structure";

const countries = ["Uganda", "Rwanda", "Kenya", "Tanzania"];
const websiteOrder = [{field: "order", direction: "asc" as const}];

function countryList(
  S: Parameters<StructureResolver>[0],
  type: "destination" | "tour",
  country: string,
) {
  const title = type === "tour" ? "Tour Packages" : "Destinations";
  return S.documentList()
    .title(`${country} ${title.toLowerCase()}`)
    .schemaType(type)
    .filter(`_type == "${type}" && country == $country`)
    .params({country})
    .apiVersion("2024-01-01")
    .defaultOrdering(websiteOrder)
    .initialValueTemplates([]);
}

export const structure: StructureResolver = S =>
  S.list()
    .title("Phenom Tours & Travel")
    .items([
      S.listItem()
        .id("destinations")
        .title("Destinations")
        .child(S.documentTypeList("destination").title("Destinations").defaultOrdering(websiteOrder)),
      S.listItem()
        .id("tour-packages")
        .title("Tour Packages")
        .child(S.documentTypeList("tour").title("Tour Packages").defaultOrdering(websiteOrder)),
      S.listItem()
        .id("country-content")
        .title("Browse by country")
        .child(
          S.list()
            .id("country-content-list")
            .title("Countries")
            .items(countries.map(country =>
              S.listItem()
                .id(`country-${country.toLowerCase()}`)
                .title(country)
                .child(
                  S.list()
                    .id(`country-${country.toLowerCase()}-content`)
                    .title(`${country} content`)
                    .items([
                      S.listItem()
                        .id(`country-${country.toLowerCase()}-destinations`)
                        .title("Destinations")
                        .child(countryList(S, "destination", country)),
                      S.listItem()
                        .id(`country-${country.toLowerCase()}-tours`)
                        .title("Tour Packages")
                        .child(countryList(S, "tour", country)),
                    ]),
                ),
            )),
        ),
      S.divider(),
      S.listItem().id("safari-faqs").title("Safari FAQs").child(S.document().schemaType("faqCollection").documentId("safari-faqs").title("Safari FAQs")),
      ...S.documentTypeListItems().filter(item => !["destination", "tour", "faqCollection"].includes(item.getId() ?? "")),
    ]);
