export const pageQuery = `
  *[_type == "page" && slug.current == $slug][0] {
    title,
    seoTitle,
    seoDescription,
    sections[] {
      heading,
      body,
      image { asset->{ url }, alt },
      imagePosition,
      cta { label, href }
    }
  }
`;

export const settingsQuery = `
  *[_type == "siteSettings"][0] {
    phone, email, address,
    hours[] { day, time },
    calComLink,
    formspreeId,
    zonesTitle, zonesDesc, zonesList,
    footerBrand, footerBrandTitle, footerNotes, footerLegal
  }
`;

export const testimonialsQuery = `
  *[_type == "testimonialsSection"][0] {
    heading,
    intro,
    items[] { texte, nom, detail }
  }
`;

export const postsQuery = `
  *[_type == "post"] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    mainImage { asset->{ url }, alt },
    categories[]->{ title }
  }
`;

export const postQuery = `
  *[_type == "post" && slug.current == $slug][0] {
    title,
    publishedAt,
    body,
    excerpt,
    mainImage { asset->{ url }, alt },
    seoTitle,
    seoDescription,
    categories[]->{ title }
  }
`;

export const postSlugsQuery = `
  *[_type == "post"] { "slug": slug.current }
`;

export const sitemapPostsQuery = `
  *[_type == "post" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt,
    publishedAt
  }
`;

export const pourQuiQuery = `
  *[_type == "pourQuiSection"][0] {
    heading,
    intro,
    items[] { title, description, icon },
    footerText,
    footerLinkLabel,
    footerLinkHref
  }
`;

export const consultationsPageQuery = `*[_type == "consultationsPage"][0]{...}`;
export const monApprochePageQuery = `*[_type == "monApprochePage"][0]{...}`;
export const quiSuisJePageQuery = `*[_type == "quiSuisJePage"][0]{ ..., introPhoto{asset->{url}} }`;
export const preventionPageQuery = `*[_type == "preventionPage"][0]{...}`;
