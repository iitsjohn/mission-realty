import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./components/site/site-layout.tsx", [
    index("routes/home.tsx"),
    route("properties", "routes/properties.tsx"),
    route("properties/:slug", "routes/property-detail.tsx"),
    route("services", "routes/services.tsx"),
    route("about", "routes/about.tsx"),
    route("faq", "routes/faq.tsx"),
    route("contact", "routes/contact.tsx"),
  ]),
] satisfies RouteConfig;
