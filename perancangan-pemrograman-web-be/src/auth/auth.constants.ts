// TODO: TP Soal 4 Bagian A - baca JWT_SECRET dari environment variable
export const JWT_SECRET = 'dev-secret-ganti-di-produksi';
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
