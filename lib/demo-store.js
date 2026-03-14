import { demoGeneratedTests, demoProjects, demoScans, demoUsage, demoUser } from "@/lib/demo-data";

const store = {
  user: demoUser,
  projects: [...demoProjects],
  scans: [...demoScans],
  generatedTests: [...demoGeneratedTests],
  usage: { ...demoUsage }
};

export function getDemoStore() {
  return store;
}

export function addDemoGeneration(record) {
  store.scans.unshift(record.scan);
  store.generatedTests.unshift(record.generatedTest);
  store.user.scans_used += 1;
  store.user.api_usage += Math.min(record.generatedTest.generated_code.length, 2400);
}
