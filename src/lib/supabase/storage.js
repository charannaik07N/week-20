export async function getSignedDownloadUrl(supabase, bucket, filePath, expiresIn = 3600) {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(filePath, expiresIn);

    if (error) throw error;
    return data.signedUrl;
  } catch (err) {
    console.error(`Storage signed URL error for bucket ${bucket}:`, err);
    return `/api/download?type=invoice&id=${filePath}`;
  }
}
