import { supabase } from "./client-subapase";

export const uploadFile = async (file, folder) => {
  if (!file) return null;
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from("products-images")
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from("products-images")
    .getPublicUrl(filePath);
  return data.publicUrl;
};
