export const imageFragment = /* GraphQL */ `
  fragment image on Image {
    url
    altText
    width
    height
  }
`;

export const productFragment = /* GraphQL */ `
  fragment product on Product {
    id
    handle
    title
    description
    descriptionHtml
    availableForSale
    requiresSellingPlan
    tags
    updatedAt
    options {
      id
      name
      values
    }
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    featuredImage { ...image }
    images(first: 10) {
      edges { node { ...image } }
    }
    variants(first: 100) {
      edges {
        node {
          id
          title
          availableForSale
          selectedOptions { name value }
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          image { ...image }
          sellingPlanAllocations(first: 10) {
            edges {
              node {
                sellingPlan { id }
                priceAdjustments { price { amount currencyCode } }
              }
            }
          }
        }
      }
    }
    sellingPlanGroups(first: 5) {
      edges {
        node {
          name
          sellingPlans(first: 10) {
            edges {
              node { id name description recurringDeliveries }
            }
          }
        }
      }
    }
    seo { title description }
    productType
    subtitle: metafield(namespace: "custom", key: "subtitle") { value }
    rating: metafield(namespace: "reviews", key: "rating") { value }
    ratingCount: metafield(namespace: "reviews", key: "rating_count") { value }
  }
  ${imageFragment}
`;

export const cartFragment = /* GraphQL */ `
  fragment cart on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { amount currencyCode }
      totalAmount { amount currencyCode }
      totalTaxAmount { amount currencyCode }
    }
    lines(first: 100) {
      edges {
        node {
          id
          quantity
          cost { totalAmount { amount currencyCode } }
          sellingPlanAllocation { sellingPlan { id name } }
          merchandise {
            ... on ProductVariant {
              id
              title
              selectedOptions { name value }
              image { ...image }
              product { handle title }
            }
          }
        }
      }
    }
  }
  ${imageFragment}
`;
