export type InternalProjectScenario = {id: string; title: string; path: string};
export type InternalProjectManifest = {version: 1; id: string; title: string; kind: string; previewBase: string; devPort: number; productionPreviewBase?: string; productionPort?: number; scenarios: InternalProjectScenario[]};

export function validateInternalProject(value: unknown): InternalProjectManifest {
    const project = value as InternalProjectManifest;
    const id = (value: unknown) => typeof value === "string" && /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(value);
    const hasProductionPreview = Boolean(project && (project.productionPreviewBase !== undefined || project.productionPort !== undefined));
    if (!project || project.version !== 1 || !id(project.id) || typeof project.title !== "string" || !project.title.trim() || typeof project.kind !== "string" || !project.kind.trim() || !Number.isInteger(project.devPort) || project.devPort < 1024 || project.devPort > 65535 || project.previewBase !== `/internal-projects/${project.id}/` || (hasProductionPreview && (project.productionPreviewBase !== `/internal-projects/${project.id}-production/` || !Number.isInteger(project.productionPort) || project.productionPort! < 1024 || project.productionPort! > 65535 || project.productionPort === project.devPort)) || !Array.isArray(project.scenarios) || !project.scenarios.length) throw new Error("Invalid internal project manifest.");
    const seen = new Set<string>();
    for (const scenario of project.scenarios) {
        if (!scenario || !id(scenario.id) || seen.has(scenario.id) || typeof scenario.title !== "string" || !scenario.title.trim() || typeof scenario.path !== "string" || !/^[a-z0-9][a-z0-9_-]*\.html$/.test(scenario.path)) throw new Error(`Invalid scenario in internal project ${project.id}.`);
        seen.add(scenario.id);
    }
    return project;
}

export function validateInternalProjects(values: unknown[]): InternalProjectManifest[] {
    const projects = values.map(validateInternalProject);
    const ports = projects.flatMap((project) => [project.devPort, ...(project.productionPort === undefined ? [] : [project.productionPort])]);
    const bases = projects.flatMap((project) => [project.previewBase, ...(project.productionPreviewBase === undefined ? [] : [project.productionPreviewBase])]);
    if (new Set(projects.map((project) => project.id)).size !== projects.length || new Set(ports).size !== ports.length || new Set(bases).size !== bases.length) throw new Error("Internal project IDs, preview ports, and preview paths must be unique.");
    return projects;
}
