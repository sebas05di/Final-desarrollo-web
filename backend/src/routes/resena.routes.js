const { Router } = require('express');
const resenaController = require('../controllers/resena.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = Router();

router.use(authMiddleware);

router.get('/', resenaController.getAll);
router.get('/mis-resenas', resenaController.getMias);
router.post('/', resenaController.create);
router.put('/:id', resenaController.update);
router.delete('/:id', resenaController.delete);

module.exports = router;
