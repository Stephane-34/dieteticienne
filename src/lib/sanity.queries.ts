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
    formspreeId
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
    mainImage { asset->{ url }, alt },
    seoTitle,
    seoDescription,
    categories[]->{ title }
  }
`;

export const postSlugsQuery = `
  *[_type == "post"] { "slug": slug.current }
`;
