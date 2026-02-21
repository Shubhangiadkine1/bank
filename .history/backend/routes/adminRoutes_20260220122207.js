const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const adminController = require("../controllers/adminController");

router.get("/users", auth, role("admin"), adminController.getUsers);
router.put("/verify-user/:id", auth, role("admin"), adminController.verifyUser);
router.put("/freeze-user/:id", auth, role("admin"), adminController.freezeUser);
router.delete("/delete-user/:id", auth, role("admin"), adminController.deleteUser);

router.post("/branch", auth, role("admin"), adminController.createBranch);
router.get("/branches", auth, role("admin"), adminController.getBranches);

router.get("/analytics", auth, role("admin"), adminController.analytics);

module.exports = router;