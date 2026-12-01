/** Files API: POST /v1/files, GET /v1/files/{id}, GET /v1/files/{id}/download. */
export interface StoredFile {
  id: string;
  /** Returned by the upload. */
  url?: string;
  filename: string | null;
  contentType: string | null;
  sizeBytes: number | null;
  /** ISO-8601; returned by GET /v1/files/{id}. */
  createdAt?: string;
}

export interface StoredFileResponse {
  file: StoredFile;
}
