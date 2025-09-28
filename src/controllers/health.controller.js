export const getHealth = (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
};

// _req: İstek objesi. Bu health kontrolünde kullanmadığımız için başına alt çizgi koyduk.
// Bu konvansiyon “bilinçli olarak kullanılmıyor” demek; linter “unused variable” uyarısı vermez.
