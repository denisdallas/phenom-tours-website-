# Phenom Tours and Travel

A Next.js and Sanity CMS website for Phenom Tours and Travel, an Uganda-based safari and tour operator. The site includes destination and tour listings, service and gallery pages, editorial content, enquiry forms, and an embedded Sanity Studio at `/studio`.

**Configured website:** [phenomtoursandtravel.net](https://phenomtoursandtravel.net)

## Stack

- Next.js App Router, React, and TypeScript
- Sanity for published tours, destinations, services, articles, and site content
- Responsive media and enquiry components
- pnpm for dependency management

The public content client uses a published Sanity dataset. The Studio requires a Sanity account with access to the configured project to edit content. Public Sanity project and dataset identifiers can be overridden for local development:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID | `r5l7hs53` |
| `NEXT_PUBLIC_SANITY_DATASET` | Published dataset | `production` |

## Run locally

Requirements: Node.js 22 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). To type check and create a production build:

```sh
pnpm typecheck
pnpm build
```

GitHub Actions runs the type check and production build for changes to `main` and pull requests targeting `main`.

## Media and content rights

The homepage uses video, posters, a logo, and other brand assets from the Phenom Sanity media library. The video and logo source links are documented in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Their commercial-use rights and attribution metadata are not established by this code repository; verify those rights with the asset owner before reusing or redistributing them. Live Sanity content and client materials are not included in this repository.

## License

MIT applies to the original website source code and project configuration. It does not grant rights to Phenom Tours and Travel branding, live CMS content, third-party logos, images, or video. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
