const CrudRepository = require("./crud-repository");
const { Flight, Airplane, Airport, Sequelize } = require("../models");
const db = require("../models");
const { addRowLockOnFlights } = require("./queries");
const AppError = require("../utils/errors/app-error");
const { StatusCodes } = require("http-status-codes");

class FlightRepository extends CrudRepository {
  constructor() {
    super(Flight);
  }

  async getAllFlights(filter, sort) {
    const response = await this.model.findAll({
      where: filter,
      order: sort,
      include: [
        {
          model: Airplane,
          required: true,
        },
        {
          model: Airport,
          as: "departureAirport",
          required: true,
          on: {
            col1: Sequelize.where(
              Sequelize.col("Flight.departureAirportId"),
              "=",
              Sequelize.col("departureAirport.code"),
            ),
          },
        },
      ],
    });
    return response;
  }

  async updateRemainingSeats(flightId, seats, dec = true) {
    const transaction = await db.sequelize.transaction();
    try {
      await db.sequelize.query(addRowLockOnFlights(flightId));
      const flight = await Flight.findByPk(flightId, {transaction});
      if(!flight){
        throw new AppError("Flight not found", StatusCodes.NOT_FOUND)
      }
      if (dec === true || dec === "true" || dec === 1 || dec === "1") {
        await flight.decrement(
          "totalSeats",
          { by: seats , transaction },
        );
      } else {
        await flight.increment(
          "totalSeats",
          { by: seats , transaction },
        );
      }
      await flight.reload({transaction});
      await transaction.commit();
      return flight;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = FlightRepository;
