import pandas as pd
import os

def preprocess_edu_data(raw_sekolah_path, raw_pd_path, output_dir):
    os.makedirs(output_dir, exist_ok=True)
    
    # 1. Load Data Mentah (Melompati header comment)
    df_sekolah = pd.read_csv(raw_sekolah_path, skiprows=1)
    df_pd = pd.read_csv(raw_pd_path, skiprows=1)
    
    # 2. Preprocessing Data Sekolah
    # Stripping Whitespaces
    df_sekolah = df_sekolah.apply(lambda x: x.str.strip() if x.dtype == "object" else x)
    
    # Deduplikasi NPSN
    df_sekolah = df_sekolah.drop_duplicates(subset=['NPSN'], keep='first')
    
    # Penanganan Missing Values & Unspecified Categories
    df_sekolah['Kelurahan'] = df_sekolah['Kelurahan'].fillna('-')
    df_sekolah['Alamat'] = df_sekolah['Alamat'].fillna('-')
    df_sekolah['Pembina'] = df_sekolah['Pembina'].fillna('TIDAK DIKETAHUI')
    df_sekolah['Jenis'] = df_sekolah['Jenis'].replace('-', 'TIDAK SPECIFIED')
    
    # Standardisasi Nama Kolom (Snake Case)
    df_sekolah.columns = [
        'npsn', 'nama', 'bentuk', 'jenis', 'status', 'jenjang', 
        'kabupaten', 'kecamatan', 'kelurahan', 'alamat', 'jalur', 'pembina'
    ]
    
    # 3. Preprocessing Data Peserta Didik (Wilayah)
    df_pd = df_pd.apply(lambda x: x.str.strip() if x.dtype == "object" else x)
    df_pd['Nama Wilayah'] = df_pd['Nama Wilayah'].str.replace('PROV. ', '', regex=False)
    
    # Standardisasi Nama Kolom (Snake Case)
    df_pd.columns = [
        'kode_wilayah', 'nama_wilayah', 'tk_sederajat', 'kb_sederajat', 
        'tpa', 'sps', 'sd_sederajat', 'smp_sederajat', 'sma_sederajat', 
        'smk_sederajat', 'slb', 'total_peserta_didik'
    ]
    
    # 4. Agregasi Jumlah Sekolah per Wilayah (Integrasi Data Rekapitulasi)
    # Mengekstrak nama provinsi dari nama kabupaten jika diperlukan
    df_sekolah_summary = df_sekolah.groupby('kabupaten').size().reset_index(name='total_sekolah')
    
    # Export Clean Datasets
    df_sekolah.to_csv(os.path.join(output_dir, 'schools-clean.csv'), index=False)
    df_pd.to_csv(os.path.join(output_dir, 'regions-clean.csv'), index=False)
    df_sekolah_summary.to_csv(os.path.join(output_dir, 'regional-aggregation.csv'), index=False)
    
    print("Preprocessing & Data Validation completed successfully!")

if __name__ == "__main__":
    preprocess_edu_data(
        raw_sekolah_path='data/raw/schools.csv',
        raw_pd_path='data/raw/regional-summary.csv',
        output_dir='data/processed/'
    )
