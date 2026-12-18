"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import {
  Search,
  SearchX,
  RotateCcw,
} from "lucide-react";

import type {
  ProjectCatalogItem,
  ProjectCategory,
} from "@/types/project";

import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | ProjectCategory;

interface ProjectCatalogProps {
  projects: ProjectCatalogItem[];
}

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const fieldStyles = cn(
  "h-11 w-full rounded-md",
  "border border-border bg-background",
  "px-3 text-sm text-foreground",
  "placeholder:text-muted-foreground",
  "transition-colors",
);

export function ProjectCatalog({
  projects,
}: ProjectCatalogProps) {
  const currentLocale = useLocale();

  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("Projects");

  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<CategoryFilter>("all");

  const [technology, setTechnology] =
    useState("");

  /* Available technologies */

  const technologies = Array.from(
    new Set(
      projects.flatMap(
        (project) => project.technologies,
      ),
    ),
  ).sort((a, b) => a.localeCompare(b));

  /* Filter projects */

  const normalizedQuery = normalizeText(query);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      category === "all" ||
      project.category === category;

    const matchesTechnology =
      technology === "" ||
      project.technologies.includes(technology);

    const searchableContent = [
      project.name,
      project.description[locale],
      project.role[locale],
      ...project.technologies,
    ].join(" ");

    const matchesQuery = normalizeText(
      searchableContent,
    ).includes(normalizedQuery);

    return (
      matchesCategory &&
      matchesTechnology &&
      matchesQuery
    );
  });

  const hasActiveFilters =
    query !== "" ||
    category !== "all" ||
    technology !== "";

  function clearFilters() {
    setQuery("");
    setCategory("all");
    setTechnology("");
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Search and filters */}

      <Card className="p-4 sm:p-6">

        <div
          role="search"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >

          {/* Search field */}

          <label className="flex flex-col gap-2 sm:col-span-2">

            <span className="text-sm font-medium text-foreground">
              {t("searchLabel")}
            </span>

            <div className="relative">

              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />

              <input
                type="search"
                value={query}
                onChange={(event) =>
                  setQuery(event.target.value)
                }
                placeholder={t("searchPlaceholder")}
                className={cn(fieldStyles, "pl-10")}
              />

            </div>

          </label>

          {/* Category filter */}

          <label className="flex flex-col gap-2">

            <span className="text-sm font-medium text-foreground">
              {t("categoryFilter")}
            </span>

            <select
              value={category}
              onChange={(event) =>
                setCategory(
                  event.target.value as CategoryFilter,
                )
              }
              className={fieldStyles}
            >

              <option value="all">
                {t("allCategories")}
              </option>

              <option value="personal">
                {t("personal")}
              </option>

              <option value="institutional">
                {t("institutional")}
              </option>

            </select>

          </label>

          {/* Technology filter */}

          <label className="flex flex-col gap-2">

            <span className="text-sm font-medium text-foreground">
              {t("technologyFilter")}
            </span>

            <select
              value={technology}
              onChange={(event) =>
                setTechnology(event.target.value)
              }
              className={fieldStyles}
            >

              <option value="">
                {t("allTechnologies")}
              </option>

              {technologies.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}

            </select>

          </label>

        </div>

      </Card>

      {/* Results summary */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <p
          role="status"
          aria-live="polite"
          className="text-sm text-muted-foreground"
        >
          {t("results", {
            count: filteredProjects.length,
          })}
        </p>

        <Button
          variant="outline"
          size="sm"
          disabled={!hasActiveFilters}
          onClick={clearFilters}
        >
          <RotateCcw aria-hidden="true" />

          {t("clearFilters")}
        </Button>

      </div>

      {/* Filtered results */}

      {filteredProjects.length > 0 ? (

        <div className="grid gap-4 md:grid-cols-2">

          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      ) : (

        <Card className="flex flex-col items-center gap-4 px-6 py-16 text-center">

          <div className="rounded-full bg-muted p-4 text-muted-foreground">

            <SearchX
              className="size-8"
              aria-hidden="true"
            />

          </div>

          <h3 className="text-xl font-semibold text-foreground">
            {t("noResultsTitle")}
          </h3>

          <p className="max-w-md text-sm text-muted-foreground">
            {t("noResultsDescription")}
          </p>

          <Button
            variant="outline"
            onClick={clearFilters}
          >
            {t("clearFilters")}
          </Button>

        </Card>

      )}

    </div>
  );
}