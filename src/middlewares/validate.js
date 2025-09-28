export function validate(schema) {
  return (req, res, next) => {
    try {
      // body’yi şemaya göre parse et ve normalleştir (trim/toLowerCase vs.)

      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err?.errors) {
        // Zod hata formatını kullanıcı dostu hale getir

        const details = err.errors.map((e) => ({
          path: e.path.join(','),
          message: e.message,
        }));
        return res
          .status(400)
          .json({ message: 'Validasyon hatası', errors: details });
      }
      next(err);
    }
  };
}
