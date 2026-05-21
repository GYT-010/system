export interface SyncResult {
  status: 'skipped';
  reason: string;
}

export async function syncPendingChanges(): Promise<SyncResult> {
  return {
    status: 'skipped',
    reason: 'Remote sync is reserved for a later phase.'
  };
}
