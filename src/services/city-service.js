const { StatusCodes } = require("http-status-codes");

const { CityRepository } = require("../repositories");
const AppError = require("../utils/errors/app-error");

const cityRepository = new CityRepository();

async function createCity(data) {
  try {
    const city = await cityRepository.create(data);
    return city;
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      let explanation = [];
      error.errors.forEach((err) => {
        explanation.push(err.message);
      });
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError(
      "Cannot create a new City Object",
      StatusCodes.INTERNAL_SERVER_ERROR,
    );
  }
}

async function updateSeats(data) {
  try{
    const response = await flightRespository.updateRemainingSeats(data.flightId, data.seats, data.dec)
    return response;
  }
  catch(error) {
    console.log(error)
    throw new AppError('Cannot update data of the flight', StatusCodes.INTERNAL_SERVER_ERROR)
  }
}

module.exports = {
    createCity
}