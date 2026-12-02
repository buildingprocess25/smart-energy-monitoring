import 'server-only'
import { createDriveClient, readDriveConfig, type DriveClient } from '@/lib/photo-drive'

// Uploads go to Google Drive only when CHECKLIST_PHOTO_STORAGE=drive and the sparta endpoint is configured.
export function getDriveWriteClient(): DriveClient | null {
  const config = readDriveConfig(process.env)
  return config ? createDriveClient(config) : null
}

// Photos already in Drive stay readable and removable even if uploads are switched back to local.
export function getDriveReadClient(): DriveClient | null {
  const config = readDriveConfig(process.env, false)
  return config ? createDriveClient(config) : null
}
