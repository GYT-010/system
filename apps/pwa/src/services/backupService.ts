import { exportDataToJson } from './exportService';
import { importDataFromJson } from './importService';

export async function createBackupJson() {
  return exportDataToJson();
}

export async function restoreBackupJson(json: string) {
  return importDataFromJson(json);
}
