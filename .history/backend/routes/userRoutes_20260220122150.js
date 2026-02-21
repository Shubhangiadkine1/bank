const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

router.get("/me", auth, userController.getMe);
router.post("/deposit", auth, userController.deposit);
router.post("/withdraw", auth, userController.withdraw);
router.post("/transfer", auth, userController.transfer);
router.get("/transactions", auth, userController.transactions);
router.post("/request-money", auth, userController.requestMoney);
router.put("/respond-request", auth, userController.respondRequest);

module.exports = router;