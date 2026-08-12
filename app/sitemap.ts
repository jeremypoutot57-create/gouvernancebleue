import type { MetadataRoute } from "next";
import { notesG } from "@/content/journal";
import { site } from "@/content/site";
import { dossiers } from "@/content/dossiers";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/instruments", "/instruments/exposition", "/instruments/premortem", "/instruments/angle-mort", "/radiographie", "/mandats", "/croissance", "/la-cellule", "/la-carte", "/dossiers", "/notes", "/cabinet"];
  const now = new Date();
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}`, lastModified: now, priority: r === "" ? 1 : 0.8 })),
    ...dossiers.map((d) => ({ url: `${site.url}/dossiers/${d.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
