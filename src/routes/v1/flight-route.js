const express = require("express");

const { FlightController } = require("../../controllers");
const { FlightMiddleware } = require("../../middlewares");

const router = express.Router();

router.post(
  "/",
  FlightMiddleware.validateCreateRequest,
  FlightController.createFlight,
);

//api/v1/flights?trips=BLR-DEL
router.get('/',FlightController.getAllFlights)

router.get("/:id", FlightController.getFlight);

///api/v1/flights/:id/seats patch
router.patch('/:id/seats', FlightMiddleware.validateUpdateSeatsRequest, FlightController.updateSeats)


module.exports = router;
