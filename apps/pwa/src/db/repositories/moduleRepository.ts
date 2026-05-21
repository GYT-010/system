import type { ModuleId } from '../../types';
import { db } from '../db';
import { createDefaultModules } from '../schema';

export async function initializeDefaultModules() {
  const existingModules = await db.modules.toArray();
  const existingIds = new Set(existingModules.map((module) => module.id));
  const missingModules = createDefaultModules().filter((module) => !existingIds.has(module.id));

  if (missingModules.length > 0) {
    await db.modules.bulkPut(missingModules);
  }

  return listModules();
}

export async function listModules() {
  const modules = await db.modules.toArray();
  return modules.filter((module) => module.enabled).sort((a, b) => a.order - b.order);
}

export async function getModule(moduleId: ModuleId) {
  return db.modules.get(moduleId);
}
