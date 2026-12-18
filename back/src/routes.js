import Router from "express";
import { getMessageByRoomId } from "./controller.js";
const router = Router();
router.get("/messages/:roomId", getMessageByRoomId);
export default router;
//# sourceMappingURL=routes.js.map