import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, slugs, type Lang } from "@/lib/projects";
import ProjectClient from "./ProjectClient";

const langs: Lang[] = ["zh", "en"];

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string; lang: string }> }): Promise<Metadata> {
  const { slug, lang } = await params;
  if (lang !== "zh" && lang !== "en") return {};
  const project = getProject(slug, lang);
  return project ? {
    title: project.title,
    description: project.summary,
    alternates: { languages: { "zh-CN": `/projects/${slug}/zh/`, en: `/projects/${slug}/en/` } },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${slug}/${lang}/` },
  } : {};
}

export function generateStaticParams() {
  return slugs.flatMap((slug) =>
    langs.map((lang) => ({
      slug,
      lang,
    }))
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}) {
  const { slug, lang } = await params;

  if (lang !== "zh" && lang !== "en") return notFound();
  const resolvedLang: Lang = lang;
  const project = getProject(slug, resolvedLang);

  if (!project) return notFound();

  return (
    <ProjectClient
      project={project}
      lang={resolvedLang}
      slug={slug}
    />
  );
}
