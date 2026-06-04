import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),

  ...prefix("dashboard", [
    layout("routes/dashboard.tsx", [
      index("routes/dashboard._index.tsx"),
      route("locations", "routes/dashboard.locations.tsx"),
      route(
        "locations/:locationId",
        "routes/dashboard.locations.$locationId.tsx",
      ),
      route("compare", "routes/dashboard.compare.tsx"),
      route("favorites", "routes/dashboard.favorites.tsx"),
    ]),
  ]),

  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
