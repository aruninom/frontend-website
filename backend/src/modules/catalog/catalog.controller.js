import { bookingTypes, catalogData } from '../../data/seedData.js';
import { HttpError } from '../../utils/httpError.js';

export const catalogController = {
  listServices(_req, res) {
    res.status(200).json({ success: true, data: bookingTypes });
  },

  listByType(req, res, next) {
    try {
      const { serviceType } = req.params;
      const services = catalogData[serviceType];

      if (!services) {
        throw new HttpError(404, 'Service type not found.');
      }

      return res.status(200).json({ success: true, data: services });
    } catch (error) {
      return next(error);
    }
  }
};
