const router = require("express").Router()
const verifyToken = require('../middleware/verifyToken')
const exchangeController = require('../controllers/exchange.controller')

router.post("/", verifyToken, exchangeController.createExchange)
router.get("/", verifyToken, exchangeController.getAllExchanges)
router.get("/:id", verifyToken, exchangeController.getExchangeById)
router.put("/:id", verifyToken, exchangeController.updateExchange)
router.delete("/:id", verifyToken, exchangeController.deleteExchange)

module.exports = router