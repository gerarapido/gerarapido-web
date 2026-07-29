import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const modulesRoot = path.join(projectRoot, "src", "modules");
const catalog = JSON.parse(
  fs.readFileSync(path.join(projectRoot, "src", "content", "catalog.generated.json"), "utf8")
);
const catalogSlugs = catalog.flatMap((category) => category.items.map((tool) => tool.href));

function collectFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? collectFiles(fullPath) : [fullPath];
  });
}

const moduleFiles = collectFiles(modulesRoot).filter(
  (file) =>
    file.endsWith(".tsx") &&
    !file.includes(`${path.sep}shared${path.sep}`) &&
    !file.endsWith("ToolModuleRenderer.tsx")
);

const records = moduleFiles.map((file) => {
  const source = fs.readFileSync(file, "utf8");
  return {
    file: path.relative(projectRoot, file).replaceAll("\\", "/"),
    slug: source.match(/export const toolSlug = "([^"]+)"/)?.[1],
    status: source.match(/moduleStatus: ToolModuleStatus = "(pending|verified)"/)?.[1],
    temporaryBridge: source.includes("RoutedToolModule")
  };
});

const registeredSource = fs.readFileSync(path.join(modulesRoot, "ToolModuleRenderer.tsx"), "utf8");
const registeredSlugs = [...registeredSource.matchAll(/^\s+"([^"]+)": dynamic/gm)].map((match) => match[1]);
const recordSlugs = records.map((record) => record.slug).filter(Boolean);
const duplicateSlugs = recordSlugs.filter((slug, index) => recordSlugs.indexOf(slug) !== index);
const verifiedUsingBridge = records.filter(
  (record) => record.status === "verified" && record.temporaryBridge
);

const report = {
  totalCatalog: catalogSlugs.length,
  totalModules: records.length,
  totalRegistered: registeredSlugs.length,
  verified: records.filter((record) => record.status === "verified").length,
  pending: records.filter((record) => record.status === "pending").length,
  missingModules: catalogSlugs.filter((slug) => !recordSlugs.includes(slug)),
  missingRegistrations: catalogSlugs.filter((slug) => !registeredSlugs.includes(slug)),
  extraModules: recordSlugs.filter((slug) => !catalogSlugs.includes(slug)),
  duplicateSlugs: [...new Set(duplicateSlugs)],
  invalidRecords: records.filter((record) => !record.slug || !record.status),
  verifiedUsingBridge
};

console.log(JSON.stringify(report, null, 2));

const structuralErrors =
  report.totalCatalog !== report.totalModules ||
  report.totalCatalog !== report.totalRegistered ||
  report.missingModules.length > 0 ||
  report.missingRegistrations.length > 0 ||
  report.extraModules.length > 0 ||
  report.duplicateSlugs.length > 0 ||
  report.invalidRecords.length > 0 ||
  report.verifiedUsingBridge.length > 0;

if (structuralErrors || (process.argv.includes("--strict") && report.pending > 0)) {
  process.exitCode = 1;
}
