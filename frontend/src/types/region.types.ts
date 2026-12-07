
export interface Region {
  kode_wilayah: string;
  nama_wilayah: string;
}

export interface RegionsResponse {
  success: boolean;
  message: string;
  data: Region[];
}
