/**
 * Bulunamayan route'lar için 404 üretir.
 */
export function notFound(_req, res, _next) {
  res.status(404).json({ message: "Kaynak bulunamadı." });
}

/**
 * Genel hata yakalayıcı.
 * next(err) ile gelen hataları tek bir yerde JSON olarak döndürür.
 */
export function errorHandler(err, _req, res, _next) {
  const status = Number(err.status || err.statusCode || 500);
  const message =
    err.message || "Beklenmeyen bir sunucu hatası oluştu.";

  // Geliştirme ortamında hata detayını göstermek isteyebilirsin
  const payload = {
    message,
  };

  if (process.env.NODE_ENV !== "production" && err.stack) {
    payload.stack = err.stack;
  }

  res.status(status).json(payload);
}
